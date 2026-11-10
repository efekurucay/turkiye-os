#!/usr/bin/env python3
"""SGK mevzuatını KAYSİS'ten indirir, metne çevirir ve kaynaklar/sgk-mevzuat/ altına yazar.

Kullanım: python3 scripts/sgk-mevzuat-indir.py

Gerekenler: poppler (pdftotext, pdftoppm). Metin katmanı olmayan taranmış PDF'ler için
tesseract ve Türkçe dil paketi (`tur`). Yoksa o dosyalar boş metinle işaretlenir.

Çıktı:
- metin/<tür>/<id>-<başlık>.md: her mevzuatın metni, başında künye (git'e girer)
- pdf/<id>.pdf (eski mevzuatta .html), ek/<id>.zip|rar|7z: orijinaller (.gitignore'da; script yeniden indirir)
- indeks.md: tüm mevzuatın tablosu

Var olan dosyalar atlanır, yani yarıda kesilen çalışma kaldığı yerden devam eder.
Bir mevzuatı yenilemek için metin/ altındaki .md dosyasını sil ve script'i çalıştır.
"""
import concurrent.futures
import datetime
import html
import http.cookiejar
import re
import shutil
import ssl
import subprocess
import sys
import tempfile
import time
import urllib.request
from html.parser import HTMLParser
from pathlib import Path

KURUM_SAYFASI = "https://kms.kaysis.gov.tr/Home/Kurum/22620739"
GOSTER = "https://kms.kaysis.gov.tr/Home/Goster/{}"
EK_GOSTER = "https://kms.kaysis.gov.tr/Home/EkGoster/{}"
KOK = Path(__file__).resolve().parents[1] / "kaynaklar" / "sgk-mevzuat"
PDF, EK, METIN = KOK / "pdf", KOK / "ek", KOK / "metin"
# Sayfa başına bu kadar karakterin altı taranmış belge sayılır ve OCR'a gider.
OCR_ESIGI = 80

# KAYSİS sunucusu sertifika zincirini eksik sunuyor, doğrulama hata veriyor. Yalnızca
# kamuya açık mevzuat indirilir, sunucuya gizli veri gönderilmez.
SSL = ssl._create_unverified_context()


def al(url):
    # Sunucu çerez ister: ilk istek 302 ile çerez verir, çerezle tekrar edilir.
    acici = urllib.request.build_opener(
        urllib.request.HTTPCookieProcessor(http.cookiejar.CookieJar()),
        urllib.request.HTTPSHandler(context=SSL),
    )
    acici.addheaders = [("User-Agent", "Mozilla/5.0")]
    with acici.open(url, timeout=180) as r:
        return r.read()


def slug(metin, uzunluk=60):
    tablo = str.maketrans("çğıöşüÇĞİÖŞÜ", "cgiosuCGIOSU")
    s = re.sub(r"[^a-z0-9]+", "-", metin.translate(tablo).lower()).strip("-")
    if len(s) > uzunluk:
        s = s[:uzunluk].rsplit("-", 1)[0]
    return s


def duz(parca):
    return re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", "", parca))).strip()


def liste():
    sayfa = al(KURUM_SAYFASI).decode("utf-8", "ignore")
    kayitlar = []
    for panel in re.split(r'<div class="panel panel-info" data-id="\d+">', sayfa)[1:]:
        tur = duz(re.search(r'<h3 class="panel-title">\s*(.*?)\s*<span', panel, re.S).group(1))
        for satir in re.findall(r'<tr class="trMain.*?</tr>', panel, re.S):
            no = re.search(r'<span class="badge">\s*([^<]*?)\s*</span>', satir)
            baslik = re.findall(r'target="_blank">\s*([^<]+?)\s*</a>', satir)
            rg = re.search(r"Resmi Gazete:\s*([^<]*?)\s*</a>", satir)
            kayitlar.append(
                {
                    "id": re.search(r"/Home/Goster/(\d+)", satir).group(1),
                    "tur": tur,
                    "no": duz(no.group(1)) if no else "",
                    "baslik": duz(baslik[0]) if baslik else "",
                    "rg": duz(rg.group(1)) if rg else "",
                    "etiketler": [duz(t) for t in re.findall(r"<div class='label label-info'>(.*?)</div>", satir)],
                    "ek": "EkGoster" in satir,
                }
            )
    return kayitlar


