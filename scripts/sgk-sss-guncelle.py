#!/usr/bin/env python3
"""SGK'nın Sıkça Sorulan Sorular sayfasını çekip kurumlar/sgk/sss.md olarak yazar.

Kullanım: python3 scripts/sgk-sss-guncelle.py

Sayfa soruları JS ile yüklüyor. İki POST ucu anti-forgery token ve çerez istiyor,
bu yüzden önce sayfa açılıp token alınır. Yalnızca standart kütüphane kullanılır.
"""
import datetime
import html
import json
import re
import sys
import urllib.parse
import urllib.request
from html.parser import HTMLParser
from http.cookiejar import CookieJar
from pathlib import Path

SAYFA = "https://www.sgk.gov.tr/diger/sss/cd8eb02c-9cf0-4fba-b732-c7a59bb7c7e0/"
ALT_KATEGORI = "https://www.sgk.gov.tr/SssData/SssAltKategori"
CEVAP = "https://www.sgk.gov.tr/SssData/AnswerToQuestion"
HEDEF = Path(__file__).resolve().parents[1] / "kurumlar" / "sgk" / "sss.md"

opener = urllib.request.build_opener(urllib.request.HTTPCookieProcessor(CookieJar()))
opener.addheaders = [("User-Agent", "Mozilla/5.0"), ("X-Requested-With", "XMLHttpRequest")]


def al(url, veri=None):
    govde = urllib.parse.urlencode(veri).encode() if veri else None
    with opener.open(url, govde, timeout=30) as r:
        return r.read().decode("utf-8")


class Markdown(HTMLParser):
    """Cevaplardaki p, br, ol/ul/li, a ve b etiketlerini markdown'a çevirir."""

    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.parca, self.listeler, self.linkler = [], [], []

    def paragraf(self):
        self.parca.append("\n\n")

    def handle_starttag(self, tag, attrs):
        if tag == "p":
            self.paragraf()
        elif tag == "br":
            self.parca.append("  \n")
        elif tag in ("ol", "ul"):
            self.listeler.append([tag, 0])
            self.parca.append("\n")
        elif tag == "li":
            tur = self.listeler[-1] if self.listeler else ["ul", 0]
            tur[1] += 1
            isaret = f"{tur[1]}. " if tur[0] == "ol" else "- "
            self.parca.append("\n" + "  " * (len(self.listeler) - 1) + isaret)
        elif tag == "a":
            self.linkler.append(dict(attrs).get("href", ""))
            self.parca.append("[")
        elif tag in ("b", "strong"):
            self.parca.append("**")

    def handle_endtag(self, tag):
        if tag == "p":
            self.paragraf()
        elif tag in ("ol", "ul"):
            if self.listeler:
                self.listeler.pop()
            self.parca.append("\n")
        elif tag == "a" and self.linkler:
            self.parca.append(f"]({self.linkler.pop()})")
        elif tag in ("b", "strong"):
            self.parca.append("**")

    def handle_data(self, data):
        self.parca.append(re.sub(r"\s+", " ", data))


def markdown(parca):
    m = Markdown()
    m.feed(parca)
    m.close()
    metin = "".join(m.parca).replace("****", "")
    metin = re.sub(r"[ \t]+\n", "\n", metin)
    metin = re.sub(r"\n{3,}", "\n\n", metin)
    return metin.strip()


def duz(parca):
    return re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", "", parca))).strip()


def cek():
    sayfa = al(SAYFA)
    token = re.search(r'name="__RequestVerificationToken"[^>]*value="([^"]+)"', sayfa).group(1)
    ana = re.findall(
        r"parentToSubCategory\((\d+)\)\">.*?<button[^>]*>\s*(.*?)\s*</button>", sayfa, re.S
    )
    sonuc = []
    for ana_id, ana_ad in ana:
        alt = json.loads(al(ALT_KATEGORI, {"category": ana_id, "__RequestVerificationToken": token}))
        gruplar = []
        for a in alt:
            sorular = json.loads(
                al(CEVAP, {"altKategori": a["faqSubCategoryId"], "__RequestVerificationToken": token})
            )
            sorular.sort(key=lambda s: s.get("sort", 0))
            gruplar.append((duz(a["faqSubCategoryName"]), sorular))
        sonuc.append((duz(ana_ad), gruplar))
    return sonuc


