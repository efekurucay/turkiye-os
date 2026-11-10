# SGK mevzuat arşivi

SGK'nın resmi mevzuat listesinin (KAYSİS, [kms.kaysis.gov.tr/Home/Kurum/22620739](https://kms.kaysis.gov.tr/Home/Kurum/22620739)) tamamı: 998 belge, metin olarak. Hizmet modüllerindeki (`kurumlar/sgk/`) iddiaların birincil kaynağı burasıdır; modüller buradaki dosyalara link verir.

## Nasıl kullanılır

- Konudan başla: [indeks.md](indeks.md) tüm belgeleri türe göre listeler (başlık, resmi gazete, metin türü).
- Metinde ara: `grep -ril "iş kolu kodu" metin/`
- Her dosyanın başında künye vardır (başlık, tür, no, KAYSİS id, sayfa sayısı, metin türü). Metin içinde `<!-- s.N -->` işaretleri PDF sayfa numarasını gösterir.

| Klasör | İçerik |
|--------|--------|
| `metin/kurum-genelgeleri/` | Genelgeler (399). İşveren İşlemleri Genelgesi, Sigortalılık İşlemleri Genelgesi gibi ana metinler burada. Aynı genelgenin "işlenmiş hali" birkaç sürümle durur; en yeni sürüm en yüksek id'lidir. |
| `metin/genel-yazilar/` | Genel yazılar (347): uygulamayı değiştiren kısa yazılar |
| `metin/tebligler/`, `kurum-yonetmelikleri/`, `kanunlar/`, ... | Diğer türler |
| `kilavuzlar/` | SGK'nın uygulama kılavuzları (PDF + metin, git'te). KAYSİS mevzuat listesinin dışındadır. |
| `pdf/` | PDF ve HTML orijinaller (git'te yok, yerelde) |
| `ek/` | Belgelerin ekleri: zip/rar/7z içinde Word ve Excel formları (git'te yok, yerelde, metne çevrilmedi) |

## Kılavuzlar

KAYSİS mevzuat listesinde yer almayan, SGK'nın yayımladığı kullanıcı kılavuzları. Hem orijinal PDF hem metin hali git'tedir.

- [İşyeri Bildirgesinin İnternetten Gönderilmesi](kilavuzlar/isyeri-bildirgesi-internetten-gonderilmesi.md) — erken dönem (pilot Ankara) kılavuzu, **güncel değil**. "7 gün içinde SGM'ye başvuru" kalktı; güncel kural için [İşveren İşlemleri Genelgesi](metin/kurum-genelgeleri/208977-isveren-islemleri-konulu-18-06-2020-tarihli-ve-2020-20.md).
- [Kolay İşverenlik Kapsamında İşyeri Tescilinin Elektronik Ortamda Yapılmasına İlişkin Kullanma Kılavuzu](kilavuzlar/kolay-isverenlik-internet-tescili.md) — tescil, beyan ve teşvik adımları. Özeti [Kolay İşverenlik modülünde](../../kurumlar/sgk/kolay-isverenlik.md).

## Metin türleri

- `pdf`: PDF'in kendi metin katmanı
- `html`: HTML olarak yayımlanmış eski mevzuat
- `ocr`: taranmış PDF, `tesseract` ile okundu. Rakamlarda ve özel adlarda hata olabilir; önemli bir sayı için `pdf/<id>.pdf` orijinaline bak.

## Yenileme

```
python3 scripts/sgk-mevzuat-indir.py
```

Gerekenler: `pdftotext` ve `pdftoppm` (poppler), OCR için `tesseract` ve Türkçe dil paketi (`tur`). Script KAYSİS'in güncel listesini çeker, **yeni** belgeleri indirip metne çevirir ve `indeks.md`'yi yeniden yazar. Var olan belgelere dokunmaz. Bir belgeyi yenilemek için `metin/` altındaki `.md` dosyasını ve `pdf/` altındaki orijinalini sil, script'i çalıştır.

KAYSİS sunucusu sertifika zincirini eksik sunduğu için script sertifika doğrulamasını kapatır; yalnızca kamuya açık mevzuat okunur.