def mevzuat_uzantisi(veri):
    # Eski mevzuat PDF yerine HTML olarak saklanıyor.
    if veri.startswith(b"%PDF"):
        return ".pdf"
    if veri.lstrip()[:1] == b"<":
        return ".html"


EK_IMZALARI = {b"PK": ".zip", b"Rar!": ".rar", b"7z\xbc\xaf": ".7z", b"%PDF": ".pdf"}


def ek_uzantisi(veri):
    for imza, uzanti in EK_IMZALARI.items():
        if veri.startswith(imza):
            return uzanti


def indir(url, klasor, kimlik, uzanti_bul):
    """İndirir, içeriğin türüne göre uzantı verir. Var olan dosya varsa onu döndürür."""
    for var in klasor.glob(f"{kimlik}.*"):
        if var.stat().st_size > 0:
            return var
    for deneme in range(4):
        try:
            veri = al(url)
            uzanti = uzanti_bul(veri)
            if not uzanti:
                raise ValueError(f"beklenmeyen içerik: {veri[:40]!r}")
            klasor.mkdir(parents=True, exist_ok=True)
            hedef = klasor / f"{kimlik}{uzanti}"
            hedef.write_bytes(veri)
            return hedef
        except Exception:
            if deneme == 3:
                raise
            time.sleep(3 * (deneme + 1))


def sayfa_sayisi(pdf):
    cikti = subprocess.run(["pdfinfo", str(pdf)], capture_output=True, text=True).stdout
    m = re.search(r"Pages:\s+(\d+)", cikti)
    return int(m.group(1)) if m else 0


def pdf_metni(pdf, sayfalar):
    ham = subprocess.run(["pdftotext", "-layout", str(pdf), "-"], capture_output=True, text=True).stdout
    return ham.split("\f")[:sayfalar] if ham else []


def ocr_metni(pdf):
    if not (shutil.which("tesseract") and shutil.which("pdftoppm")):
        return []
    with tempfile.TemporaryDirectory() as gecici:
        subprocess.run(["pdftoppm", "-r", "200", "-gray", "-png", str(pdf), f"{gecici}/s"], check=True)
        sayfalar = []
        for resim in sorted(Path(gecici).glob("s-*.png")):
            sonuc = subprocess.run(
                ["tesseract", str(resim), "-", "-l", "tur"], capture_output=True, text=True
            )
            sayfalar.append(sonuc.stdout)
        return sayfalar


class HtmlMetni(HTMLParser):
    BLOK = {"p", "br", "tr", "div", "li", "h1", "h2", "h3", "h4", "h5", "h6", "table"}

    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.parca, self.atla = [], 0

    def handle_starttag(self, tag, attrs):
        if tag in ("script", "style"):
            self.atla += 1
        elif tag in self.BLOK:
            self.parca.append("\n")

    def handle_endtag(self, tag):
        if tag in ("script", "style"):
            self.atla -= 1
        elif tag in self.BLOK:
            self.parca.append("\n")

    def handle_data(self, data):
        if not self.atla:
            self.parca.append(re.sub(r"\s+", " ", data))


def html_metni(dosya):
    ham = dosya.read_bytes()
    try:
        metin = ham.decode("utf-8")
    except UnicodeDecodeError:
        metin = ham.decode("cp1254", errors="replace")
    ayristirici = HtmlMetni()
    ayristirici.feed(metin)
    return "".join(ayristirici.parca)


def temizle(sayfa):
    satirlar = [s.rstrip() for s in sayfa.splitlines()]
    return re.sub(r"\n{3,}", "\n\n", "\n".join(satirlar)).strip()


