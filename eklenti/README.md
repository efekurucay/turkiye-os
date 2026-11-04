# Türkiye OS eklentisi

Devlet sitelerini sade ve anlaşılır hâle getiren Chrome eklentisi. Tek eklenti, site başına bir klasör.

## Kurulum

1. `chrome://extensions` aç, sağ üstten **Geliştirici modu**nu aç.
2. **Paketlenmemiş öğe yükle** → bu `eklenti/` klasörünü seç.
3. Desteklenen bir siteyi aç ya da yenile.

Güncellemeden sonra `chrome://extensions`'ta eklentinin yenile düğmesine bas.

## Siteler

| Site | Klasör | Ne yapar |
|------|--------|----------|
| KOSGEB LMS kurs sayfası (`lms.kosgeb.gov.tr/course/view.php`) | [sites/kosgeb-lms](sites/kosgeb-lms/) | Bozuk sayfa düzenini onarır; ilerleme, "kaldığın yerden devam et", bölüm listesi ve kilit nedenlerini sade bir görünümde gösterir. "Klasik görünüm" ile orijinal sayfaya dönülür. |
| Akdeniz Üniversitesi OİBS not listesi (`obs.akdeniz.edu.tr/oibs`) | [sites/akdeniz-oibs](sites/akdeniz-oibs/) | Dersleri kart kart sade gösterir: ortalama, harf notu, geçti/kaldı, her sınavda sınıf ortalamasına göre fark. Dönem seçimi ve Detay/İstatistik düğmeleri çalışır. "Orijinal görünüm" ile geri dönülür. |

## Yeni site eklemek

1. `sites/<site-adi>/` klasörü aç (ASCII kebab-case), içine `content.js` ve gerekiyorsa `style.css` koy.
2. `manifest.json` → `content_scripts`'e o sitenin `matches` adresiyle bir giriş ekle. Adresi dar tut: sadece düzelttiğin sayfa.
3. Yukarıdaki tabloya bir satır ekle, `version`'ı artır.

Kurallar: ağ isteği yok, ek izin yok, orijinal sayfa her zaman geri açılabilir.