BASLIK = """---
hizmet: Sıkça Sorulan Sorular (SSS)
kurum: Sosyal Güvenlik Kurumu (SGK)
kanal: kurum sitesi
link: {link}
ucret: ücretsiz
giris: gerekmez
son_kontrol: {tarih}
durum: doğrulandı
---

# SGK Sıkça Sorulan Sorular (SSS)

SGK'nın resmi SSS sayfasının yerel kopyası: {sayi} soru, {grup} başlık. Soru ve cevaplar SGK'nın kendi metnidir, bu dosyada kısaltılmamış ve yorumlanmamıştır.

## Nasıl kullanılır

Soru başlıkları `#####` düzeyindedir, konu başlıkları `####`. Aradığın konuyu başlıkta ara, cevabı hemen altında bulursun. Uzun konular için tek soruya göre aramak yerine ilgili konu başlığının tamamını oku.

## Dikkat

- SGK cevapları yazıldığı yılın tutar ve tarihleriyle verir (ör. 2025 prim tutarı). Güncel tutar için ilgili hizmet modülüne ya da SGK'nın güncel duyurularına bak.
- Cevaplar genel bilgidir. Kişisel durum için [Tescil ve Hizmet Dökümü](tescil-ve-hizmet-dokumu.md) ya da SGK/ALO 170 ile netleştir.

## Yeniden çekme

SGK sayfayı güncelledikçe bu dosya eskir. Yenilemek için repo kökünden:

```
python3 scripts/sgk-sss-guncelle.py
```

Script bu dosyanın tamamını yeniden üretir; elle yapılan değişiklik kalmaz. Sayfa soruları JS ile yüklediği için script şunu yapar:

1. SSS sayfasını açıp çerez ve `__RequestVerificationToken` alır.
2. `POST /SssData/SssAltKategori` ile her ana kategorinin alt başlıklarını alır.
3. `POST /SssData/AnswerToQuestion` ile her alt başlığın soru ve cevaplarını alır, markdown'a çevirir.

SGK bu uçları değiştirirse script bozulur; sayfanın `/cdn/v3/js/faq.js` dosyasında yeni uçlara bakılır.

## İlgili

- [4A İşe Giriş Çıkış Bildirgesi](ise-giris-cikis-bildirgesi.md)
- [SGK Tescil ve Hizmet Dökümü](tescil-ve-hizmet-dokumu.md)
- [Emeklilik başvurusu](emeklilik-basvurusu.md)
- [GSS prim borcu ve gelir testi](gss-prim-borcu-ve-gelir-testi.md)

## Kaynaklar

- [SGK Sıkça Sorulan Sorular]({link}) — erişim {tarih}

## Sorular
"""


def yaz(veri):
    sayi = sum(len(s) for _, g in veri for _, s in g)
    grup = sum(len(g) for _, g in veri)
    tarih = datetime.date.today().isoformat()
    cikti = [BASLIK.format(link=SAYFA, tarih=tarih, sayi=sayi, grup=grup)]
    for ana_ad, gruplar in veri:
        cikti.append(f"\n### {ana_ad}\n")
        for alt_ad, sorular in gruplar:
            cikti.append(f"\n#### {alt_ad}\n")
            for s in sorular:
                cikti.append(f"\n##### {duz(s['question'])}\n\n{markdown(s['answer'])}\n")
    HEDEF.write_text("".join(cikti), encoding="utf-8")
    print(f"{HEDEF}: {sayi} soru, {grup} başlık")


if __name__ == "__main__":
    veri = cek()
    if not veri:
        sys.exit("Ana kategori bulunamadı; sayfa yapısı değişmiş olabilir.")
    yaz(veri)
