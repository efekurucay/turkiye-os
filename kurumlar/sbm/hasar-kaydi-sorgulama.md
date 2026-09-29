---
hizmet: Araç Hasar Kaydı Sorgulama (SMS 5664)
kurum: Sigorta Bilgi ve Gözetim Merkezi (SBM)
kanal: SMS (Turkcell, Türk Telekom, Vodafone); sbm.org.tr
link: https://www.sbm.org.tr/tr/sms-sorgulamalari
ucret: "sorgu başına 275 TL (2026-09-29'da SBM sayfasında yazan)"
giris: gerekmez
son_kontrol: 2026-09-29
durum: doğrulandı
---

# Araç Hasar Kaydı Sorgulama (5664)

İkinci el araç alırken aracın sigortaya yansımış kaza ve hasar geçmişini plakadan öğrenmeni sağlar. Araç senin adına olmasa da sorgulanır.

## Nasıl yapılır

SMS'i 5664'e gönder:

| Ne öğrenmek istiyorsun | Mesaj |
|------------------------|-------|
| Hasar geçmişi | `34ABC123` (sadece plaka) |
| Araç detayı (marka, model, plaka değişiklikleri, tescil illeri, son sahiplik süresi, kasko, trafiğe çıkış tarihi) | `DETAY 34ABC123` |
| Değişen parçalar (eksper raporu olan hasarlar için) | `PARCA 34ABC123 15/03/2025` (plaka + hasar tarihi) |

Plaka yerine şasi numarasıyla da sorgulanabilir. Plaka değişmiş olsa bile hasar geçmişi gelir.

## Sık durumlar

**"İkinci el motor alacağım, neye bakayım?"**
1. Hasar geçmişi: 5664 SMS.
2. Satıcıdan e-Devlet'ten [Adıma Tescilli Araç Sorgulama](../turkiye-noterler-birligi/adima-tescilli-arac-sorgulama.md) ekranını göstermesini iste: haciz, rehin var mı.
3. Muayene tarihine bak: [TÜVTÜRK Muayene Durum Sorgulama](https://www.turkiye.gov.tr/muayene-durum-sorgulama).
4. Ödemeyi noterde Güvenli Ödeme Sistemi'yle yap: [Noterde Araç Satışı](../turkiye-noterler-birligi/noterde-arac-satisi.md).

**"Hasar kaydı yoksa araç hiç kaza yapmamış mıdır?"**
Hayır. Sadece sigortadan ödenen hasarlar görünür. Cepten tamir edilmiş hasar kayıtta yoktur. Ekspertiz yaptırmak ayrı bir güvence.

## Dikkat

- Ücret her sorguda alınır ve zamanla değişir; göndermeden önce SBM sayfasına bak.

## İlgili

- [Trafik Poliçe ve Hasar Bilgileri Sorgulama](trafik-police-ve-hasar-sorgulama.md)
- [Araç rehberi](../../rehberler/arac.md)

## Kaynaklar

- [SBM: SMS ile sorgulama (5664)](https://www.sbm.org.tr/tr/sms-sorgulamalari) — erişim 2026-09-29