def isle(k):
    orijinal = indir(GOSTER.format(k["id"]), PDF, k["id"], mevzuat_uzantisi)
    if k["ek"]:
        indir(EK_GOSTER.format(k["id"]), EK, k["id"], ek_uzantisi)
    dosya = METIN / slug(k["tur"]) / f"{k['id']}-{slug(k['baslik'])}.md"
    k["dosya"] = dosya
    if dosya.exists():
        return k
    if orijinal.suffix == ".html":
        n, kaynak, sayfalar = 1, "html", [html_metni(orijinal)]
    else:
        n = sayfa_sayisi(orijinal)
        sayfalar = pdf_metni(orijinal, n)
        kaynak = "pdf"
        if sum(len(s.strip()) for s in sayfalar) < OCR_ESIGI * max(n, 1):
            sayfalar, kaynak = ocr_metni(orijinal), "ocr"
            if not sayfalar:
                kaynak = "yok"
    govde = "\n\n".join(f"<!-- s.{i} -->\n\n{temizle(s)}" for i, s in enumerate(sayfalar, 1))
    kunye = [
        "---",
        f"baslik: {k['baslik']}",
        f"tur: {k['tur']}",
        f"no: {k['no']}",
        f"resmi_gazete: {k['rg']}",
        f"etiketler: {', '.join(k['etiketler'])}",
        f"kaysis_id: {k['id']}",
        f"kaynak: {GOSTER.format(k['id'])}",
        f"sayfa: {n}",
        f"metin: {kaynak}",
        f"ek: {'var' if k['ek'] else 'yok'}",
        f"cekim: {datetime.date.today().isoformat()}",
        "---",
        "",
        f"# {k['baslik']}",
        "",
    ]
    dosya.parent.mkdir(parents=True, exist_ok=True)
    dosya.write_text("\n".join(kunye) + "\n" + govde + "\n", encoding="utf-8")
    return k


def indeks(kayitlar):
    satirlar = [
        "# SGK mevzuat indeksi",
        "",
        f"{len(kayitlar)} kayıt. KAYSİS'ten üretilir (`scripts/sgk-mevzuat-indir.py`). "
        "Metin türü: `pdf` PDF'in kendi metni, `html` HTML belgeden, `ocr` taranmış sayfadan okunmuş (hata içerebilir), `yok` okunamadı.",
    ]
    turler = {}
    for k in kayitlar:
        turler.setdefault(k["tur"], []).append(k)
    for tur, grup in turler.items():
        satirlar += ["", f"## {tur} ({len(grup)})", "", "| No | Başlık | Resmi Gazete | Metin | Ek |", "|----|--------|--------------|-------|----|"]
        for k in sorted(grup, key=lambda x: x["baslik"]):
            yol = k["dosya"].relative_to(KOK).as_posix()
            durum = re.search(r"^metin: (\w+)", k["dosya"].read_text(encoding="utf-8")[:600], re.M).group(1)
            satirlar.append(
                f"| {k['no']} | [{k['baslik'].replace('|', '/')}]({yol}) | {k['rg']} | {durum} | {'var' if k['ek'] else ''} |"
            )
    (KOK / "indeks.md").write_text("\n".join(satirlar) + "\n", encoding="utf-8")


def main():
    kayitlar = liste()
    if not kayitlar:
        sys.exit("Mevzuat listesi boş; sayfa yapısı değişmiş olabilir.")
    hatalar = []
    with concurrent.futures.ThreadPoolExecutor(6) as havuz:
        islemler = {havuz.submit(isle, k): k for k in kayitlar}
        for biten in concurrent.futures.as_completed(islemler):
            try:
                biten.result()
            except Exception as e:
                hatalar.append((islemler[biten]["id"], str(e)))
    tamam = [k for k in kayitlar if "dosya" in k and k["dosya"].exists()]
    indeks(tamam)
    print(f"{len(tamam)}/{len(kayitlar)} mevzuat işlendi, {len(hatalar)} hata")
    for kimlik, e in hatalar:
        print("HATA", kimlik, e)


if __name__ == "__main__":
    main()
