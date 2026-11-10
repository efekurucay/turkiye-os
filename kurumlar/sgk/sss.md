---
hizmet: Sıkça Sorulan Sorular (SSS)
kurum: Sosyal Güvenlik Kurumu (SGK)
kanal: kurum sitesi
link: https://www.sgk.gov.tr/diger/sss/cd8eb02c-9cf0-4fba-b732-c7a59bb7c7e0/
ucret: ücretsiz
giris: gerekmez
son_kontrol: 2026-11-10
durum: doğrulandı
---

# SGK Sıkça Sorulan Sorular (SSS)

SGK'nın resmi SSS sayfasının yerel kopyası: 887 soru, 43 başlık. Soru ve cevaplar SGK'nın kendi metnidir, bu dosyada kısaltılmamış ve yorumlanmamıştır.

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

- [SGK Sıkça Sorulan Sorular](https://www.sgk.gov.tr/diger/sss/cd8eb02c-9cf0-4fba-b732-c7a59bb7c7e0/) — erişim 2026-11-10

## Sorular

### ÇALIŞAN VE İŞVEREN

#### KAYIT DIŞI İSTİHDAM

##### Sosyal güvenlik neden önemlidir?

Sosyal güvenlik; herhangi bir sosyal risk yüzünden geliri veya kazancı azalmış kişilerin, başkalarının yardımına gerek kalmaksızın, yaşama ve geçinme ihtiyaçlarını karşılayan bir sistemler bütünüdür. Bu kapsamda sosyal güvenlik, vatandaşlara hayatları boyunca sağlık hizmeti vermeyi, asgari bir gelir düzeyi sağlamayı ve kişileri mesleki, fizyolojik, sosyo-ekonomik risklere karşı korumayı ve bu risklerden doğan zararları gidermeyi amaçlayan bir sistemdir. Bu sistem devlet tarafından kurulur ve yönetilir.

Başka bir deyişle sosyal güvenlik, toplumun zor durumda olan bireylerine yardım edilmesini daha iyi durumda olan kişilerin vicdanına veya yardımına bırakmayarak, toplumsal dayanışmayı kurumsal ve düzenli işler hale getirmekte ve devlette bu sistemi tüm ülke vatandaşlarına bir hak olarak sunmaktadır. Bu itibarla sosyal güvenlik her bir birey için azami ölçüde önem taşımaktadır.

Ülkemizde sosyal güvenlik anayasal bir hak olarak Anayasa’nın 60’ıncı maddesinde yer alan “Herkes, sosyal güvenlik hakkına sahiptir. Devlet, bu güvenliği sağlayacak gerekli tedbirleri alır ve teşkilatı kurar” hükmü ile güvence altına alınmıştır.

##### Kayıt dışı istihdam nedir, türleri nelerdir?

Kayıt dışı istihdam; sosyal güvenlik açısından niteliği itibariyle yasal işlerde çalışarak istihdama katılan kişilerin, çalışmalarının gün veya ücret olarak ilgili kamu kurum ve kuruluşlarına hiç bildirilmemesi ya da eksik bildirilmesi olarak tanımlanabilir. Bu tanıma göre üç türlü kayıt dışı çalışma söz konusudur:

- Sosyal Güvenlik Kurumu’na hiç bildirilmemesi,
- Çalışma günlerinin eksik bildirilmesi,
- Kazançlarının eksik bildirilmesi.

##### Kayıt dışı/sigortasız çalışan kişiler hangi haklardan mahrum kalırım?

Sigortasız çalışan kişiler, çalışanlara sağlanan birçok yasal haktan yararlanamazlar. Örneğin:

Kayıt dışı yani sigortasız çalışanların, çalıştıkları günler emeklilik için geçerli sayılmaz.

Kayıt dışı çalışanlar, herhangi bir nedenle sakatlanıp çalışamaz duruma geldiklerinde malullük aylığından yararlanamazlar.

Geride kalan aile bireyleri ölüm aylığı hakkından yararlanamazlar.

Genel sağlık sigortası primlerini kendileri ödemek zorunda kalabilirler.

İş kazası geçirmeleri veya meslek hastalığına yakalanmaları halinde ödenen geçici iş göremezlik ödeneğinden (rapor ücreti) veya sürekli iş göremezlik gelirinden yararlanamazlar.

İşsiz kalmaları halinde işsizlik sigortasından faydalanamazlar.

İşten ayrılmaları halinde ihbar ve kıdem tazminatından yoksun kalırlar.

Yıllık izin, haftalık izin, doğum izni gibi haklardan faydalanamazlar.

##### Kayıt dışı/sigortasız çalıştırıldığınızı nasıl öğrenebilirim?

Çalışanların, sigorta primlerinin işverenler tarafından bildirilip bildirilmediğini öğrenebilecekleri birçok yol bulunmaktadır.

Çalışma Hayatı İletişim Merkezi “ALO 170” i 7 gün 24 saat arayabilirler.

Çalışanlar hizmetlerinin bildirilip bildirilmediğini www.turkiye.gov.tr adresinde yer alan Sosyal Güvenlik Kurumu hizmetlerinden “4A Hizmet Dökümü” bölümünden görebilirler.

Çalışanlar kendilerine en yakın sosyal güvenlik il müdürlüğü veya sosyal güvenlik merkezine başvurarak kayıt dışı çalıştırılıp çalıştırılmadıklarını öğrenebilirler.

##### Kayıt dışı yani sigortasız çalıştırılmam durumunda ne yapabilirim?

Çalışanlar, ihbar ve şikâyetlerini Sosyal Güvenlik Kurumu’na çeşitli yollarla iletebilirler:

Çalışma Hayatı İletişim Merkezi “ALO 170” i arayabilirler.

Kendilerine yakın Sosyal Güvenlik İl Müdürlüğü veya Sosyal Güvenlik Merkezine şikâyetlerini iletebilirler.

Yine her türlü istek, şikâyet, ihbar, görüş ve önerilerini CİMER yani Cumhurbaşkanlığı İletişim Merkezi üzerinden yapabilirler.

Bu yollarla yapılan ihbar kaydı esnasında kimlik bilgilerinin alınması gerekmektedir ve bu bilgiler işverenler veya üçüncü kişilerle kesinlikle paylaşılmaz.

Şikâyetleriniz işleme alındıktan sonra Sosyal Güvenlik Kurumu Denetim Elemanları tarafından gerekli denetim ve incelemeler kısa sürede yapılır.

##### Kayıt dışı/sigortasız işçi çalıştıran işverenler hangi haklardan mahrum kalırlar?

Kayıt dışı işçi çalıştıran işveren de çeşitli yaptırımlarla karşılaşır:

İşyerinde yaşanacak iş kazası ve meslek hastalıkları karşısında devlete ve işçilere karşı mesuliyet doğar. Ciddi anlamda idari ve adli yaptırımlarla karşılaşabilir.

Haksız rekabete neden olur ve piyasa dengesinin bozulmasına zemin hazırlar.

Devlet ve özel sektör tarafından sağlanan mali teşvikler ile hibeler, krediler ve vergi avantajlarından faydalanamaz.

Kayıt dışı çalışmanın tespiti halinde yüklü miktarda idari para cezaları ile karşılaşır.

##### Kayıt dışı işçi çalıştırmanın cezası nedir?

Kayıt dışı işçi çalıştırdığı tespit edilen işverenlere, verilmesi gereken belgelere göre çeşitli idari para cezaları uygulanır. Cezalar işverenden işverene ve belgeye göre çeşitlilik gösterir. Örneğin bir yıl bir işçiyi kayıt dışı çalıştırıldığının denetim sonucu anlaşılması halinde idari yaptırımı 14 asgari ücrete kadar para cezasıdır. Ayrıca bu işyerleri bir ay boyunca herhangi bir teşvikten de yararlanamamaktadırlar.

##### Meslek kodu uygulaması nedir? Bu uygulamayla ne amaçlanmaktadır?

Ücretlerin eksik bildirilmesi de kayıt dışılığın bir başka türüdür. Bunu önlemek için “meslek kodu” uygulamasına geçilmiştir. Meslek kodu; işverenlerin çalıştırdıkları sigortalıların fiilen yaptıkları mesleklerinin, “Uluslararası Standart Meslek Sınıflaması” kodlarına uygun olarak Sosyal Güvenlik Kurumu’na bildirmesi uygulamasıdır. Bu uygulamayla “meslek-ücret” ilişkisi kurularak kişilerin ücretlerinin kontrol edilmesi amaçlanmıştır.

2016 yılında yasalaşan 6728 Yatırım Ortamının İyileştirilmesi Amacıyla Bazı Kanunlarda Değişiklik Yapılmasına Dair Kanunla Meslek kodunun Aylık Prim ve Hizmet Belgelerinde bildirimi zorunlu hale getirilmiş olup, gerçeğe aykırı bildirenlere 01/07/2020 tarihinden itibaren idari para cezası uygulanmaya başlanmıştır. Bu kapsamda toplamda aylık asgari ücreti geçmemek üzere, meslek adı ve kodu gerçeğe aykırı bildirilen sigortalı başına asgari ücretin onda biri tutarında idari para cezası uygulanmaktadır.

##### Women-Up Projesi nedir?

Kadınlarda kayıtlı istihdamı artırmak, rekabete daha dayanıklı hale getirmek ve Türkiye’nin ekonomik itici gücü olan girişimci kadınları desteklemek amacıyla “Kayıtlı Kadın İstihdamının Desteklenmesi Projesi” (Women-Up) oluşturulmuştur. Proje imzaları 05.03.2020’de atılmış olup proje başvuruları 21.02.2022 tarihinde başlamıştır.

Toplam 7 ilde (Ankara, İstanbul, Kahramanmaraş, Denizli, Aydın, Samsun, Şanlıurfa) uygulanan projede kadın girişimcilere ait olan genç ve küçük ölçekli işletmelerin desteklenmesi amaçlanmıştır.

Yaklaşık 30 milyon Avroluk bütçeli proje kapsamında 4.000 kadın işverene yanına alacağı 4.000 kadın işçi için bir işçinin işverene toplam maliyetinin %65ini geçmemek üzere net asgari ücrete kadar hibe desteği sağlanmaktadır.

Projenin birinci fazı, 16 Eylül 2024 tarihi itibariyle sona ermiştir.

Projenin ikinci fazı da aynı amaç çerçevesinde tanımlanmış ve 08.08.2024 tarihi itibariyle toplam 4 ilde (Ankara, İstanbul, Aydın ve Samsun) uygulanmaya başlanmıştır. Women-Up II projesi kapsamında 2.100 kadın işveren ve bununla beraber bu işletmelerin işe aldığı 2.100 kadın işçi hibe desteğinden faydalanmıştır. Proje süresi 15 ay olup bitiş tarihi 07.11.2025’tir.

##### Women-Up Projesine nasıl başvuru yapabilirim?

E-devlette SGK Kurum Hizmetleri sekmesinde bulunan “Kayıtlı Kadın İstihdamının Desteklenmesi Projesi (WOMEN UP) Hibe Ön Başvurusu ve Takibi” adresi üzerinden online olarak yapılmaktadır.

Kontenjanlar, hibe miktarı, başvuru süreçleri, ödemeler ile ilgili ayrıntılar hakkında [https://sgkkadinistihdaminindesteklenmesi.org/](https://sgkkadinistihdaminindesteklenmesi.org/) uzantılı web sitesinden bilgi alabilirsiniz.

#### SİGORTALILIK

##### Kimler 5510 sayılı Kanunun 4 üncü maddesinin birinci fıkrasının a bendi kapsamında sigortalıdır?

Hizmet akdi ile bir veya birden fazla işveren tarafından çalıştırılanlar bu kapsamda sigortalı sayılmışlar.

##### Hizmet akdi ne demektir?

Hizmet akdi, işçinin işverene bağımlı olarak belirli veya belirli olmayan süreyle iş görmeyi ve işverenin de ona zamana veya yapılan işe göre ücret ödemeyi üstlendiği sözleşmeyi ifade etmektedir.

##### Hizmet akdi hangi şartlarda oluşur?

Hizmet akdinin varlığından söz edilebilmesi için işçinin işverenin emir ve görüşleri doğrultusunda işverenin gösterdiği yerde belirli ya da belirsiz sürede çalışması ve bunun karşılığında da işverenden ücret alması gerekmektedir.

##### Profesyonel sporcular sigortalı sayılırlar mı?

Gençleri spora teşvik etmek, gelecek vadeden sporculara sahip çıkmak, belli spor branşlarını güçlendirmek vb. gibi nedenlerden dolayı bazı sporculara, kulüpleri tarafından düzenli ödemeler yapılmaktadır. Sporcularla yapılan sözleşmelerde aylık ödenecek ücretin asgari ücret veya üzerinde belirlenmesi durumunda, bunlar Kanunun 4 üncü maddesinin birinci fıkrasının (a) bendi kapsamında sigortalı sayılacak, aksi halde sigortalı sayılmayacaktır.

##### Avukat ve noterlerin sigortalılıkları ne şekilde olmaktadır?

Hizmet akdine tabi olarak çalışanlar 4/a kapsamında, kendi nam ve hesabına faaliyette bulunan avukatlar ise 4/b kapsamında sigortalı sayılmıştır.

##### Güvenlik korucuları sigortalı sayılır mı?

Kanunla 5510 sayılı Kanuna eklenen ek 15 inci madde ile 442 sayılı Kanunun 74 üncü maddesinin ikinci fıkrası gereğince 29.04.2017 tarihi itibariyle güvenlik koruculuğu yapanlar ile bu tarihten sonra güvenlik korucusu olarak işe alınanlar Kanunun 4/a kapsamında sigortalı sayılmakta ve haklarında uzun vadeli sigorta kolları ile genel sağlık sigortası hükümleri uygulanmaktadır.

29.04.2017 tarihi itibariyle güvenlik korucusu olarak görevde bulunanların valiliklerin talebi üzerine güvenlik korucusu olarak geçen ve 29.04.2017 tarihinden önce uzun vadeli sigorta kollarına tabi olmayan süreleri müracaat tarihinde geçerli olan prime esas kazanç alt sınırı ve % 32,5 oranı üzerinden hesaplanarak borcun tebliğ tarihinden itibaren bir ay içinde valiliklerce ödenmektedir.

##### İşkur kursiyerleri sigortalı sayılırlar mı?

Türkiye İş Kurumu tarafından düzenlenen meslek edindirme, geliştirme ve değiştirme eğitimine katılan kursiyerler, 2008 yılı Ekim ayı başından itibaren 5510 sayılı Kanunun 4-a kapsamında sigortalı sayılmış olup haklarında iş kazası ve meslek hastalığı sigortası ile genel sağlık sigortası hükümleri uygulanmaktadır.

##### Sosyal Güvenlik Sözleşmesi İmzalanmamış Ülkelerde İş Üstlenen İşverenlerin Yanlarında Çalıştırdıkları Türk İşçileri sigortalı sayılırlar mı?

1/10/2008 tarihinden itibaren yürürlükte bulunan 5510 sayılı Kanunun 5 inci maddesinin birinci fıkrasının (g) bendi gereğince ülkemiz ile sosyal güvenlik sözleşmesi olmayan ülkelerde iş üstlenen işverenlerce yurt dışındaki işyerlerinde çalıştırılmak üzere götürülen Türk işçileri Kanunun 4/a kapsamında sigortalı sayılmakta olup haklarında kısa vadeli sigorta kolları ile genel sağlık sigortası hükümleri uygulanmaktır. Bu kişilerin uzun vadeli sigorta kollarına tabi olmak istemeleri halinde isteğe bağlı sigortalı olmalarına imkân sağlanmıştır. Bu kişilerin isteğe bağlı sigortalılıkları 4/a kapsamında değerlendirilmektedir.

##### Polis Meslek Eğitim Merkezlerinde (POMEM) polislik eğitimine tabi tutulan adayların bu süreleri hizmetten sayılır mı?

2/8/2013’ten sonraki POMEM süreleri mesleğe atanma koşulu ile hizmetten sayılmaktadır ancak bu tarihten önceki POMEM eğitim süreleri hizmet sayılmaz ve borçlanılması da mümkün değildir.

#### İŞE GİRİŞ / İŞTEN AYRILIŞ

##### İşverenler çalıştırdıkları veya çalıştıracakları kişileri en geç ne zaman kuruma bildirmek zorundadır?

5510 sayılı Kanunun 4/a kapsamında sigortalı sayılanlar, çalışmaya, meslekî ve teknik eğitime, meslekî ve teknik ortaöğretim sırasında tamamlayıcı eğitim ya da alan eğitimine, staja veya bursiyer olarak göreve başladıkları tarihten en geç bir gün önce “Sigortalı İşe Giriş Bildirgesi” ile işverenleri tarafından Kuruma bildirilirler.

##### İnşaat, Balıkçılık Ve Tarım İşyerlerinde İşe Başlatılacak Sigortalılar kişileri için işe giriş bildirgesi en geç ne zaman kuruma verilebilir?

İnşaat, balıkçılık ve tarım işyerlerinde işe başlatılacakların sigortalı işe giriş bildirgesinin işverenleri tarafından en geç sigortalıların çalışmaya başladığı gün Kuruma verilmesi gerekmektedir.

##### Yabancı ülkelere sefer yapan ulaştırma araçlarında sefer esnasında İşe başlatılan sigortalılar kuruma en geç ne zaman bildirilebilirler?

Yabancı ülkelere sefer yapan ulaştırma araçlarına sefer esnasında işe alınan sigortalıların çalışmaya başladıkları tarihten itibaren bir aylık süre içerisinde kuruma bildirilmeleri gerekmektedir.

##### İlk Defa İşyeri Bildirgesi Verilen İşyerlerinde İşe Başlatılacak Sigortalıların Bildirimi ne zaman yapılabilir?

Kuruma ilk defa işyeri bildirgesi veren işyerlerinde, sigortalı çalıştırılmaya başlanılan tarihten itibaren bir ay içinde işe alınacakların sigortalı işe giriş bildirgesi en geç işyerinin tescil tarihinden itibaren bir ay içinde verilmesi gerekmektedir.

##### Sigortalıların kendilerini kuruma bildirmesi mümkün müdür?

4/a kapsamında işe başlayan sigortalılar, çalışmaya başladıkları tarihten itibaren bir ay içinde çalışmaya başladıklarını Kuruma bildirebilirler. Ancak bu bildirim Kanunen zorunlu tutulmamıştır.

##### 4/a kapsamında sigortalılık ne zaman sona erer?

Kanunun 4 üncü maddesinin birinci fıkrasının (a) bendine tabi sigortalıların sigortalılıkları hizmet akdinin sona erdiği tarihten itibaren sona ermektedir.

##### Sigortalı işten ayrılış bildirgesi ne zaman verilir?

Kanunun 4/a kapsamındaki sigortalıların işten ayrılış bildirimi işverenlerince işten ayrılış tarihini takip eden on gün içinde Kuruma sigortalı işten ayrılış bildirgesi ile yapılmaktadır.

#### BORÇLANMA

##### Borçlanılacak süreler nelerdir?

Sigortalıların; 5510 sayılı Kanunun 41 inci maddesine göre

- Kanunları gereği verilen ücretsiz doğum ya da analık izni süreleri ile 4 üncü madde kapsamındaki sigortalı kadının en fazla 3 doğum için doğumdan sonraki 2 yıl ile sınırlı olmak üzere anne ve çocuğun sağ olması koşuluyla prim ödemeden geçirdikleri süreleri

- Er veya erbaş olarak silâh altında veya yedek subay okulunda geçen süreleri

- 4 (c) bendi kapsamında olanların, personel mevzuatına göre aylıksız izin süreleri (süre sınırı olmaksızın)

- Sigortalı olmaksızın doktora öğrenimi veya tıpta uzmanlık için yurt içinde veya yurt dışında geçirdikleri normal doktora veya uzmanlık öğrenim süreleri

- Sigortalı olmaksızın avukatlık stajını yapanların normal staj süreleri (en fazla 1 yıl)

- Sigortalı iken herhangi bir suçtan tutuklanan veya gözaltına alınanlardan bu suçtan dolayı beraat edenlerin tutuklulukta veya gözaltında geçen süreleri (4/c lilerin memuriyetleri devam ediyorsa tutukluluk, gözaltı sürelerinde prim bildirimleri devam etmektedir)

- Grev ve lokavtta geçen süreleri

- Hekimlerin fahrî asistanlıkta geçen süreleri

- Seçim kanunları gereğince görevlerinden istifa edenlerin, istifa ettikleri tarih ile seçimin yapıldığı tarihi takip eden ay başına kadar açıkta geçirdikleri süreleri

- Kısmi süreli iş sözleşmesi ile çalışan sigortalıların, kısmi süreli çalıştıkları aylara ait eksik süreleri (25/2/2011 tarihinden sonraki dönemleri) ve 1416 sayılı Kanuna uyarınca yurtdışında geçen öğrenim sürelerinin 18 yaşının tamamlanmasından sonraki döneme ait olan kısmı borçlanma hakkı bulunmaktadır.

Ayrıca ;

- 5510 sayılı Kanunun 46 ve geçici 4 üncü maddesi kapsamında Fakülte veya yüksekokullarda kendi hesabına okuduktan sonra subay veya astsubay naspedilenler ile polis memuru veya komiser yardımcısı olarak atananların başarılı öğrenim sürelerini,

- 5510 sayılı Kanunun geçici 31 inci maddesi kapsamında 25/2/2011 tarihi öncesinde uzman ve usta öğreticilikte geçen süreleri,

- 5510 sayılı Kanunun geçici 36 ncı maddesi kapsamında 1402 sayılı Sıkıyönetim Kanunu kapsamında tutuklanan veya gözaltına alınanlardan beraat edenlerin tutukluluk ve gözaltında geçen sürelerini,

- 5510 sayılı Kanunun ek 11 inci maddesi kapsamında 4c sigortalılarından doğum ya da evlat edinme nedeniyle ilgili mevzuat gereği yarım zamanlı çalışma hakkından yararlananların eksik çalışma sürelerini borçlanma hakkı bulunmaktadır.

##### Doğum borçlanmasının şartları nelerdir?

Kadın sigortalının doğum borçlanması yapabilmesi için, 5510 sayılı Kanun veya mülga kanunlar kapsamında tescil edilmiş ve adlarına kısa ya da uzun vadeli sigorta kolları yönünden prim ödenmiş olması, çocuğun yaşaması, kısmi süreli çalışanlar hariç, borçlanacağı sürede adına prim ödenmemiş olması gerekmektedir.

##### Kadın sigortalı ne kadarlık süreyi borçlanabilir?

Sigortalı en fazla üç çocuk için toplam 6 yıla kadar borçlanabilir. İki yıllık süre dolmadan çalışmaya başlamış ise çalışmaya başladığı tarihe kadar olan süre borçlandırılır.

##### Askerlik borçlanmasına hangi süreler dâhildir?

Er veya erbaş olarak silahaltında geçen süreler ile

Yedek subay, yedek astsubay okulunda geçen eğitim süreleri askerlik borçlanması kapsamındadır. Ayrıca, zorunlu askerlik süresini tamamlayıp 6 ay süre ile daha askerlik yapmaya devam edenlerin bu süreleri borçlanma hakkı bulunmakta olup söz konusu (ikinci) 6 aylık askerlik süresinin borç tutarı Milli Savunma Bakanlığınca ödenmektedir.

##### Avukatların borçlanabileceği azami süre ne kadardır?

1136 sayılı Kanunu gereğince avukatlar, sigortalı olmaksızın ilk altı ay mahkemelerde kalan altı ay da avukat yanında olmak üzere toplam 1 yıllık staj sürelerini gösteren onaylı baro belgesi ve borçlanma talep dilekçesi ile Kuruma başvurmaları halinde bu süreleri borçlanabileceklerdir.

##### Borçlanmadan vazgeçilmesi halinde borçlanılan tutar iade alınabilir mi?

Aylık bağlanmamış olması şartıyla borçlanma tutarının tamamı sigortalının talebi halinde herhangi bir sınırlama olmaksızın iade edilir. Yeniden borçlanmak istemesi halinde yeni talep alınarak borç tutarı hesaplanır.

##### 5510 sayılı Kanunun 41 inci maddesine göre ödenmesi gereken bir günlük borçlanma tutarı ne kadardır?

1/1/2026 -31/12/2026 dönemi için bir günlük prime esas kazancın alt sınırı 1.101,00 TL; üst sınırı ise 9.909,00 TL’dir. 5510 sayılı Kanunun 41 inci maddesinin (a) bendi kapsamında doğum borçlanması için günlük tutar:

Alt sınırı : 1.101,00 TL x % 32= 352,32 TL

Üst sınırı : 9.909,00 TL x % 32 = 3.170,88 TL dir.

Kanunun 41 inci maddesinin diğer bentlerindeki borçlanmalar için günlük tutar:

Alt sınırı : 1.101,00 TL x % 45= 495,45 TL

Üst sınırı : 9.909,00 TL x % 45 = 4.459,05 TL dir.

##### 5434 sayılı Kanuna tabi 4/1-c sigortalılarının borçlanma işlemleri 5510 sayılı Kanundan farklı mıdır?

Evet. 5510 sayılı Kanunun geçici 4 üncü maddesi gereğince 5434 sayılı Kanuna tabi sigortalıların borçlanma işlemleri 5434 sayılı Kanun hükümlerine göre yapılmaktadır. Borçlanma başvurusunun şartlarında, ödemede, vazgeçmede vs. 5510 sayılı Kanundan farklı hükümler yer almaktadır.

##### Askerlik borçlanması yapmam halinde, sigortalılık başlangıç tarihinde herhangi bir değişiklik olur mu?

5510 sayılı Kanuna göre askerlikte geçen hizmet süreleriniz, sigortalılığınızın başlangıç tarihinden önce ise; sigortalılık başlangıç tarihi, borçlandırılan süre kadar geriye götürülmektedir.

##### İstifa eden bir polis memuruyum. Fiili hizmet süresi zamlarımı 4/a (SSK) hizmetlerim ile birleştirebilir miyim?

Fiili hizmet sürelerine, fiili hizmet süresi zamları da ilave edilerek bildirildiğinden, ayrıca bir işleme gerek kalmaksızın söz konusu süreler, toplam fiili hizmet süreleri birleştirilir.

#### EK 5

##### Tarım ve orman işlerinde hizmet akdi ile süreksiz çalışanlar (ek 5 ) hangi kapsamda sigortalıdırlar?

Tarım ve orman işlerinde hizmet akdi ile süreksiz çalışanlar (ek 5 ) 5510 sayılı kanunun 4 üncü maddenin 1 inci fıkrasının (a) bendi kapsamında sigortalı sayılmışlardır.

##### Tarım ve orman işlerinde hizmet akdi ile süreksiz çalışanların (ek 5 ) sigortalılığı nasıl başlar?

Tarım işlerinde süreksiz çalışanlardan gerekli şartları taşıyan kişilerin “Tarım İşlerinde Hizmet Akdiyle Süreksiz Çalışanlara Ait Giriş Bildirgesi”ni sürekli ikametlerinin ya da çalıştıkları yerin bağlı bulunduğu muhtarlık ile ikamet ettikleri veya çalıştıkları il ya da ilçede bulunan tarım müdürlüklerine ve ziraat odalarına onaylatıp, sürekli ikametlerinin bağlı olduğu veya çalıştıkları sosyal güvenlik il müdürlüğüne/sosyal güvenlik merkezine müracaat etmeleri halinde, sigortalılıkları da müracaat ettikleri tarihten itibaren başlatılmaktadır.

##### Orman işlerinde süreksiz çalışanların sigortalılığı nasıl başlar?

Orman köylülerinden Kanunun ek 5 inci maddesine göre sigortalı olmak isteyenlerin “Orman İşlerinde Hizmet Akdiyle Süreksiz Çalışanlara Ait Giriş Bildirgesi”ni sürekli ikametlerinin bağlı bulunduğu muhtarlık ile sürekli ikametlerinin bulunduğu veya çalıştıkları yerin bağlı olduğu Orman Genel Müdürlüğü ve bölge müdürlükleri ile Çevre ve Şehircilik Bakanlığına bağlı il müdürlükleri aracılığıyla veya kalkındırma kooperatiflerine onaylatıp sürekli ikametlerinin bağlı olduğu SGİM/SGM’ye müracaat edecekler, bunların sigortalılıkları ise müracaat ettikleri tarihten itibaren başlatılacaktır.

##### Ek 5 kapsamında sigortalılık ne zaman sona erer?

5510 sayılı Kanunun 4 üncü maddesine istinaden sigortalı olarak çalışmaya başlamaları halinde çalışmaya başladıkları tarihten,

Sigortalılıklarını sona erdirme talebinde bulunanların borçsuz olmaları halinde talep tarihinden,

Prim borcu olanlardan talepte bulunanların primi ödenmiş son günden,

Gelir ya da aylık talebinde bulunanların aylığa hak kazanmış olmak şartıyla talep tarihinden,

Kanunun ek 5 nci maddesi kapsamında prim ödeyen ve sadece bu kapsamda prim borcu bulunan sigortalıların, tahsis talep tarihinden önce veya sonra ek 5 prim borcunu ödemek istemeyerek talepte bulunmaları halinde, sigortalılıkları primi ödenmiş son günden,

Ölen sigortalının ölüm tarihinden,

itibaren sona erecektir.

##### Tarım ve orman işlerinde hizmet akdi ile süreksiz çalışanların ödeyecekleri prim tutarı nedir?

5510 sayılı Kanunun Ek 5 inci maddesi kapsamında Tarım ve orman işlerinde hizmet akdi ile süreksiz çalışanlar, 82 nci maddeye göre belirlenen prime esas kazancın alt ve üst sınırı arasında olmak kaydıyla sigortalı tarafından belirlenen günlük kazancın otuz katının %35,5’i oranında prim öderler. Bunun %21’i malûllük, yaşlılık ve ölüm sigortaları, %12,5’i genel sağlık sigortası, %2’si iş kazası ve meslek hastalıkları sigortası primidir. 2026 yılı için asgari 11.725,65 TL, azami 105.530,85 TL prim ödenmektedir.

##### Ek 5 sigortalıları hangi kapsamda sigortalı sayılmaktadırlar?

Ek 5 sigortalıları 5510 sayılı kanunun 4 ‘üncü birinci fıkrasının a bendi kapsamında sigortalı sayılmaktadırlar (4/a).

##### Ek 5 Kapsamındaki Sigortalılara Kısa Vadeli Sigorta Kollarından Sağlanan Yardımlar nelerdir?

Sigortalıya ek 5 kapsamında geçici iş göremezlik süresince günlük geçici iş göremezlik ödeneği verilmekte, sürekli iş göremezlik geliri bağlanmakta, İş kazası ve ya meslek hastalığı sonucu ölen sigortalının hak sahiplerine gelir bağlanmakta, Gelir bağlanmış olan kız çocuklarına evlenme ödeneği verilmekte, İş kazası ve meslek hastalığı sonucu ölen sigortalı için cenaze ödeneği verilmektedir.

##### Ek 5 kapsamındaki sigortalılar analık ve hastalık sigortalarından yararlanabilirler mi?

Bu işçiler işçileri analık ve hastalık sigorta kolları kapsamına alınmamışlardır. Yani bu kişiler iş kazası ve meslek hastalığı halleri haricinde hastalıkları veya doğum nedeni ile istirahat aldıklarında geçici iş göremezlik ödeneğinden yararlanamamaktadırlar.

##### Ek 5 sigortalılarının iş kazası ve meslek hastalığı sigortasından sağlanan yardımlardan faydalanabilmeleri için hangi şartlar gereklidir?

Sigortalıların iş kazası ve meslek hastalığı sigorta kollarından sağlanan yardımlardan yararlanabilmeleri için, iş kazasının olduğu tarihten en az 10 gün önce tescil edilmiş olmaları ve sigortalılıklarının sona ermemiş olması gerekmektedir.

##### Ek 5 sigortalılarına gelir ya da aylık bağlanabilmesi için hangi şartlar gerekmektedir?

Ek 5 sigortalılarının iş kazası ve meslek hastalığından dolayı geçici iş göremezlik ödeneği ödenmesi veya sürekli iş göremezlik geliri ya da malullük, yaşlılık ve ölüm sigortalarından aylık bağlanabilmesi için prim ve prime ilişkin her türlü borçlarının ödenmiş olması gerekmektedir.

#### EK 6

##### Ticari taksi, dolmuş ve bunun gibi şehir içi toplu taşıma araçlarında bir veya birden fazla işverenin yanında10 günden az çalışanlar 30 gün hizmet kazanabilirler mi?

Ticari taksi, dolmuş ve bunun gibi şehir içi toplu taşıma araçlarında bir veya birden fazla işverenin yanında ay içerisinde çalışma saati süresine göre hesaplanan çalışma gün sayısı on günden az olanlar, Kanunun ek 6 ncı madde kapsamında sigortalı olmaları halinde 30 gün üzerinden primlerini kendileri ödemek koşuluyla bu süreler için Kanunun 4/a kapsamında sigortalı sayılabilmektedir.

##### Sanatçılar sigortalı mıdır?

Hizmet akdine tabi çalışan sanatçılar Kanunun 4 üncü maddesinin birinci fıkrasının (a) bendi kapsamında sigortalı sayılmaktadırlar. Ayrıca Kanunun ek 6 ncı maddesine istinaden Kültür ve Turizm Bakanlığınca belirlenecek alanlarda kısmi süreli iş sözleşmesiyle bir veya birden fazla kişi tarafından çalıştırılanlardan ay içerisinde çalışma saati süresine göre hesaplanan çalışma gün sayısı on günden az olanların kendileri tarafından aylık otuz gün hizmet üzerinden karşılığı primi ödemeleri durumunda bu kişiler 4 üncü maddesinin birinci fıkrasının (a) bendi kapsamında sigortalı sayılmaktadırlar.

##### Kimler Ek 6 kapsamında sigortalı olabilmenin şartları nelerdir?

Kanunun 4 üncü maddesinin birinci fıkrasının (a) bendi kapsamında tam süreli çalışmamak ve uzun vadeli sigorta kollarına tabi olmamak,

Kanunun 4 üncü maddesinin birinci fıkrasının (b) ve (c) bentlerine tabi sigortalı olmamak,

İsteğe bağlı sigortalı olmamak,

506 sayılı Kanunun geçici 20 nci maddesi kapsamında sigortalı olmamak,

Kendi sigortalılıklarından dolayı gelir veya aylık almamak.

##### Kendi sigortalılıklarından dolayı aylık alanlar Ek 6’ ncı madde kapsamında sigortalı olabilir mi?

Kendi sigortalılıklarından dolayı aylık alan sigortalılar ek 6 ncı madde kapsamında sigortalı olamazlar.

##### 5510 sayılı Kanunun Ek 6’ ncı maddesi kapsamında sigortalılık ne zaman başlar?

5510 sayılı Kanunun ek 6 ncı maddesi kapsamında sigortalı olmak isteyenlerin “Şehir İçi Toplu Taşıma Araçlarında Kısmi Süreli Çalışanlara Ait Giriş Bildirgesi”ni Kuruma verdikleri tarih itibariyle sigortalılıkları başlar. Yine Bu madde kapsamında sigorta hak ve yükümlülükleri; kendilerince veya kendilerini çalıştıranlar tarafından ya da çalışanların üye oldukları meslek odası, birlik veya benzeri kuruluşlarca bildirimin Kuruma yapıldığı tarihten itibaren başlar.

##### Kişinin birden fazla toplu taşıma aracı sahibinin yanında çalışması veya yeni bir toplu taşıma aracı sahibiyle çalışmaya başlaması halinde hangi kısmi süreli iş sözleşmesinin kuruma verilmesi gerekir?

Ek 6 kapsamındaki sigortalıların ay içerisinde birden fazla toplu taşıma aracı sahibinin yanında çalışması veya yeni bir toplu taşıma aracı sahibiyle çalışmaya başlaması halinde, kişinin her bir araç sahibiyle yapmış olduğu kısmi süreli iş sözleşmeleri Kuruma verecektir.

##### Ek 6 kapsamında sigortalı olmak isteyen sanatçılar kuruma ne şekilde başvurmalıdır?

5510 sayılı Kanunun ek 6 ncı maddesi kapsamında sigortalı olmak isteyenler “Sanatçı Olarak Kısmi Süreli Çalışanlara Ait Giriş Bildirgesi” ile Kuruma müracaat edeceklerdir.

##### Ek 6 kapsamında sigortalılık ne zaman sona erer?

5510 sayılı Kanunun 4. maddesinin birinci fıkrasının (a), (b) ve (c) bendi kapsamında uzun vadeli kollarına tabi çalışamaya başlaması,

İsteğe bağlı sigortalı olması,

Toplu taşıma aracı sahibinin yanında on günden fazla çalışması,

Bu kapsamdaki çalışmasının sona ermesi,

Çalıştıran kişilerin/işverenlerin talebi ölümü halinde sona erdirilir.

##### Ek 6 kapsamında kişi en fazla ne kadar prim gün sayısı kazanabilir?

Kanunun Ek 6’ ıncı maddesine göre çalışanlar için ay 30 gün, yıl ise 360 gün olarak dikkate alınmaktadır.

##### 2026 yılında Ek 6 kapsamındaki sigortalıların ödeyecekleri prim tutarı ne kadardır?

Kanunun Ek 6 ncı maddesine tabi olarak ticari taksi, dolmuş ve benzeri nitelikteki şehir içi toplu taşıma araçlarında çalışanlar ile Kültür ve Turizm Bakanlığınca belirlenecek alanlarda kısmi süreli iş sözleşmesiyle bir veya birden fazla kişi tarafından çalıştırılanlar ;

1/1/2026 ila 31/12/2026 tarihleri arasında işsizlik sigortası primi ödemek istemeyenler;

Günlük kazanç alt sınırına göre : 1.101,00 TL x 30 x % 33,5 = 11.065,05 TL,

Günlük kazanç üst sınırına göre : 9.909,00 TL x 30 x % 33,5 = 99.585,45 TL,

1/1/2026 ila 31/12/2026 tarihleri arasında işsizlik sigortası primi dahil ödemek isteyenler;

Günlük kazanç alt sınırına göre : 1.101,00 TL x 30 x % 36,5 = 12.055,95 TL,

Günlük kazanç üst sınırına göre : 9.909,00 TL x 30 x % 36,5 = 108.503,55 TL,

ödeyeceklerdir.

##### Ev hizmetlerinde çalışanlar sigortalı mıdır?

5510 sayılı Kanunun Ek 9 uncu maddesi kapsamında ev hizmetlerinde çalışanlar sigortalı sayılmıştır.

#### EK 9

##### Hangi işler ev hizmeti sayılır?

Ev içerisinde yaşayanlar tarafından yapılabilecek temizlik, ütü, yemek yapma, çamaşır, bulaşık yıkama, alışveriş ve bahçe işleri ile çocuk, yaşlı veya özel bakıma ihtiyacı olan kişilerin bakım işlerinin ev halkı dışındaki bireyler tarafından yapılması işleri ev hizmeti sayılacaktır.

Çocuk, yaşlı veya özel bakım işinin ev hizmetinde çalışanın evinde ya da hastane, bakımevi vb yerlerde yapılması da ev hizmeti sayılacaktır.

Ev içinde yaşayanları evden alarak alışverişe, gezmeye götüren, boş zamanını evin bölüm ve eklentilerinde geçiren şoförlük hizmeti ev hizmeti sayılacaktır.

Aynı evde oturan üçüncü dereceye kadar akraba olanların yaptıkları işler ev hizmeti sayılmayacaktır.

##### Ev hizmetlerinde sigortalı çalıştırma ile getirilen yeni uygulamadan hangi işverenler yararlanabilecektir?

Ev hizmetlerinde sigortalı çalıştırmayı düzenleyen yeni uygulamadan gerçek kişiler yararlanacak olup tüzel kişilerin talepleri kabul edilmeyecektir.

##### Ev hizmetlerinde çalışanların sigortalılığı nasıl sağlanacak?

Ev hizmetlerinde sigortalı çalıştıranlar hakkında bu işlerin ay içinde 10 günden az ve 10 günden fazla yapılıp yapılmadığına göre işlem yapılacaktır.

Ayda 10 günden az çalışanlar iş kazası ve meslek hastalığı yönünden sigortalı sayılacak, primleri çalıştıran kişi tarafından ödenecek, sigortalılar isterlerse takip eden ayın sonuna kadar uzun vade (yaşlılık) ve genel sağlık sigortası primi ödeyebilecektir.

Ayda 10 gün ve üzerinde çalışanların primleri işverenleri tarafından kolay işverenlik uygulamaları çerçevesinde ödenecektir.

##### Ev hizmetinde ayda 10 günden az çalışanların sigortalılığı nasıl sağlanacak?

Evinde ayda 10 günden az süre ile sigortalı çalıştıranlar bu kişiler için çalıştırdıkları her bir gün için asgari ücretin günlük tutarının % 2’si oranında iş kazası ve meslek hastalığı primi ödeyecektir.

İş kazası ve meslek hastalığında 01.01.2025-31.12.2025 tarihleri arasında bir gün için ödenecek tutar 17,34₺ dir.

##### Ev hizmetinde ayda 10 günden az sigortalı çalıştıranlar Kuruma nasıl başvuracak?

Ev hizmetlerinde 10 günden az çalışanlar için bunları çalıştıranlar “EV HİZMETLERİNDE ON GÜNDEN AZ ÇALIŞTIRILACAKLARA İLİŞKİN FORM” ile Kuruma müracaat edebilir,

Ev hizmetlerinde ayda 10 günden az süre ile sigortalı çalıştıranlar [“www.turkiye.gov.tr”](https://www.turkiye.gov.tr/) uygulaması aracılığıyla da müracaat edebileceklerdir. Bu şekilde müracaat edecekler “e-hizmetler” menüsünden “SGK”yı seçerek “4A On Günden Az Süreli Ev Hizmetleri İşveren Başvuru ve Sorgulama” ekranından çalıştırılan sigortalının TC numarası ve çalıştırılan gün girilerek sigortalı bildirimi yapabileceklerdir. [“www.turkiye.gov.tr”](https://www.turkiye.gov.tr/) uygulamasından müracaat edenlerin ayrıca “EV HİZMETLERİNDE ON GÜNDEN AZ ÇALIŞTIRILACAKLARA İLİŞKİN FORM” düzenlenmesine gerek bulunmamaktadır.

Kuruma doğrudan ya da posta yoluyla, [“www.turkiye.gov.tr”](https://www.turkiye.gov.tr/) uygulamasından müracaat edenler iş kazası ve meslek hastalığı primini banka aracılığı ile ödeyebileceklerdir.

##### Ev hizmetlerinde ayda 10 günden az sigortalı çalıştıranlar her defa müracaat edecek mi?

Ev hizmetlerinde ayda 10 günden az sigortalı çalıştıranların bu çalışmanın takip eden aylara da devam etmesi halinde “EV HİZMETLERİNDE ON GÜNDEN AZ ÇALIŞTIRILACAKLARA İLİŞKİN FORM”un “Çalışma devamlı mı ?” kısmının işaretlenmesi yeterlidir.

[“www.turkiye.gov.tr”](https://www.turkiye.gov.tr/) uygulaması ile müracaat edenlerin her bir çalışma (gün ve kişi) için ayrıca işlem yapması gerekmektedir.

##### Kimler ev hizmetlerinde ayda 10 günden az süre ile çalışabilir?

Herhangi bir çalışması olmayanlar,

5510 sayılı Kanunun 4 üncü maddesinin birinci fıkrasının (a) ve (b) bentlerine tabi çalışanlar,

İsteğe bağlı sigortalılar,

2925 sayılı Kanuna, 5510 sayılı Kanunun ek 5 ve ek 6 ncı maddelerine tabi sigortalılar,

Kurumdan aylık ve gelir alanlar,

Ev hizmetlerinde ayda 10 günden az çalışabilirler.

Emekli aylığı alanların aylıkları kesilmez, bunlardan ayrıca uzun vade ve genel sağlık sigortası primi alınmaz.

##### Ev hizmetlerinde ayda 10 günden az süre ile çalışan sigortalılar emeklilik sigortası primi ödeyebilecek mi?

Ev hizmetinde ayda 10 günden az çalışan sigortalılar için ayrıca 30 gün üzerinden uzun vadeli sigorta kolları (emeklilik) ve genel sağlık sigortası primi ödemelerine imkân sağlanmış olup sigortalıların bu primi ödemeleri için Kuruma müracaat etmelerine gerek bulunmamaktadır.

Ev hizmetinde çalışan kişinin uzun vade ve genel sağlık sigortası primi ödemesi için çalıştıran kişi tarafından 1 gün iş kazası primi bildirilmesi yeterli olacaktır.

Sigortalılar uzun vade ve genel sağlık sigortası primini takip eden ayın sonuna kadar ödeyebilecek olup bu sürenin geçirilmesi halinde primin bir daha ödenme imkânı kalmayacaktır.

##### Ev hizmetlerinde ayda 10 günden az süre ile çalışanların ödeyeceği emeklilik ve sağlık sigortası primi ne kadar?

Ev hizmetlerinde ayda 10 günden az çalışanlar 1/1/2025-31/12/2025 tarihleri arasında 30 gün için 866,85 TL x 30 x % 32.5 = 8.451,79 ödeyeceklerdir.

##### Ev hizmetlerinde ayda 10 günden az çalışanlar genel sağlık sigortası yardımlarından nasıl yararlanacaklar?

Ev hizmetlerinde ayda 10 günden az çalışması olanlar uzun vade ve genel sağlık sigortası primini takip eden ayın sonuna kadar ödemeleri halinde sağlık yardımlarından faydalanabilecekler. Prim ödememeleri halinde ise bakmakla yükümlü olunanlara sağlık yardımları önceki statüleri üzerinden verilmeye devam edecektir.

Bakmakla yükümlü olunmayanlar gelir testi sonucuna göre genel sağlık sigortalısı olacaklardır.

Örneğin eşinden dolayı sağlık yardımlarından yararlanan ev hizmetlerinde gündelikçi olarak çalışan kadın sigortalının uzun vade ve genel sağlık sigortası primi ödememesi halinde eşinden dolayı sağlık yardımı almaya devam edecektir.

Babasından dolayı yetim aylığı alan kızın ev hizmetinde 10 günden az çalışması uzun vade ve genel sağlık sigortası primi ödenmemesi halinde yetim aylığı kesilmeyecek, sağlık yardımlarını almaya devam edecektir.

##### Ev hizmetlerinde ayda 10 günden az sigortalı çalıştıranların başka yükümlülükleri var mı?

Ev hizmetinde ayda 10 günden az sigortalı çalıştıranlar işveren sayılmayacak olup sadece sigortalılar adına iş kazası ve meslek hastalığı primi ödeyecektir.

Ayrıca;

İşyeri tesciline ilişkin işyeri bildirgesi,

Sigortalı tesciline ilişkin işe giriş bildirgesi,

Prim tahakkuk ve ödemeler için aylık prim ve hizmet belgesi,

Sigortalının işten ayrılması halinde düzenlenen işten ayrılış bildirgesi,

10 günden az sigortalı çalıştıranlardan alınmayacaktır.

##### Ev hizmetlerinde 10 günden az süreli yabancı uyruklu çalıştırılabilir mi?

Ev hizmetlerinde yabancı uyruklular kısmi süreli çalıştırılamamaktadır. Yabancı uyrukluların ev hizmetlerinde 10 günden az süre ile çalıştırıldığının tespiti halinde bunlar hakkında 10 gün ve daha fazla süre ile sigortalı çalıştıran işverenlere ilişkin hükümler uygulanacak ay içinde çalışma gün sayısı 30 gün olarak alınacaktır.

#### FİİLİ HİZMET ZAMMI

##### Fiili hizmet süresi zammından yararlandırılacak sigortalılar kimlerdir?

Kurşun üretilen galenit, serüzit, anglezit gibi cevherlerin çıkarılmasına ilişkin maden ocağı işlerinde çalışanlar,

Kurşunlu madenlerden yahut içinde kurşun bulunan kül, maden köpüğü, kurşun fırın kurumu, üstübeç artığı ve benzeri maddelerden kurşun üretimi için yapılan izabe işlerinde çalışanlar,

Antimuan, kalay, bronz ve benzeri maddelerle yapılan kurşun alaşımı işlerinde çalışanlar,

Kurşun izabe fırınlarının teksif odalarında biriken kuru tozları kaldırma işlerinde çalışanlar,

Cam yapımında kullanılan ilkel maddeleri toz haline getirme, eleme, karıştırma ve kurutma işlerinde (bu işleri yapmak üzere tam kapalı odalar içinde otomatik makineli tesisat veya çalışma ortamındaki tozları sağlık için tehlike oluşturmayacak düzeye indiren havalandırma tesisatı bulunmadığı takdirde) çalışanlar,

Eritme işlerinde (otomatik besleme fırınlarıyla çalışılmadığı takdirde) çalışanlar,

Ateşçilik işlerinde çalışanlar,

Üfleme işlerinde (tamamen otomatik makinelerle yapılmadığı takdirde) çalışanlar,

Basınçla yapılan cam işlerinde (cam tazyiki işleri) çalışanlar,

Ayna camı sanatında potalı cam dökümü işlerinde (potalar kalıp masasına mekanik araçlarla taşınmadığı takdirde) çalışanlar,

Camı fırın başından alma işlerinde çalışanlar,

Yayma fırınlarında düzeltme işlerinde çalışanlar,

Tıraş işlerinde çalışanlar,

Asitle hak ve cilâlama işlerinde çalışanlar,

Basınçlı havayla kum püskürten cihazlarla yapılan işlerde (çalışma ortamındaki tozları sağlık için tehlike oluşturmayacak düzeye indiren havalandırma tesisatı bulunmadığı takdirde) çalışanlar,

Pota ve taş odalarında görülen işlerde çalışanlar,

Cıva izabe fırınlarında görülen işlerde çalışanlar,

Elementer cıva bulunan ocaklarda görülen işlerde çalışanlar,

İlkel maddeleri kırma, ufalama, ezme, eleme ve karıştırma işlerinde çalışanlar,

Otomatik fırınlarda pişirme işlerinde çalışanlar,

Klinkeri öğütme, eleme, torba ve fıçılara koyma işlerinde (otomatik olarak tozun etrafa yayılmasını önleyici bir düzenleme yapılmadığı takdirde) çalışanlar,

Ateşçilik, ocak temizliği, jeneratör, doldurma, boşaltma ve temizleme işlerinde çalışanlar,

Kimyasal arıtma işlerinde çalışanlar,

Gazın geçtiği cihaz ve boruların onarılması ve temizlenmesi işlerinde çalışanlar,

Kok fabrikalarında kömür ve ocak işlerinde çalışanlar,

Elektrik enerji üretim santrallerinin kazan dairesindeki ateşçilik, kül ve kömürlerin taşınması işlerinde çalışanlar,

Termik santrallerle her çeşit buhar kazanlarının kazan dairesindeki ateşçilik, kül ve kömürlerin taşınması işlerinde çalışanlar,

Alüminyum oksit üretimi işlerinde çalışanlar,

Alüminyum bronzu hazırlama işlerinde çalışanlar,

Alüminyum madeni üretimi işlerinde çalışanlar,

Demir izabe fabrikalarında cevherin demire çevrilmesi işleriyle boru fabrikalarının fırın ve döküm dairelerinde yapılan işlerinde çalışanlar,

Çelikhanelerin çelik yapılan fırınlarıyla bunların teferruat ve eklentilerinden olan ikinci derecedeki fırınlarda ve konvertörlerde yapılan işlerinde çalışanlar,

Sıvı haldeki demir ve çeliğin tesisat ve teçhizatla veya mekanik olarak taşınmasına ilişkin işlerde çalışanlar,

Sıcak veya sıvı haldeki cürufun taşınması ve işlenmesi işlerinde çalışanlar,

Haddehanelerde (soğuk demirle çalışılan haddehaneler hariç), fırınlarda, hadde serilerinde, haddehaneyi kızgın veya sıvı çelik yahut demirle besleyen tesisat ve araçlarla görülen işlerle kızgın halde olan yarı mamul parçaların kesilmesi ve hazırlanması işlerinde çalışanlar,

Döküm kalıp ve maçalarının yapılması ve döküme hazır duruma getirilmesi işlerinde çalışanlar,

Döküm şarjının hazırlanması ve her çeşit maden eritme (izabe) fırınlarının döküme hazır duruma getirilmesi işlerinde çalışanlar,

Maden eritme ve dökme işlerinde çalışanlar,

Asit için hammaddelerin hazırlanması işlerinde çalışanlar,

Asidin yapılma safhalarındaki işlerinde çalışanlar,

Baca gazlarından asit elde edilmesi işlerinde çalışanlar,

Maden ocakları (elementer cıva bulunduğu saptanan cıva maden ocakları hariç), kanalizasyon ve tünel yapımı gibi yer altında yapılan işlerde çalışanlar,

Doğal ve yapay radyoaktif, radyoiyonizan maddeler veya bütün diğer korpüsküler emanasyon kaynakları ile yapılan işlerde çalışanlar,

Su altında basınçlı hava içinde çalışmayı gerektiren işlerden 35-40 (40 hariç) m. derinlik veya 3,5-4 (3,5 hariç) kg/cm2 basınçta yapılan işlerde çalışanlar,

Dalgıçlık işinde çalışanlar,

Subay, yedek subay, astsubay, yedek astsubay, uzman jandarma, uzman erbaşlar ve sözleşmeli erbaş ve erler,

Asaleti onaylanmış olmak şartıyla adaylıkta geçirilen süreler dahil polis memuru, baş polis memuru ve kıdemli baş polis memuru, komiser yardımcısı, komiser, baş komiser, emniyet amiri, emniyet müdürleri ile bu ve daha yukarı maaş ve derecelerdeki emniyet mensupları, Milli İstihbarat Teşkilâtı mensupları,

Yangın söndürme işlerinde çalışanlar,

Basın Kartı Yönetmeliğine göre basın kartı sahibi olmak suretiyle fiilen çalışanlar,

Basın Kartı Yönetmeliğine göre basın kartı sahibi olmak suretiyle; Türkiye Radyo Televizyon Kurumunda haber hizmetinde fiilen çalışanlar,

Yasama organı üyeleri ile Cumhurbaşkanı yardımcıları ve Bakanlar,

Ceza infaz kurumu müdürü, idare memuru, infaz ve koruma başmemuru, infaz koruma memuru unvanlı kadrolarda çalışanlar,

Adalet Bakanlığı taşra teşkilatına tahsisli kadro veya pozisyonlarda bulunup ceza infaz kurumlarında hükümlü ve tutuklularla bilfiil irtibat içinde olan diğer görevlerde çalışanlar,

11/4/1928 tarihli ve 1219 sayılı Kanun, 25/2/1954 tarihli ve 6283 sayılı Hemşirelik Kanunu ve 18/12/1953 tarihli ve 6197 sayılı Eczacılar ve Eczaneler Hakkında Kanun kapsamında sağlık meslek mensubu sayılan ve insan sağlığı için koruyucu, teşhis, tedavi ve rehabilite edici hizmetlerde çalışanlar.

##### Hangi şartlarda fiili hizmet süresi zammından faydalanılabilir?

Kanunun 40 ıncı maddesi kapsamında sayılan iş veya görevlerde çalışan sigortalıların fiili hizmet süresi zammından yararlanabilmesi, yasada belirtilen işyerlerinde ve belirtilen işleri fiilen yapması koşullarının birlikte gerçekleşmesine bağlı bulunmaktadır. Diğer bir ifade ile fiili hizmet süresi zammından, 4 üncü maddenin birinci fıkrasının (a) ve (c) bentleri kapsamında çalışan ve fiilen 40 ıncı maddenin ikinci fıkrasındaki tabloda belirtilen işleri yapmaları nedeniyle işlerin risklerine maruz kalan sigortalılar yararlandırılacaktır.

#### MUHTASAR VE PRİM HİZMET BEYANNAMESİ

##### Muhtasar ve prim hizmet beyannamesi vermekle yükümlü olanlar kimlerdir?

5510 sayılı Kanunun 4 üncü maddesinin birinci fıkrasının (a) bendi kapsamında sigortalı sayılan kişileri (Ek 9 uncu maddesi kapsamındaki sigortalılar hariç) bildirmekle yükümlü olanlar,

Geçici 20 nci maddesi kapsamındaki sandıklar, (Sandık personelinden işsizlik sigortası primi kesilenler)

Muhtasar ve prim hizmet beyannamesi vermekle yükümlüdür.

##### Muhtasar ve prim hizmet beyannamesinin elektronik ortamda verilmesi zorunlu mudur?

4/1/1961 tarihli ve 213 sayılı Vergi Usul Kanununun mükerrer 257 nci maddesi ile 5510 sayılı Kanunun 100 üncü maddesinin verdiği yetkilere dayanılarak muhtasar ve prim hizmet beyannamesinin elektronik ortamda verilmesi zorunludur. Muhtasar ve prim hizmet beyannamesi hiçbir durumda kağıt ortamında verilemeyecektir.

##### Muhtasar ve prim hizmet beyannamesi ne zaman ve nereye verilecektir?

Sigortalıların cari aya ait prime esas kazanç ve hizmet bilgilerini içeren muhtasar ve prim hizmet beyannamesinin en geç ertesi ayın 26 ıncı günü saat 23.59’a kadar gönderilecektir.

##### İçinde bulunulan ayın 15’i ile müteakip ayın 14’ü arasındaki çalışmaları karşılığı ücret alan sigortalılar için muhtasar ve prim hizmet beyannamesi ne zaman ve nereye verilecektir?

İçinde bulunulan ayın 15’i ile müteakip ayın 14’ü arasındaki çalışmaları karşılığı ücret alan sigortalıların prime esas kazanç ve hizmet bilgilerini içeren Muhtasar Prim ve Hizmet Beyannamesi en geç beyannamenin ilişkin olduğu ayı takip eden ayın 26’sı saat 23.59’a kadar gönderilecektir.

##### Biten özel bina inşaat ve ihale konusu işler için muhtasar ve prim hizmet beyannamesinin takip eden ay beklenilmeden verilmesi mümkün müdür?

Biten özel bina inşaat ve ihale konusu işler ile çalıştırılan tüm sigortalıların işten ayrılış bildirgesi verilmiş olan işyerleri için, sadece prime esas kazanç ve hizmet bilgilerini ihtiva eden Muhtasar ve Prim Hizmet Beyannamesi işlemlerin gerçekleşmiş olduğu ay içerisinde de verilebilecektir.

##### Muhtasar ve prim hizmet beyannamesi hangi durumda Sosyal Güvenlik Kurumuna verilmiş sayılacaktır?

5510 sayılı Kanuna göre her bir işyerinde çalıştırılan sigortalıların prime esas kazanç ve hizmet bilgilerini ihtiva eden Muhtasar ve Prim Hizmet Beyannamesi, mükellef/işveren veya aracılık yetkisi verilmiş gerçek/tüzel kişiler tarafından onaylanarak vergi dairesine verildiği anda Kuruma da verilmiş sayılır.

##### Muhtasar ve prim hizmet beyannamesinin verilmesinde hata bulunması halinde beyanname kabul edilecek midir?

Muhtasar ve Prim Hizmet Beyannamesinde, primin tahakkuk ettirilmesini engelleyen hata tespit edilmesi halinde bu hata kaynağı ile birlikte beyannameyi gönderene elektronik ortamda bildirilecektir. Beyannameyi gönderen tarafından söz konusu hatalar düzeltildikten sonra beyanname gönderilebilecektir.

##### Muhtasar ve prim hizmet beyannamesinin sigortalıların prime esas kazanç ve hizmet bilgilerine ilişkin tahakkuklar elektronik ortamda mı iletilecektir?

Onaylama işlemi tamamlanan beyannameye ait tahakkuk fişi/fişleri düzenlenerek mükellefe/işverene veya aracılık yetkisi verilmiş gerçek/tüzel kişiye elektronik ortamda iletilecektir. Bu ileti tahakkuk fişinin/fişlerinin mükellefe/işverene tebliği yerine geçecektir.

##### Muhtasar ve prim hizmet beyannamesindeki istenen bilgiler sigortalı bazında mı doldurulacaktır?

Muhtasar ve prim hizmet beyannamesinde prime esas kazanç ve hizmet bilgileri her bir işyeri için sigortalı bazında doldurulacaktır.

##### Muhtasar ve prim hizmet beyannamesinde prime esas kazanç ve hizmet bilgilerine ilişkin düzeltme beyannamesi verilirken beyannamede yalnızca düzeltme yapılacak sigortalıların prime esas kazanç ve hizmet bilgileri mi yer alacaktır?

Muhtasar ve prim hizmet beyannamesinde prime esas kazanç ve hizmet bilgilerine ilişkin düzeltme beyannamesi verilirken;

Bütün bilgiler yeniden girilerek düzeltme beyannamesi gönderilebilir veya sadece iptal edilmek, değiştirilmek veya eklenmek istenilen bilgiler girilebilir. Sadece iptal edilmek, değiştirilmek veya eklenmek istenilen bilgilerin girilebilmesi için düzeltme beyannamesinde yer alan “Bu döneme ilişkin önceki beyannamemde/beyannamelerimde beyan ettiğim sigortalı çalışan bilgilerinin aşağıdaki tabloda yapmış olduğum değişlik ve eklemeler dışında aynı olduğunu beyan ederim.” kutucuğunun işaretlenmesi gerekmektedir.

##### Sosyal Sigorta İşlemleri Yönetmeliğinde belirtilen yasal süresi dışında verilmiş olmakla birlikte yasal süresi içinde verilmiş gibi kabul edilen haller nedeniyle verilmesi gereken düzeltme beyannameleri nasıl verilecektir?

Sosyal Sigorta İşlemleri Yönetmeliğinde belirtilen yasal süresi dışında verilmiş olmakla birlikte yasal süresi içinde verilmiş gibi kabul edilen hallerden;

Toplu İş Sözleşmesine (TİS) ilişkin belgeler e-Bildirge V.1’den verilmeye devam edilecektir.

Sayılan diğer haller için kağıt ortamında aylık prim ve hizmet belgesi verilecektir.

##### Beyanname gönderme aracılık yetkisi almış bulunan gerçek ve tüzel kişilerin mevcut e-beyanname kullanıcı kodu, parola ve şifrelerini kullanarak Muhtasar ve Prim Hizmet Beyannamesi göndermeleri mümkün müdür?

Aracılık yetkisi almış bulunan gerçek ve tüzel kişilerin mevcut e-beyanname kullanıcı kodu, parola ve şifrelerini kullanarak Muhtasar ve Prim Hizmet Beyannamesi göndermeleri mümkün bulunmaktadır.

##### Muhtasar ve Prim Hizmet Beyannamesi dışında kalan ve Sosyal Güvenlik Kurumuna karşı elektronik ortamda yerine getirilmesi gereken yükümlülükler için Sosyal Güvenlik Kurumundan şifre alınması gerekmekte midir?

Muhtasar ve Prim Hizmet Beyannamesi dışında kalan ve Sosyal Güvenlik Kurumuna karşı elektronik ortamda yerine getirilmesi gereken yükümlülükler için Sosyal Güvenlik Kurumundan şifre alınması gerekmektedir.

##### e-Sigorta kullanıcı başvurusu bulunamadı hatası alınması halinde yapılması gerekli olan işlem nedir?

İşyerlerinin e-Sigorta başvurusu olmaması halinde ise bu hata mesajı verilmektedir. Bunun için e-Sigorta kullanıcı başvurusunda bulunmak gerekmektedir.

##### Beyannamede yer alan meslek adı ve kodu hangi kriter esas alınarak bildirilecektir?

Meslek adı ve kodunun bildirilmesinde beyannamenin verilmesi gereken ayda/dönemde sigortalıların fiilen yaptıkları işe uygun meslek adı ve kodu bildirilecektir.

Muhtasar ve prim hizmet beyannamesinde, sigortalıların işyerlerinde fiilen yaptıkları işe uygun meslek adı ve kodunu, gerçeğe aykırı bildiren her bir işyeri için aylık asgari ücreti geçmemek üzere meslek adı ve kodu gerçeğe aykırı bildirilen sigortalı başına asgari ücretin onda biri tutarında idari para cezası uygulanacaktır.

##### Sigortalıya yapılan ücret ve ücret dışı ödeme toplamının prime esas kazanç üst sınırını aşması halinde bildirim nasıl yapılacaktır?

Sosyal güvenlik kurumuna ilişkin yapılması gereken bildirim prime esas kazanç üst sınırına kadar yapılacaktır.

“İlgili Döneme Ait Gelir Vergisi Matrahı” sütununa yapılan ödemenin tamamı yazılacaktır.

##### Muhtasar ve Prim Hizmet Beyannamesi hangi kodlu beyannameler ile verilebilmektedir?

1003A Kodlu Muhtasar ve Prim Hizmet Beyannamesi ile 1003B Kodlu Muhtasar ve Prim Hizmet Beyannamesi ile bildirim yapılması mümkündür.

##### Vergi kesintisi yapma yükümlülüğü bulunmayan, sadece çalıştırdıkları sigortalıların prim ve hizmet bildirimlerini yapmak amacıyla 0003 gelir stopajı mükellefiyeti açtıranlar hangi kodlu beyanname ile bildirim yapabileceklerdir?

Bu durumdakiler 1003A kodlu Muhtasar ve Prim Hizmet Beyannamesini ile bildirim yapabileceklerdir.

##### 1003B Kodlu Muhtasar ve Prim Hizmet Beyannamesi ile hangi halde bildirim yapılabilecektir?

1003B kodlu Muhtasar ve Prim Hizmet Beyannamesi 340 sıra no.lu Vergi Usul Kanunu Genel Tebliğine göre beyannamelerini kendileri gönderebilen mükelleflerin çalıştırdıkları sigortalılara ilişkin hem vergi kesintileri hem de sigorta primlerini, ücret ödemeleri dışında kalan diğer vergi kesintilerinden ayrı olarak beyan etmek istemeleri halinde kullanılabilecektir.

Bunun için vergi dairesinden 0095 vergi türünden mükellefiyet açtırılması ve “MuhSGK Özel Yetki” kullanıcısı tanımlı şifre alınması gerekmektedir.

##### Genel bütçe kapsamında kamu kurumlarında döner sermayeden ödeme yapılan sigortalıların bildirimi nasıl yapılacaktır?

Genel bütçe kapsamında kamu kurumlarında döner sermayeden ödeme yapılan sigortalıların bildirimi için Sosyal Güvenlik Kurumunda ayrı bir işyeri dosyasının bulunması ve bunlar için vergi kesintisi yapılması halinde Muhtasar ve Prim Hizmet Beyannamesi ile bildirim yapılacaktır.

Genel bütçe kapsamında kamu kurumlarında döner sermayeden ödeme yapılan sigortalıların bildirimi için ayrı bir işyeri dosyası açılmadan genel bütçeden bildirim yapılan sigortalılar ile birlikte aynı dosyadan bildirim yapılıyorsa aylık prim ve hizmet belgesi ile bildirim yapılacaktır.

##### Beyannamenin sisteme girilmesinden sonra beyannamenin sigorta primlerine ilişkin kısmının onaylanması işlemi nereden yapılacaktır?

Beyannamenin sisteme girilmesinden sonra beyannamenin sigorta primlerine ilişkin kısmının onaylama işlemi e-Beyanname sistemi üzerinden yapılacaktır.

Bu bakımdan e-Bildirge V2 sisteminde onaylama işlemi yapılmayacak olup V2 sisteminde beyannamenin sigorta primlerine ilişkin kısmı görüntülenebilecektir.

##### Muhtasar ve Prim Hizmet Beyannamesi ile yapılan sigorta bildirimlerine ilişkin oluşan tahakkukların ödeme sürelerinde değişiklik var mıdır?

Sigorta bildirimlerine ilişkin oluşan tahakkuklar mevcut olarak belirlenen sürelerde ödenecektir.

##### Ücret ve ücret dışı ödeme yapılan ancak 5510 sayılı Kanuna göre sigortalı sayılmayanlar için beyannamenin Sosyal Güvenlik Kurumuna ilişkin kısmının bildirilecek midir?

SPEKe tabi olmayan kazançlar için Muhtasar ve Prim Hizmet Beyannamesi gönderilmesi gerekmemektedir.

##### Muhtasar ve Prim Hizmet Beyannamesi uygulamasının kapsamı dışında kalanlar kimlerdir?

Genel Bütçeli Kuruluşlar, 28, 46 ve 47 numaralı belge türüyle bildirim yapan İŞKUR Genel Müdürlüğü, Ek-9 uncu madde kapsamında kolay işverenliğe geçen ev hizmetleri ve konut kapıcılığı işyerleri, 4/c kapsamındaki memurların bildirimi bu kapsamda değildir.

##### Aile sağlığı merkezleri muhtasar ve prim hizmet beyannamesi uygulaması kapsamında mıdır?

Aile Sağlığı Merkezleri SGK mevzuatına göre adi ortaklık veya gerçek kişi olarak tescil edilmektedir. Hazine ve Maliye Bakanlığınca yapılan düzenlemelere göre ise Aile Sağlığı Merkezindeki doktorlardan birisi adına 0003 gelir stopaj mükellefiyeti tesis edilmesi gerekmektedir.

Bu konuda dikkat edilmesi gereken en önemli husus bağlı olunan Sosyal Güvenlik İl Müdürlüğünde Aile Sağlığı Merkezi tescilinde yer alan NACE kodunun “8621.02-Aile ve toplum sağlığı merkezleri tarafından sağlanan yatılı olmayan genel hekimlik uygulama faaliyetleri (yatılı hastane faaliyetleri ile ebeler, hemşireler ve fizyoterapistlerce gerçekleştirilen paramedikal faaliyetler hariç)” olmasının sağlanmasıdır. Aile Sağlığı Merkezlerinin NACE kodlarının farklı olması durumunda beyanname gönderilemeyecektir. Bu nedenle Aile hekimliklerinin NACE kodunun doğru olması önem arz etmektedir.

##### Kolay işverenlik uygulamasına geçen apartman yönetimleri muhtasar ve prim hizmet beyannamesi verecek midir?

SGK “Kolay İşverenlik Uygulaması”na geçen apartman yönetimlerinin Muhtasar ve Prim Hizmet Beyannamesi göndermelerine gerek bulunmamaktadır. Bu yöntemden yararlanmak isteyen apartman yönetimleri e-Sigorta şifreleri ile [https://uyg.sgk.gov.tr/IsverenSistemi](https://uyg.sgk.gov.tr/IsverenSistemi) adresinden giriş yaptıktan sonra başvurularını tamamlayabilirler.

##### Kolay işverenlik uygulamasına geçmemiş apartman yönetimleri muhtasar ve prim hizmet beyannamesi verecek midir?

Kolay işverenliğe geçmemiş apartman yönetimleri ise Muhtasar ve Prim Hizmet Beyannamesini e-Beyanname uygulaması üzerinden göndereceklerdir. Kolay işverenlik yöntemini seçmeyen apartman yönetimlerinin öncelikle apartmanın bulunduğu yere göre yetkili vergi dairesine başvurarak 0003 Gelir Vergisi Stopaj mükellefiyeti tesis ettirmeleri gerekmektedir.

##### 5510 sayılı Kanunun Ek 9 uncu maddesi kapsamında ev hizmetlerinde sigortalı çalıştıranlar muhtasar ve prim hizmet beyannamesi gönderecek midir?

Ev hizmetlerinde kolay işverenliği seçmeyenler veya 5510 sayılı Kanunun Ek-9uncu maddesi kapsamına geçmeksizin işyeri sicil numarası üzerinden ev hizmetlerinde çalışan sigortalılarını e-Bildirge sisteminden SGK’ya bildiren işverenler, sigortalı bildirimlerini 2020/Temmuz ayından itibaren Muhtasar ve Prim Hizmet Beyannamesiyle yapacaklardır.

##### Muhtasar ve prim hizmet beyannamesinin düzenlenmesi sırasında sigorta bildirimleri bölümünde gün bilgileri ne şekilde girilecektir?

“Prim Ödeme Gün Sayısı”, ay/dönem içindeki çalışmaları tam olan için ay/dönemin kaç gün olduğuna bakılmaksızın (ay/dönemin 28, 29, 30 veya 31 gün olması dikkate alınmaksızın) 30 gün olarak sisteme girilmelidir.

Bazı iş günlerinde çalışılmaması ve çalışılmayan günler için ücret alınmaması halinde çalışılmayan günler ayın kaç gün sürdüğüne göre ilgili ay/dönemdeki gün sayısından çıkartılarak prim ödeme gün sayısı belirlenecektir.

##### Muhtasar ve prim hizmet beyannamesinin gönderilmesi sırasında “UAVT adresi bulunamadı.” şeklinde hata alan işverenlerin ne şekilde işlem yapmaları gerekmektedir?

“UAVT adresi bulunamadı.” şeklinde hata alan işverenlerin [https://uyg.sgk.gov.tr/isyeriadresguncelleme/Welcome.do](https://uyg.sgk.gov.tr/isyeriadresguncelleme/Welcome.do) adresinden sisteme girip adreslerini tanımlanmaları gerekmektedir. Adresleri UAVT sisteminde kayıtlı değilse bir kereye mahsus “Ulusal Adres Veri Tabanında işyerinin adres bilgilerine ulaşılamamıştır.” kutucuğunu işaretlemeleri halinde bu uyarı mesajını almayacaklardır.

##### Muhtasar ve prim hizmet beyannamesinin gönderilmesi sırasında işyeri sicil sıra numarası, eski şube kod, yeni şube kod, il kodu, sigortalı T.C. kimlik numarası, sigortalı adı/soyadı, gün, kazanç gibi konularda hata alınması halinde ne şekilde işlem yapılacaktır?

Muhtasar ve Prim Hizmet Beyannamesinin gönderilmesi sırasında işyeri sicil sıra numarası, eski şube kod, yeni şube kod, il kodu, sigortalı T.C. kimlik numarası, sigortalı adı/soyadı, gün, kazanç gibi zorunlu alanların eksiksiz ve doğru olarak sisteme kaydedilerek gönderilmesi gerekmektedir. Söz konusu bilgilerin hatalı girilmesi halinde beyannamenin onaylanması mümkün bulunmamaktadır. Bu gibi durumlarda mükelleflerimize/işverenlerimize hatalı girişlere ilişkin mesaj dönülmektedir.

1. Soyadı bilgileri hatalıdır. Adı bilgileri hatalıdır. “TC Kimlik Numarası, Sicil Numarası bilgileri hatalıdır.” gibi sigortalının tesciline ilişkin hatalar için [https://uyg.sgk.gov.tr/SigortaliTescil/amp/loginldap](https://uyg.sgk.gov.tr/SigortaliTescil/amp/loginldap) adresinden gerekli düzeltmelerin yapılması gerekmektedir.

1. SGK kayıtlarında işverence belirtilen işyeri numarası (eski şube, yeni şube,işyeri sıra no, il kodu, aracı kodu) hatalı ise bu mesaj verilmektedir. Bu durumda, eski şube, yeni şube, işyeri sıra no, il kodu ve aracı kodunun işverence kontrol edilmesi gerekmektedir.

1. Sigortalı adına bir işten çıkış tarihi yazıldı ancak sistemde belirtilen tarihli bir işten ayrılış bildirgesi yok ise “İşten Çıkış Bilgisi Yanlış” mesajı verilmektedir. Bunun için, işten ayrılış bildirgesi verilmemişse işverence düzenlenerek Kuruma verilmesi ya da verilmesine rağmen tarih hatalı girilmişse tarihin düzeltilmesi gerekmektedir.

1. Sigortalı adına bir işe giriş tarihi yazıldı ancak sistemde belirtilen tarihli bir işe giriş bildirgesi yok ise “İşe Giriş Bilgisi Yanlış” mesajı verilmektedir. Bunun için, işe giriş bildirgesi verilmemişse işverence düzenlenerek SGK’ ya verilmesi ya da verilmesine rağmen tarih hatalı girilmişse tarihin düzeltilmesi gerekmektedir.

##### Muhtasar ve Prim Hizmet Beyannamesinin verilmesi aşamasında Vergi Kimlik Numarası ile SGK İşyeri Sicil Numarasının eşleştirilmesi gerekmekte midir?

Evet. Muhtasar ve Prim Hizmet Beyannamesi verilirken sorun yaşanmaması için vergi kimlik numarası ile prim ve hizmet bilgileri bildirilecek SGK işyeri sicil numaralarının Başkanlığımız İnternet Vergi Dairesinde Mükellef İşlemleri modülünde Mükellef Dosyası altında yer alan SGK 4/1-a İşyeri Sicil Bilgileri bölümünden kontrol edilmesi ve eksik veya hatalı olan işyeri bilgileri için bağlı olunan Sosyal Güvenlik Merkezine başvurulması gerekmektedir.

##### Bankaların merkez ve şube vergi numaraları farklı olduğundan, bunların merkezden muhtasar ve prim hizmet beyannamesi vermesi için nasıl bir işlem yapmaları gerekir?

Bankaların kayıtlı işyerlerinin SGK sistemindeki tescil bilgilerinin (faaliyette bulunulan sektör alanı) “BANKA” olarak güncellenmesi halinde banka merkezinden gönderilen beyannameler tüm şubeleri içerir şekilde gönderilebilecektir.

##### 2020/6 ve öncesi için geriye yönelik belgeler (B TAHAKKUK NEDENİ) ne şekilde verilecektir?

2020/6 ve öncesi için geriye yönelik belgeler e-Bildirge V.2den gönderilecektir. 2020/7 ve sonrası dönemleri için B TAHAKKUK NEDENİ Muhtasar ve Prim Hizmet Beyannamesi kullanılacaktır. Muhtasar ve Prim Hizmet Beyannamesi ile gönderilen çalışanlara ilişkin geriye yönelik bilgiler işveren intrada ilgili Kurum ünitesinin onayına düşecektir.

##### SGK tescilinde genel bütçe olarak işaretlendiği için aylık prim ve hizmet belgesi göndermiş ancak daha sonra tescildeki genel bütçe kodu kaldırılmış işyerleri muhtasar ve prim hizmet beyannamesi göndermek istediklerinde her hangi bir uyarı verilecek midir?

SGK sistemlerinde, tescilde genel bütçe olarak işaretlenmiş ve e-Bildirge V.2 uygulamasından Aylık Prim ve Hizmet Belgesi göndermiş ancak daha sonra tescildeki genel bütçe kodu kaldırılmış işyerleri için Muhtasar ve Prim Hizmet Beyannamesi gönderilmek istenildiğinde “Diğer ortamdan verilmiş belgeniz var belge veremezsiniz.” uyarısı verilmeksizin Muhtasar ve Prim Hizmet Beyannamesi gönderilmesine izin verilecektir.

##### Muhtasar ve Prim Hizmet Beyannamesi için gerekli teknik ve mevzuat desteği alınabilecek kanallar nelerdir?

Beyannamenin vergi kesintileri ile ilgili bölümleri için Gelir İdaresi Başkanlığı adına, Vergi İletişim Merkezi (189) veya mphb@gelirler.gov.tr adresinden gerekli teknik ve mevzuat desteği verilmektedir. Beyannamenin “SGK Bildirimleri” bölümü ile ilgili olarak Sosyal Güvenlik Kurumu adına Çalışma Hayatı İletişim Merkezi (170) veya isverensistemi@sgk.gov.tr adresinden gerekli hizmetler verilmektedir.

#### 4/C VE İŞTİRAKÇİLİK (EMEKLİ SANDIĞI)

##### Askerlik borçlanmalarında ödeme süresi ne kadardır?

5510 sayılı Kanunun 41. Maddesi gereği yapılan tüm borçlanmalarda olduğu gibi askerlik borçlanmasında da sigortalıların, taraflarına borcun tebliğinden itibaren 1 aylık ödeme süresi bulunmaktadır.

5434 sayılı Kanuna tabi kamu görevlisi sigortalıların ise askerlik borçlanmalarını Kurumlarınca aylıklarından %16 oranında kesinti yapılmak suretiyle taksitle veya taraflarınca tek seferde ödeme imkanı bulunmaktadır.

##### Kısmi askerlik borçlanması yapabilir miyim?

Evet.

##### Devlet Memuruyum. 4/c (Emekli Sandığı) hizmeti ile iç içe geçen 4/a (SSK) hizmetinden hangisi geçerlidir?

4/c’ye (Emekli Sandığı) tabi hizmet süreleriniz geçerli olup, 4/a (SSK) hizmetlerinizin iptal edilmesi gerekmektedir.

##### 5510 sayılı Yasa hükümlerine göre polisler hangi eğitim sürelerini borçlanabilirler?

5510 sayılı Kanunun yürürlüğe girdiği tarihte Polis Akademisi ile fakülte ve yüksek okullarda Emniyet Genel Müdürlüğü hesabına okunan veya kendi hesabına okumakta iken Emniyet Genel Müdürlüğü hesabına okumaya devam edilen öğrencilik sürelerinin,

5510 sayılı Kanunun yürürlüğe girdiği tarihte Emniyet Hizmetleri sınıfında 4/1(c) bendi kapsamında sigortalı olarak çalışmakta olanların Polis Akademisi ile fakülte ve yüksek okullarda Emniyet Genel Müdürlüğü hesabına okunan veya kendi hesabına okumakta iken Emniyet Genel Müdürlüğü hesabına okumaya devam edilen öğrencilik sürelerinin,

Fakülte ve yüksekokullarda kendi hesabına okuduktan sonra, komiser yardımcısı veya polis memuru olarak atananların başarılı öğrenim sürelerinin (sivil öğrencilik süreleri),

borçlandırılması mümkündür.

##### Devlet Memuru olarak çalışıyorum. Yedek subay okulunda geçen öğrencilik sürelerimi borçlanabilmem için gerekli belgeler nelerdir?

Borçlanma talep dilekçesi elden, posta yolu ile veya e-devlet üzerinden başvurabilirsiniz.

##### Devlet Memuru bir bayanım. Doğum borçlanması yaptığım sürelere emekli ikramiyesi alabilir miyim?

Doğum borçlanması yaptığınız hizmet sürelerinize emekli ikramiyesi ödenmektedir.

##### Türk Silahlı Kuvvetlerinde görev yapan subaylar, en fazla kaç yıl fiili hizmet süresi zammından yararlanabilirler?

Türk Silahlı Kuvvetlerinde görev yapan subaylar, en fazla 8 yıl fiili hizmet süresi zammından yararlanabilirler.

##### Türk Silahlı Kuvvetlerinde Yedek Subay olarak görev yaptığım sürelere fiili hizmet süresi zammı alabilir miyim?

Türk Silahlı Kuvvetlerinde yedek subay olarak görev yapanlara fiilen çalıştığı her yıl için 90 gün fiili hizmet süresi zammı verilmektedir.

##### Türk Silahlı Kuvvetlerinde Subay olarak görev yapmaktayım. Ücretsiz izinde geçen sürelerime fiili hizmet süresi zammı alabilir miyim?

Ücretsiz izinde geçen sürelere, fiili hizmet süresi zammı verilmemektedir.

##### Polis memuru bir bayanım. Ücretsiz iznimi borçlandım, bu sürelere fiili hizmet süresi zammı alabilir miyim?

Ücretsiz izinli olarak geçen sürenizi borçlanmış olsanız bile bu sürelere fiili hizmet süresi zammı verilmemektedir.

##### Emniyet Hizmetlerinde çalışan Polis Memuruyum. En fazla kaç yıl fiili hizmet süresi zammı alabilirim?

Emniyet Hizmetlerinde çalışan polis memurları en fazla 8 yıl fiili hizmet süresi zammından yararlanabilirler.

##### Türk Silahlı Kuvvetlerinde Uzman çavuş olarak görev yapmaktayım. Fiili hizmet süresi zammı ne kadardır?

Türk Silahlı Kuvvetlerinde çalışan uzman erbaşlara fiilen çalıştığı her yıl için 90 gün fiili hizmet süresi zammı verilmektedir.

##### Milli İstihbarat Teşkilatı Mensubuyum. Fiili Hizmet Süresi Zammım ne kadardır?

Milli İstihbarat Teşkilatı mensuplarına toplamda 8 yılı geçmemek üzere yıllık olarak 90 gün fiili hizmet süresi zammı verilmektedir.

##### Emniyet teşkilatında çalışan komiserim. 2 yıl yurt dışında görevlendirildim. Bu sürelere fiili hizmet süresi zammı alabilir miyim?

Kadronuzun Emniyet hizmetleri sınıfında kalması ve bulunduğunuz kadro ile ilişiğinizin kesilmemesi şartıyla, fiili hizmet süresi zammından yararlanmaya devam edersiniz.

##### Devlet memuruyum 60 gün fiili hizmet süresi zammı uygulanan bir işte çalışıyorum. Benden ve kurumumdan tahsil edilecek malullük, yaşlılık ve ölüm sigortası prim oranları kaçtır?

Çalışmalarının 60 gün fiili hizmet süresi zammı eklenecek işler kapsamında olması durumunda malullük, yaşlılık ve ölüm sigorta prim oranı 3,33 puan artırılmak suretiyle belirlenerek, bu şekilde bulunacak orana ait primin işveren tarafından ödenmesi gerektiğinden; malullük, yaşlılık ve ölüm sigorta primi sigortalı hissesi %9, işveren hissesi %14,33 olmak üzere toplam %23,33 olacaktır.

##### Devlet memuruyum. 90 gün fiili hizmet süresi zammı uygulanan bir işte çalışıyorum. Benden ve Kurumumdan tahsil edilecek malullük, yaşlılık ve ölüm sigortası prim oranları kaçtır?

90 gün fiili hizmet süresi zammı eklenecek işler kapsamında olması durumunda malullük, yaşlılık ve ölüm sigorta prim oranı 5 puan artırılmak suretiyle belirlenerek, bu şekilde bulunacak orana ait primin işveren tarafından ödenmesi gerektiğinden; malullük, yaşlılık ve ölüm sigorta primi sigortalı hissesi %9, işveren hissesi %16 olmak üzere toplam %25 olacaktır.

##### Devlet memuruyum. 180 gün fiili hizmet süresi zammı uygulanan bir işte çalışıyorum. Benden ve kurumumdan tahsil edilecek malullük, yaşlılık ve ölüm sigortası prim oranları kaçtır?

180 gün fiili hizmet süresi zammı eklenecek işler kapsamında olması durumunda malullük, yaşlılık ve ölüm sigorta prim oranı 10 puan artırılmak suretiyle belirlenerek, bu şekilde bulunacak orana ait primin işveren tarafından ödenmesi gerektiğinden; malullük, yaşlılık ve ölüm sigorta primi sigortalı hissesi %9, işveren hissesi %21 olmak üzere toplam %30 olacaktır.

##### Emekli Sandığına tabi bir Subayım. Harp Okulunda geçen sürelerime fiili hizmet süresi zammı verilir mi?

Harp Okullarında geçen öğrencilik süreleri için fiili hizmet süresi zammı verilmemektedir.

##### Emekli Sandığından sicil numarası alabilmem için gerekli belgeler nelerdir?

Emekli sicil numaranızı, Kurumunuz aracılığı ile alabilirsiniz.

Görev yapmakta olduğu Kuruma müracaat edilmesi yeterlidir.

##### Devlet Memuruyum. Üniversitede geçen fahri asistanlık sürelerimi borçlanmak istiyorum. Gerekli olan belgeler nelerdir?

Borçlanma talep dilekçesi ve fahri asistanlık sürelerinin başlangıç ve bitiş tarihlerini gösterir belge ile elden, posta ile veya e-devlet kanalıyla borçlanma başvurusu yapabilirsiniz.

##### 01.10.2008 tarihinden önce isteğe bağlı iştirakçi iken kendi isteğimle sigortalılığımı sona erdirdim. Yeniden aynı Kanuna tabi isteğe bağlı sigortalı olabilir miyim?

Tekrar isteğe bağlı iştirakçi olmanız mümkün değildir.

##### 01.10.2008 tarihinden önce isteğe bağlı iştirakçi iken emekli kesenek ve kurum karşılığını ödememem nedeniyle sigortalılığım sona erdi. Yeniden aynı Kanuna tabi isteğe bağlı iştirakçi olabilir miyim?

Toplu ya da fasılalı olarak toplam 6 aydan daha fazla emeklilik keseneği ve kurum karşılığı ödememe nedeniyle isteğe bağlı iştirakçilikleri sona erenlerin tekrar isteğe bağlı iştirakçi olmaları mümkün değildir.

##### Zorunlu sigortalı olmam nedeniyle 01.10.2008 tarihinden önce isteğe bağlı iştirakçiliğim sona erdi. Yeniden aynı Kanun kapsamında isteğe bağlı sigortalı olabilir miyim?

Zorunlu sigortalı olmaları nedeniyle isteğe bağlı iştirakçilikleri sona erenler, zorunlu sigortalılığının sona erdiği tarihten itibaren 6 ay içinde yazılı olarak müracaat etmeleri halinde tekrar isteğe bağlı iştirakçi olabilirler.

##### 01.10.2008 tarihinden sonra göre Devlet memuru olarak göreve başladım. Kıst aylıklarımdan sigorta primi kesilir mi?

5510 sayılı Kanunun 4/1-c bendine tabi sigortalılardan Ekim 2008 aybaşından sonra göreve başlayanların, göreve başladıkları aya ait kıst aylıklarından sigorta primi alınır.

##### Devlet memuru iken tutuklanıp beraat ettim. Tutuklu kaldığım sürelerin primleri ne şekilde tahsil edilir?

Görevden uzaklaştırılan, görevi ile ilgili olsun veya olmasın herhangi bir suçtan tutuklanan veya gözaltına alınanlardan, kanunları gereğince eksik aylığa müstahak bulunanların prime esas kazançlarının yarısı üzerinden; bu müddetler için sonradan görevlerine iade edilerek tam aylığa hak kazananların ise prime esas kazançlarının tamamı üzerinden prim alınır.

##### Emekli Sandığına tabi isteğe bağlı iştirakçilik hangi hallerde son bulur?

1. Toplu ya da fasılalı olarak toplam 6 aydan daha fazla emeklilik keseneği ve kurum karşılıklarının süresi içinde yatırılmaması,

1. İsteğe bağlı iştirakçi olarak, Emekli Sandığı ile ilgilendirildikten sonra, 01.10.2008 tarihinden sonra 4/a (SSK) veya 4/b (BAĞ-KUR) kapsamında çalışmaya başlanılması,

1. Vazgeçme isteklerinin Kuruma yazılı olarak bildirmesi hallerinde Emekli sandığına tabi isteğe bağlı iştirakçilik sona erer.

##### Emekli Sandığı Kanunu uyarınca, isteğe bağlı iştirakçilerin yatırması gereken aylık kesenek ve kurum karşılık tutarı ne kadardır?

İsteğe bağlı iştirakçilerin ödemesi gereken bir aylık kesenek ve karşılık tutarı sigortalının görevinden ayrıldığı tarihteki derece kademesinin göstergesi, varsa bu dereceye ait ek gösterge rakamının müracaat ettiği tarihteki katsayı ile çarpımı sonucu bulunacak tutara o tarihte yürürlükte olan taban aylığı, kıdem aylığı, emeklilik tazminatı tutarı ilave edilmek suretiyle bulunacak toplam tutarın %16 emeklilik keseneği ve %20 kurum karşılığı olmak üzere toplam %36’sıdır.

Ayrıca, 5434 sayılı Kanunun mülga 12 nci maddesi uyarınca isteğe bağlı iştirakçi olarak Kurumumuzla ilgilendirilenler 1/1/2012 tarihinden itibaren isteklerine bakılmaksızın %12 oranındaki genel sağlık sigortası primlerinin tamamını da kendileri ödeyeceklerdir.

##### Zorunlu sigortalı olmam nedeniyle 5434 sayılı Kanuna göre isteğe bağlı iştirakçiliğim sona erdi. Yeniden aynı Kanun kapsamında isteğe bağlı sigortalı olabilir miyim?

Zorunlu sigortalılığınızın sona erdiği tarihten itibaren 6 ay içinde yazılı olarak müracaat etmeniz halinde tekrar isteğe bağlı iştirakçi olabilirsiniz.

##### 5434 sayılı Kanuna göre isteğe bağlı iştirakçi iken emekli kesenek ve kurum karşılığını ödememem nedeniyle sigortalılığım sona erdi. Yeniden aynı Kanuna tabi isteğe bağlı iştirakçi olabilir miyim?

Toplu ya da fasılalı olarak toplam 6 aydan daha fazla emeklilik keseneği ve kurum karşılığı ödememe nedeniyle isteğe bağlı iştirakçilikleri sona erenlerin 5434 sayılı Kanun uyarınca tekrar isteğe bağlı iştirakçi olmalarına imkan bulunmamaktadır.

##### Emekli Sandığına tabi 25 yıl hizmetim varken istifa ettim. Yaşım dolana kadar hangi haklardan faydalanabilirim?

Kanunda öngörülen yaşını doldurduğu tarihte yazılı olarak müracaat etmesi halinde emekli aylığınız bağlanacaktır. Bu zaman zarfında genel sağlık sigortasına prim ödeyerek sağlık haklarından faydalanabilirsiniz.

##### Askeri öğrencilik süreleri sigortalılık süresi sayılmakta mıdır?

15/10/2008 tarihi itibariyle askeri öğrencilik süreleri mesleğe atanılması şartı ile sigortalı hizmet sayılmaktadır. (5510 4/d)

15/10/2008 öncesinde atandığı için haklarında 5434 sayılı Kanun hükümleri uygulanmakta kişilerin askeri okul süreleri ise;

11/7/1978 tarihi itibariyle harp okulunda, astsubay sınıf okulunda geçen 18 yaş üstü süreler okulun başarı ile bitirmiş olması şartıyla fiili hizmetten sayılmaktadır. Subay nasbedilmek şart değildir. (5434 12/j).

11/7/1978 tarihi öncesi astsubay sınıf okulu süreleri ise borçlanma kapsamında olup 5434 sayılı Kanunun geçici 170 nci maddesine göre ortakokul ve dengi okulu, astsubay hazırlama okulu, lise ve dengi okulu mezunu olup da sınıf okullarını başarı ile bitirerek astsubay nasbedilenlerin astsubay sınıf okullarında geçen başarılı eğitim ve öğrenim süreleri fiili hizmet müddetinden sayılması ve bundan doğacak borçlanmaların iştirakçiler tarafından astsubay nasbedildikleri tarihteki astsubay çavuş aylığı üzerinden Kurumumuza bir yıl içinde ödenmesi söz konusudur.

##### 5510 sayılı Kanun kapsamında 4/1-c sigortalısıyım ve göreve başlama tarihim 11/12/2008’ dir. Daha önce 1999-2000 öğretim yılında 8 ay süre ile vekil öğretmenlik yaptım. 5434 sayılı Kanuna tabi olur muyum?

Vekil öğretmenlik, vekil imamlık görevleri sırasında kişiler için Kurumumuza emekli keseneği gönderilmektedir ve 5434 sayılı Kanunun 31. maddesine göre adına kesenek gönderilmesi ile kişinin sigortalı hizmet süresi başlamaktadır. Dolayısıyla 5434 sayılı Kanuna tabi sigortalı sayılırsınız.

Eğer Kurumumuz mevcut kayıtlarında yer almayan vekil öğretmenliğiniz, vekil imamlığınız var ise görev yaptığınız sürelere ilişkin olarak görev yaptığınız okul, yer, tarih, il ve ilçe gibi verileri içeren bir dilekçe ve varsa konuya ilişkin olarak temin edebileceğiniz belge örnekleri ile Sosyal Güvenlik Kurumu Emeklilik Hizmetleri Genel Müdürlüğü Kamu Görevlileri Tescil ve Hizmet Daire Başkanlığı, Mithatpaşa Caddesi No:7 Sıhhiye Çankaya/ANKARA adresine müracaat etmeniz halinde durumunuzun incelenmesi mümkün olabilecektir.

##### 5434 sayılı Kanun kapsamında 4/1-c sigortalısıyım. Sigorta başlangıç tarihim 15/4/2000 olup 1993 yılında 8 ay süre ile vekil öğretmenlik yaptım. Bu durumun sigortalılığıma ve emeklilik haklarıma etkisi nedir?

Vekil öğretmenlik sürenize göre sigorta başlangıç tarihiniz belirlenecek olup emeklilik için gerekli yaş ve hizmet şartlarınız belirlenirken bu süreler de dikkate alınacaktır.

##### Açıktan vekil olarak atananların sosyal güvenlik statüsü nedir?

2008 Ekim ayı başından sonra 657 sayılı Kanunun 86. maddesi gereğince memurların, kanuni izin, geçici görev, disiplin cezası uygulaması veya görevden uzaklaştırma sebebiyle işlerinden geçici olarak ayrılmaları halinde yerlerine açıktan vekil olarak atananlar 5510 sayılı kanunun 4/1(c) bendine tabi sigortalı sayılacaktır.

##### HİTAP nedir? HİTAP kayıtlarım hatalı, ne yapmam gerekir?

Hizmet Takip Programı(HİTAP), 4/c sigortalılarının, ilk göreve başladıkları tarihten itibaren tüm hizmet sürelerini, emeklilikte tabi oldukları yaş ve emekli olabilecekleri tarihi gösteren programdır. HİTAP bilgileri, ilgililerin çalıştığı kurum/kurumlarca girilmektedir. HİTAP kayıtlarınızda hata var ise halen veya son defa çalıştığınız Kurumunuza başvurmanız gerekmektedir.

##### HİTAP dökümü resmi belge olarak kullanılabilir mi?

E-devlet sistemi üzerinden alınan hizmet belgesi, Kurumunuzca yapılan bildirimleri göstermektedir. Kurumunuz, siz emekli olana kadar bu bilgileri değiştirme ve güncelleme yetkisine sahiptir. Programa internet üzerinden aktarılacak bilgilerin doğruluğundan kamu idareleri sorumlu olup, aktarılacak bilgiler adli ve idari makamlar nezdinde resmî belge olarak geçerlidir.

##### E-devlet üzerinden hangi işlemleri yapabilirim?

E-devlet üzerinden SGK nın pek çok işlemi için müracaatta bulunmanız mümkündür.

Devlet memurlarının da SGK, Emeklilik Hizmetleri Genel Müdürlüğünce yürütülmekte olan işlemlerden sigortalılıklarına ilişkin kayıtları görme, isteğe bağlı ilgilendirilme başvurusu, borçlanma başvurusu, fiili hizmet süresi zammı bilgisi talebi, hak sahiplerine ölüm yardımı ödemesi veya dul/yetim aylığı bağlanması talebi gibi işlemlerini e-devlet kanalıyla yapabilmesi mümkündür.

Ayrıca Ekim 2008 aybaşından sonra göreve başlayan 5510 sayılı Kanuna tabi 4/1(c) sigortalılarının askerlik ve doğum borçlanması başvurusu ile birlikte borç tahakkuklarının da e-devlet kanalıyla yapılması mümkündür.

##### HİTAP üzerinden Kurumum vasıtasıyla hangi başvuruları yapabilirim?

Kurumunuzca HİTAP üzerinden sadece emeklilik başvuruları Kurumumuza iletilmektedir. Borçlanma vb. konulardaki Kurumumuza başvurularınızı e-devlet sayfanız aracılığıyla yapabilirsiniz.

##### Sağlık çalışanları fiili hizmet süresi zammından faydalanmakta mıdır?

5510 sayılı Kanunun 4 üncü maddesinin birinci fıkrasının (a) ve (c) bendine tabi sağlık çalışanları, 7146 sayılı Kanunun 11 inci maddesi ile 5510 sayılı Kanununun 40 ıncı maddesinin ikinci fıkrasında yer alan tabloya eklenen (20) sıra numarası ile hükmün yürürlüğe girdiği 03/08/2018 tarihinden geçerli olmak üzere Sağlık Bakanlığınca belirlenen unvan ve kadrolarda insan sağlığına ilişkin işlerde geçen fiili çalışmalarının her 360 günü için 60 gün fiili hizmet süresi zammından yararlandırılmaktadır.

##### Ceza İnfaz Kurumlarında görev yapanlar fiili hizmet süresi zammından yararlandırılmakta mıdır?

15/8/2017 tarihli ve 694 sayılı KHK 153 üncü maddesi ile 5510 sayılı Kanununun 40 ıncı maddesinin ikinci fıkrasında yer alan tabloya eklenen (19) sıra numarası ile eklenen ve 1/09/2017 tarihi itibariyle yürürlüğe giren hüküm gereğince ceza infaz kurumlarında ceza infaz kurumu müdürü, idare memuru, infaz ve koruma baş memuru, infaz ve koruma memuru unvanlı kadrolarda bulunanlar ile Adalet Bakanlığı taşra teşkilatına tahsisli kadro veya pozisyonlarda bulunup ceza infaz kurumlarında görev yapan ve ceza infaz kurumlarında hükümlü ve tutuklularla bilfiil irtibat içinde olan diğer görevliler fiili çalışmalarının her 360 günü için 90 gün fiili hizmet süresi zammından yararlandırılmaktadır.

##### Emekli aylığı almakta iken belediye başkanlığı görevine seçilenler de 5510 sayılı Kanunun 4/1-c bendi kapsamında sigortalı olmak zorunda mıdır?

Emekli aylığı almakta iken belediye başkanı olanların 5510 sayılı Kanunun 4/1-c bendi kapsamında sigortalı olmaları, sigortalıların isteğine bağlıdır. Bunlar isterlerse emekli aylığı kesilmek suretiyle dilekçelerinin kurum kayıtlarına geçtiği tarihi takip eden ay başından itibaren bu kapsamda sigortalı olabilirler.

##### Emekli aylığı almakta iken belediye başkan yardımcısı olarak görevlendirilenler 5510 sayılı Kanunun 4/1-c bendi kapsamında sigortalı olabilirler mi?

5393 sayılı Belediyeler Kanunun 49 uncu maddesi sadece aktif sigortalı olanlara bu hakkı vermiş olup, emekli statüsünde olanların 4/1-c bendi kapsamında sigortalı olmaları mümkün değildir.

##### İl Genel Meclisi Üyeleri 5510 sayılı Kanunun 4/1-c bendi kapsamında sigortalı olabilirler mi?

İl Genel Meclisi Üyeleri 5510 sayılı Kanunun 4/1-c bendi kapsamında sigortalı sayılmazlar.

##### İl encümenine seçimle gelen üyeler 5510 sayılı Kanunun 4/1-c bendi kapsamında sigortalı olabilirler mi?

İl encümenine seçimle gelen üyeleri isteklerine bakılmaksızın zorunlu olarak 5510 sayılı Kanunun 4/1-c bendi kapsamında sigortalıdırlar.

##### 5510 sayılı Kanunun 4/1-b bendi kapsamında sigortalılığı devam etmekte iken il encümen üyeliğine seçilenlerin bu kapsamda sigortalılığı devam eder mi?

İl encümenin seçimle gelen üyeleri 5510 sayılı Kanunun 4/1-c bendi kapsamında sigortalı sayıldıklarından bunların 4/1-b kapsamındaki sigortalılığı il encümen üyeliğine seçildiği tarihten itibaren son bulacaktır.

### EMEKLİLİK

#### YAŞLILIK AYLIĞI 4/A(MÜLGA SSK)

##### Yaşlılık sigortasından sağlanan yardımlar nelerdir?

Yaşlılık aylığı bağlanması ve yaşlılık toptan ödemesi yapılmasıdır.

##### Yaşlılık aylığına hak kazanmak için hangi şartları yerine getirmek gerekmektedir?

5510 sayılı Kanunun yürürlük tarihinden önce sigortalı olanların yaşlılık aylığına hak kazanma koşulları 506 ve 2925 sayılı kanun hükümlerine göre belirlenmektedir. 506 sayılı Kanuna tabi malullük, yaşlılık ve ölüm sigortalarına prim ödeyenlerin, bu sigorta kollarından aylığa hak kazanıp kazanmadıklarının tespitinde; belli bir yaşa ulaşma, belli bir süre prim ödeme, belli bir süre sigortalı olma, sigortalı işten ayrılma ve Kurumdan yazılı istekte bulunma koşullarının yerine getirilmesi aranmakta olup, bu koşullardan herhangi birinin eksik olması halinde, sigortalıya aylık bağlanmasına imkan bulunmamaktadır.

Bununla birlikte 7438 sayılı Kanun ile 5510 sayılı Kanuna eklenen geçici 95inci madde gereğince 8.9.1999 (dahil) tarihinden önce sigortalı olanlardan, 03.03.2023 (dahil) tarihinden sonra talepte bulunanlar için yaşlılık aylığına hak kazanma koşullarından yaş şartı kaldırılmıştır.

##### Yaşlılık aylığı bağlanacak statü nasıl belirlenir?

01 Ekim 2008 ve sonrasında ilk defa sigortalı olanlar çalışma hayatı boyunca en fazla hizmetinin bulunduğu statüden emekli olacaktır. Bu tarihten önce sigortalı olanlar ise son yedi yıllık fiili hizmet süresi içinde fiili hizmet süresi fazla statüden, hizmet sürelerinin eşit olması halinde ise eşit hizmet sürelerinden sonuncusunun tabi olduğu statüden bağlanır.

##### Yaşlılık aylığı ne zaman başlar?

Sigortalıların aylığa hak kazanma şartlarını yerine getirmeleri halinde aylıkları, yazılı istek tarihini takip eden aybaşından itibaren başlamaktadır.

##### Yaşlılık aylığı nasıl hesaplanır?

5510 sayılı Kanunun 4 üncü maddesinin birinci fıkrasının (a) ve (b) bentleri kapsamındaki sigortalıların yaşlılık aylığı, ortalama aylık kazancı ile aylık bağlama oranının çarpımı sonucunda bulunan tutardır. Ortalama aylık kazanç, sigortalının her yıla ait prime esas kazancının, kazancın ait olduğu yıldan itibaren aylık talep tarihine kadar geçen yıllar için, her yıl gerçekleşen güncelleme katsayısı ile güncellenerek bulunan kazançlar toplamının, itibarî hizmet süresi ile fiilî hizmet süresi zammı hariç toplam prim ödeme gün sayısına bölünmesi suretiyle hesaplanan ortalama günlük kazancın otuz katıdır. Aylık bağlama oranı, sigortalının malullük, yaşlılık ve ölüm sigortalarına tâbi geçen toplam prim ödeme gün sayısının her 360 günü için % 2 olarak uygulanır. Bu hesaplamada 360 günden eksik süreler orantılı olarak dikkate alınır. Ancak aylık bağlama oranı % 90ı geçemez.

##### Aylık artış oranları nasıl belirlenir?

Kurumumuzca bağlanan aylıklar, her yılın Ocak ve Temmuz tarihlerinden geçerli olmak üzere bir önceki altı aylık döneme ait TÜFE oranı kadar artırılır.

##### 5510 sayılı Kanunun yürürlüğe girdiği tarihten önce sigortalı oldum ve 4 (a) kapsamında yaşlılık aylığı alıyorum. 4(a),(b),(c) ye tabi olarak çalışmaya başlamam halinde aylığım kesilir mi?

İlk defa 5510 sayılı Kanunun yürürlüğe girdiği tarihten önce sigortalı olan ve tarafına 4(a) kapsamında yaşlılık aylığı bağlanan sigortalının 4(a) kapsamında çalışması durumunda tercihine bağlı olarak aylığı kesilir ve hakkında tüm sigorta kolları uygulanır ya da aylığı kesilmez ve prime esas kazançları üzerinden sosyal güvenlik destek primi kesilir. Yaşlılık aylığı almaktayken 4 (b) kapsamında sigortalı olanların 1/3/2016 tarihinden itibaren tercihlerine göre aylıkları kesilir ve hakkında tüm sigorta kolları uygulanır ya da aylıkları kesilmez ve sigortalı sayılmazlar. 4(c) kapsamında çalışılması durumunda 5335 sayılı Kanun gereği aylığı kesilir ve hakkında tüm sigorta kolları uygulanır.

##### Hangi sigortalılar daha kolay şartlar ile yaşlılık aylığına hak kazanmaktadır?

Sosyal güvenlik uygulamalarında;

*Çalışmaya başladığı tarihten önce malul olanlar,

*(7538 sayılı Kanunla vergi indiriminden yararlanarak aylık bağlanma hakkı kaldırıldığından, 15.01.2025 tarihinden sonra talepte bulunanlar için çalışma gücü kayıp oranına göre değerlendirme yapılmaktadır. ÇIKARILMASI),

*Çalışma gücü kaybı olanlar,

*Maden işyerlerinin yer altı işlerinde çalışanlar,

*Erken yaşlandığı tespit edilenler,

özel olarak korunmakta ve bu sigortalıların daha kolay şartlarda emekli olabilmelerine imkan tanınmaktadır.

##### Emekliyim tüm sigorta kollarına tabi olarak çalışmaya başladım. İşten ayrıldığımda emekli aylığım tekrar nasıl bağlanır? Tekrar hesap edilir mi?

Yeni aylık, eski aylığın kesildiği tarihten sonra aylıklara yapılacak artışlar uygulanarak yeni aylık başlangıç tarihi itibarıyla bulunan tutarı ile emeklilik sonrası çalışmaya ait kısmi aylığın toplamından oluşur.

##### Yaşlılık toptan ödemesi almak için hangi şartları yerine getirmem gerekiyor?

5510 sayılı Kanunun 31 inci maddesine göre yaşlılık toptan ödemesi, 4 (a) ve (b) kapsamında sigortalı olanlardan,

1. Çalıştığı işten ayrılan veya işyerini kapatan,
2. Kanunun 28 inci maddesinin ikinci fıkrasının (a) bendinde belirtilen yaş şartını (kadınlar için 58, erkekler için 60 yaş) doldurduğu halde malullük ve yaşlılık aylığı bağlanmasına hak kazanamayan sigortalılara yapılır.

##### Yaşlılık toptan ödemesi nasıl hesaplanır?

Toptan ödemeye esas hizmet sürelerinin Kanunun yürürlük tarihinden önce (2008/Ekim (hariç)) olması halinde 5510 sayılı Kanunun yürürlük tarihi itibarıyla hesaplanarak, Kanunun yürürlüğe girdiği tarih ile toptan ödemenin yapılmasına ilişkin yazılı istek tarihine kadar geçen yıllar için her yılın güncelleme katsayısı ile güncellenerek bulunan tutar,

Kanunun yürürlüğe girdiği tarihten (2008/Ekim (dahil)) sonraki süreler için primin ait olduğu yıldan itibaren yazılı istek tarihine kadar geçen yıllar için, her yılın gerçekleşen güncelleme katsayısı ile güncellenerek tespit edilen tutar,

toptan ödeme olarak ödenmektedir.

##### 5510 Sayılı Kanuna göre yaşlılık aylığı ile birlikte ölen eşinden dolayı da ölüm aylığına hak kazananlara bu aylıklardan hangisi bağlanır?

Malullük, vazife malullüğü veya yaşlılık aylığı ile birlikte, ölen eşinden dolayı da aylığa hak kazanan sigortalıya her iki aylığı bağlanır.

##### 5510 Sayılı Kanuna göre hem malullük hem de yaşlılık aylığına hak kazananlara bu aylıklardan hangisi bağlanır?

Hem malullük hem de yaşlılık aylığına hak kazanan sigortalıya, bu aylıklardan yüksek olanı, aylıklar eşitse yalnız yaşlılık aylığı bağlanır.

##### Ağır engelli çocuğu bulunan kadın sigortalılar için emeklilik şartlarında kolaylık sağlanmakta mıdır?

5510 sayılı Kanunun 28 inci maddesine göre, emeklilik veya yaşlılık aylığı bağlanması talebinde bulunan kadın sigortalılardan başka birinin sürekli bakımına muhtaç derecede ağır engelli çocuğu bulunanların, bu Kanunun yürürlüğe girdiği tarihten sonra geçen prim ödeme gün sayılarının dörtte biri, prim ödeme gün sayıları toplamına eklenir ve eklenen bu süreler emeklilik yaş hadlerinden de indirilir. Dolayısıyla ağır engelli çocuğu bulunan kadın sigortalılara bu yöndeki bir uygulama ile tabi oldukları emeklilik şartlarından daha erken aylık bağlanması imkanı getirilmiştir.

##### Yaşlılık aylığı başvurusu nereye yapılır ve istenecek belgeler nelerdir?

Sigortalının 5510 sayılı Kanunun 4 üncü maddesinin birinci fıkrasının (a) bendi kapsamında bulunması halinde yaşlılık aylığı bağlanabilmesi için, çalıştığı işten ayrıldıktan sonra örneği Kurumumuzca hazırlanan Gelir/Aylık/Ödenek Talep Belgesi ile hizmet akdine tabi olarak son çalışılan il/ilçedeki Sosyal Güvenlik İl/Merkez Müdürlüğümüze müracaat edilmesi gerekir.

Ayrıca, [www.turkiye.gov.tr](https://www.turkiye.gov.tr/) adresi üzerinden başvuru imkanı bulunmaktadır.

##### En düşük yaşlılık aylığı tutarı ne kadardır?

En düşük yaşlılık aylığı tutarı 16.881 TL dir.

##### 4/a kapsamında yaşlılık aylığı almaktayım. Belediyeye ait bir şirkette çalışmaya başlarsam aylığım kesilir mi?

5335 sayılı Kanunun 30 uncu maddesinde sayılan istisnalar hariç, yaşlılık aylığı almakta iken kamuda çalışmaya başlayanların aylığı kesilmektedir.

##### Kurumunuzdan aylık almaktayım. Emeklilere ödenen promosyon için nereye başvurmam gerekiyor?

Kurumumuzdan gelir/aylık alanlara promosyon ödeme işlemleri bankalar/PTT sorumluluğunda olup, aylık/gelir aldığınız banka/PTT şubesine başvurmanız gerekmektedir.

##### Promosyon tutarı ne kadardır?

'Bankalar ve PTT, kendi şubeleri aracılığı ile gelir/aylık alan kişilerden 1 aya isabet eden gelir/aylık tutarı;

*3.500 TL ye (3.500 TL hariç) kadar olanlara 3.000,00 TL,

*3.500 - 7.500 TL (7.500 TL hariç) arasında olanlara 3.500,00 TL,

*7.500 - 10.000 TL (10.000 TL hariç) arasında olanlara 4.500,00 TL,

*10.000 TL ve daha fazla olanlara 5.000,00 TL,

promosyon ödemesi yapacaktır.

##### Promosyon ödemeleri kaç yıllıktır ve başvuruda hangi belgeler istenmektedir?

Promosyon ödemesi 3 yıllıktır.

Bankalar/PTT promosyon ödemesini, kişinin, gelir/aylıklarını 3 (üç) yıl süre ile aralıksız olarak tercih ettiği Bankadan/PTT’den almaya devam etmesi ve düzenlenen Taahhütnameyi imzalaması şartıyla promosyon talebinde bulunanlara yapacak, başka bir şart aranmayacaktır.

##### Bayram İkramiyesi Nedir?

Bayram ikramiyesi, Ramazan ve Kurban Bayramları öncesinde emeklilere ve Kurumumuzdan ilgili mevzuat kapsamında gelir veya aylık alan hak sahiplerine yapılan ödemedir.

##### Bayram İkramiyesi Kimlere Ödenir?

Bayramın içinde bulunduğu ay içerisinde Kurumumuzdan emekli aylığı, yaşlılık aylığı, vazife malullüğü aylığı, malullük aylığı, ölüm aylığı ile sürekli iş göremezlik geliri ve ölüm geliri alanlara ödenir.

Ayrıca Kurumdan aylık alan; şehit yakınları, gaziler, muharip gaziler, güvenlik korucuları, şampiyon sporcular ve terörden zarar gören sivil vatandaşlar ile bu kişilerin hak sahiplerine bayram ikramiyesi ödenir.

##### Bayram İkramiyesi Tutarı Ne Kadardır?

Ramazan ve Kurban Bayramlarından önce ödenecek bayram ikramiyesi tutarı 4.000’er TL’dir.

##### Bayram İkramiyesi için nereye başvuru yapılır?

Bayram ikramiyesi başvuru şartı olmaksızın gelir aylık almakta olduğunuz banka hesabınıza yatırılmaktadır.

##### Birden fazla dosyadan gelir ve/veya aylık alanların Bayram İkramiyesi ödemesinde hangi dosya esas alınır?

Birden fazla dosyadan gelir ve/veya aylık alan emekli ve hak sahiplerine en fazla ödemeye imkân veren dosya üzerinden ödeme yapılır.

#### YAŞLILIK AYLIĞI 4/B(MÜLGA BAĞ-KUR)

##### Yaşlılık sigortasından sağlanan yardımlar nelerdir?

Yaşlılık aylığı bağlanması ve yaşlılık toptan ödemesi yapılmasıdır.

##### Yaşlılık aylığına hak kazanmak için hangi şartları yerine getirmek gerekmektedir?

5510 sayılı Kanunun yürürlük tarihinden önce sigortalı olanların yaşlılık aylığına hak kazanma koşulları 1479 ve 2926 sayılı kanun hükümlerine göre belirlenmektedir. 1479 sayılı Kanuna tabi malullük, yaşlılık ve ölüm sigortalarına prim ödeyenlerin, bu sigorta kollarından aylığa hak kazanıp kazanmadıklarının tespitinde; belli bir yaşa ulaşma, belli bir süre prim ödeme, sigortalılığa esas faaliyetine son verip vermeyeceğini beyan ettikten sonra, Kurumumuzdan yazılı istekte bulunması gerekmektedir. Bununla birlikte 7438 sayılı Kanun ile 5510 sayılı Kanuna eklenen geçici 95inci madde gereğince 8.9.1999 (dahil) tarihinden önce sigortalı olanlardan, 03.03.2023 (dahil) tarihinden sonra talepte bulunanlar için yaşlılık aylığına hak kazanma koşullarından yaş şartı kaldırılmıştır.

Ayrıca, 4/1-(b) sigortalılarının yaşlılık aylığından yararlanabilmesi için yazılı istekte bulunduğu tarih itibariyle kendi sigortalılığı nedeni ile genel sağlık sigortası primi dahil prim ve prime ilişkin borcunun olmaması gerekmektedir.

##### Yaşlılık aylığı ne zaman başlar?

Sigortalıların aylığa hak kazanma şartlarını yerine getirmeleri halinde aylıkları, yazılı istek tarihini takip eden aybaşından itibaren başlamaktadır.

##### Hem SSK hem Bağ-Kur kapsamında hizmetlerim var. Tarafıma Hangi statüden aylık bağlanır?

01 Ekim 2008 ve sonrasında ilk defa sigortalı olanlar çalışma hayatı boyunca en fazla hizmetinin bulunduğu statüden emekli olacaktır. Bu tarihten önce sigortalı olanlar ise son yedi yıllık fiili hizmet süresi içinde fiili hizmet süresi fazla statüden, hizmet sürelerinin eşit olması halinde ise eşit hizmet sürelerinden sonuncusunun tabi olduğu statüden bağlanır.

##### 5510 sayılı Kanunun yürürlüğe girdiği tarihten önce sigortalı oldum ve 4 (b) kapsamında yaşlılık aylığı alıyorum. 4(a),(b),(c) ye tabi olarak çalışmaya başlamam halinde aylığım kesilir mi?

İlk defa 5510 sayılı Kanunun yürürlüğe girdiği tarihten önce sigortalı olan ve tarafına 4(b) kapsamında yaşlılık aylığı bağlanan sigortalı 4(a) kapsamında çalışır ise aylığı kesilmez ve prime esas kazançları üzerinden sosyal güvenlik destek primi kesilir. Yaşlılık aylığı almaktayken 4 (b) kapsamında sigortalı olanların 1/3/2016 tarihinden itibaren tercihlerine göre aylıkları kesilir ve hakkında tüm sigorta kolları uygulanır ya da aylıkları kesilmez ve sigortalı sayılmazlar. 4(c) kapsamında çalışılması durumunda 5335 sayılı Kanun gereği aylığı kesilir ve hakkında tüm sigorta kolları uygulanır.

##### Emekliyim tüm sigorta kollarına tabi olarak çalışmaya başladım. İşten ayrıldığımda emekli aylığım tekrar nasıl bağlanır? Tekrar hesap edilir mi?

Yeni aylık, eski aylığın kesildiği tarihten sonra aylıklara yapılacak artışlar uygulanarak yeni aylık başlangıç tarihi itibarıyla bulunan tutarı ile emeklilik sonrası çalışmaya ait kısmi aylığın toplamından oluşur.

##### Aylık artış oranları nasıl belirlenir?

Kurumumuzca bağlanan aylıklar, her yılın Ocak ve Temmuz tarihlerinden geçerli olmak üzere bir önceki altı aylık döneme ait TÜFE oranı kadar artırılır.

##### Yaşlılık toptan ödemesi ne demektir?

5510 sayılı Kanunun 31 inci maddesine göre yaşlılık toptan ödemesi, 4 (a) ve (b) kapsamında sigortalı olanlardan,

a.Çalıştığı işten ayrılan veya işyerini kapatan,

b.Kanunun 28 inci maddesinin ikinci fıkrasının (a) bendinde belirtilen yaş şartını (kadınlar için 58, erkekler için 60 yaş) doldurduğu halde malullük ve yaşlılık aylığı bağlanmasına hak kazanamayan sigortalılara yapılır.

##### Yaşlılık toptan ödemesi nasıl hesaplanır?

Toptan ödemeye esas hizmet sürelerinin Kanunun yürürlük tarihinden önce (2008/Ekim (hariç)) olması halinde, Kanunun geçici 5 inci maddesi gereğince, 5510 sayılı Kanunun yürürlük tarihi itibarıyla hesaplanarak, Kanunun yürürlüğe girdiği tarih ile toptan ödemenin yapılmasına ilişkin yazılı istek tarihine kadar geçen yıllar için her yılın güncelleme katsayısı ile güncellenerek bulunan tutarı,

Kanunun yürürlüğe girdiği tarihten (2008/Ekim (dahil)) sonraki süreler için primin ait olduğu yıldan itibaren yazılı istek tarihine kadar geçen yıllar için, her yılın gerçekleşen güncelleme katsayısı ile güncellenerek tespit edilen tutarı,

toptan ödeme olarak ödenmektedir.

##### 07.11.1996’da çalışmaya başladım. 2002 yılında yaş tashihi davası açarak yaşımı büyüttüm. Emeklilik yaşımın hesabında yaş tashihi geçerli midir?

Emeklilik için doldurmanız gereken yaş şartı hesaplanırken ilk defa çalışmaya başladığınız tarihte nüfus kütüğüne kayıtlı bulunan doğum tarihiniz esas alınır. Bu tarihten sonra yapılan yaş düzeltmeleri dikkate alınmaz.

##### Yaşlılık aylığı başvurusu nereye yapılır ve istenecek belgeler nelerdir?

Sigortalılara yaşlılık sigortasından aylık bağlanabilmesi için; kendisinin veya varsa vekilinin Gelir/Aylık/Ödenek Talep Belgesi ile dosyasının bulunduğu Sosyal Güvenlik İl/Merkez Müdürlüğüne başvurmaları veya PTT’den alınacak e-devlet şifresi ile [www.turkiye.gov.tr](https://www.turkiye.gov.tr/) internet adresinden Gelir/Aylık/Ödenek Talep Belgesi vermeleri şarttır.

##### 5510 Sayılı Kanuna göre hem malullük hem de yaşlılık aylığına hak kazananlara bu aylıklardan hangisi bağlanır?

Hem malullük hem de yaşlılık aylığına hak kazanan sigortalıya, bu aylıklardan yüksek olanı, aylıklar eşitse yalnız yaşlılık aylığı bağlanır.

##### Bağ-Kur kapsamında yaşlılık aylığı alıyorum ve aylık aldığım bankadan kredi çektim. Bankaya olan kredi borcum bitmeden aylığımı başka bir bankaya aktarabilir miyim?

Kredi bitmeden kredi blokesi kaldırılmaz, kredi blokesi gelir/aylık alınan banka tarafından kaldırılmaktadır.

##### 01.10.2008 tarihinden sonra BAĞ-KUR sigortalılarının prim borçlarının olması yaşlılık aylığı bağlanmasını etkiler mi?

Sigortalılara yaşlılık aylığı bağlanabilmesi için, yazılı talepte bulunduğu tarih itibarıyla genel sağlık sigortası primi dahil kendi sigortalılığı nedeniyle prim ve prime ilişkin her türlü borcunun olmaması zorunludur.

##### 4/b kapsamında yaşlılık aylığı almaktayım. Belediyeye ait bir şirkette çalışmaya başlarsam aylığım kesilir mi?

5335 sayılı Kanunun 30 uncu maddesinde sayılan istisnalar hariç, yaşlılık aylığı almakta iken kamuda çalışmaya başlayanların aylığı kesilmektedir.

##### 5510 Sayılı Kanuna göre yaşlılık aylığı ile birlikte ölen eşinden dolayı da ölüm aylığına hak kazananlara bu aylıklardan hangisi bağlanır?

Malullük, vazife malullüğü veya yaşlılık aylığı ile birlikte, ölen eşinden dolayı da aylığa hak kazanan sigortalıya her iki aylığı bağlanır.

##### En düşük yaşlılık aylığı tutarı ne kadardır?

En düşük yaşlılık aylığı tutarı 16.881 TL dir.

##### Kurumunuzdan aylık almaktayım. Emeklilere ödenen promosyon için nereye başvurmam gerekiyor?

Kurumumuzdan gelir/aylık alanlara promosyon ödeme işlemleri bankalar/PTT sorumluluğunda olup, aylık/gelir aldığınız banka/PTT şubesine başvurmanız gerekmektedir.

##### Promosyon tutarı ne kadardır?

Bankalar ve PTT, kendi şubeleri aracılığı ile gelir/aylık alan kişilerden 1 aya isabet eden gelir/aylık tutarı;

*3.500 TL ye (3.500 TL hariç) kadar olanlara 3.000,00 TL,

*3.500 - 7.500 TL (7.500 TL hariç) arasında olanlara 3.500,00 TL,

*7.500 - 10.000 TL (10.000 TL hariç) arasında olanlara 4.500,00 TL,

*10.000 TL ve daha fazla olanlara 5.000,00 TL,

promosyon ödemesi yapacaktır.

##### Promosyon ödemeleri kaç yıllıktır ve başvuruda hangi belgeler istenmektedir?

Promosyon ödemesi 3 yıllıktır.

Bankalar/PTT promosyon ödemesini, kişinin, gelir/aylıklarını 3 (üç) yıl süre ile aralıksız olarak tercih ettiği Bankadan/PTT’den almaya devam etmesi ve düzenlenen Taahhütnameyi imzalaması şartıyla promosyon talebinde bulunanlara yapacak, başka bir şart aranmayacaktır.

##### Bayram İkramiyesi Nedir?

Bayram ikramiyesi, Ramazan ve Kurban Bayramları öncesinde emeklilere ve Kurumumuzdan ilgili mevzuat kapsamında gelir veya aylık alan hak sahiplerine yapılan ödemedir.

##### Bayram İkramiyesi Kimlere Ödenir?

Bayramın içinde bulunduğu ay içerisinde Kurumumuzdan emekli aylığı, yaşlılık aylığı, vazife malullüğü aylığı, malullük aylığı, ölüm aylığı ile sürekli iş göremezlik geliri ve ölüm geliri alanlara ödenir.

Ayrıca Kurumdan aylık alan; şehit yakınları, gaziler, muharip gaziler, güvenlik korucuları, şampiyon sporcular ve terörden zarar gören sivil vatandaşlar ile bu kişilerin hak sahiplerine bayram ikramiyesi ödenir.

##### Bayram İkramiyesi Tutarı Ne Kadardır?

Ramazan ve Kurban Bayramlarından önce ödenecek bayram ikramiyesi tutarı 4.000’er TL’dir.

##### Bayram İkramiyesi için nereye başvuru yapılır?

Bayram ikramiyesi başvuru şartı olmaksızın gelir aylık almakta olduğunuz banka hesabınıza yatırılmaktadır.

##### Birden fazla dosyadan gelir ve/veya aylık alanların Bayram İkramiyesi ödemesinde hangi dosya esas alınır?

Birden fazla dosyadan gelir ve/veya aylık alan emekli ve hak sahiplerine en fazla ödemeye imkân veren dosya üzerinden ödeme yapılır.

#### YAŞLILIK AYLIĞI 4/C VE İŞTİRAKÇİLİK (EMEKLİ SANDIĞI)

##### Eşim, 6 yıl 3 ay hizmeti varken vefat eden bir devlet memuruydu. Çocuğuma aylık bağlanmış, tarafıma toptan ödeme yapılmıştı. Yeni Yasaya (5510 sayılı Kanuna) göre tarafıma aylık bağlanır mı?

Aylık bağlama ve ihya talebinde bulunmanız ve Kurumumuzca istenecek parayı yatırmanız halinde paranın yatırıldığı tarihi takip eden aybaşından itibaren tarafınıza aylık bağlanabilecektir.

##### (5-10) yıllık hizmeti varken vefat eden devlet memuru eşimden bağlanacak aylıkta, geçmişe dönük toplu para ödemesi söz konusu mudur?

Geçmişe dönük bir ödeme söz konusu değildir. Dul aylığı, tarafına yapılan toplu ödemeyi ihya edip parayı ödediği tarihi takip eden aybaşından itibaren bağlanacaktır.

##### 16 yaşında bir kız çocuğum. Annem/babam (hizmet süresi 5-10 yıl arası) Devlet Memuru iken vefat etti. Bana aylık bağlanır mı? Gerekli olan belgeler nelerdir?

Anne/babanızın 5-10 yıllık hizmet süresi; 5510 sayılı Sosyal Sigortalar ve Genel Sağlık Sigortası Kanununa göre aylık bağlanması için yeterlidir. Maaşınız, müracaat tarihini takip eden aybaşından itibaren bağlanacaktır. Aylık bağlanmasına dair talep dilekçesi ile birlikte,
Kamu Görevlileri Emeklilik Daire Başkanlığı
Mithat paşa Cad. No:7 06420 Sıhhiye/ANKARA
adresine müracaat edebileceğiniz gibi e-devlet üzerinden de başvuru yapabilirsiniz.

##### Eşim (5-10) yıllık Devlet Memuru iken vefat etti. Çocuklarıma aylık bağlandı, ancak bana bağlanmamıştı. Bu Kanundan (5510 sayılı Kanun) sonra tarafıma aylık bağlanır mı?

Eşinizin (5-10) yıllık hizmet süresi; 5510 sayılı Kanuna göre aylık bağlanması için yeterli olduğundan, tarafına yapılmış olan toptan ödemeyi ihya edip ihya tutarını ödemesi halinde ödeme tarihini takip eden aybaşından itibaren Kamu Görevlileri Emeklilik Daire Başkanlığına, dilekçe ile başvurabilir ya da e-devlet üzerinden de başvuru yapabilirsiniz.

Kamu Görevlileri Emeklilik Daire Başkanlığının adresi:
Mithat Paşa Cad.No:7
06437 Sıhhiye/ANKARA

##### Eşim, 6 yıllık Devlet Memuru iken vefat etti. 4/b’ye (BAĞ-KUR) tabi çalışıyorum. Emekli Sandığından dul aylığı alabilir miyim?

Kanuna göre 4/b’ye (BAĞ-KUR) tabi çalışmanız, Emekli Sandığından dul aylığı almanıza engel değildir.

##### Eşim, Devlet Memuru iken vefat etti. Hizmet süresi 5-10 yıl arası. Bu durumda bana aylık bağlanır mı? Gerekli olan belgeler nelerdir?

Eşinizin (5-10) yıllık hizmet süresi; 5510 sayılı Kanuna göre aylık bağlanması için yeterlidir.

-Talep dilekçesi İle birlikte,

Kamu Görevlileri Emeklilik Daire Başkanlığı

Mithat Paşa Cad.No:7 06420 Sıhhiye/ANKARA

Adresine müracaat edebileceğiniz gibi e-devlet üzerinden de başvuru yapabilirsiniz.

##### Askerlik borçlanmalarında ödeme süresi ne kadardır?

5510 sayılı Kanunun 41. Maddesi gereği yapılan tüm borçlanmalarda olduğu gibi askerlik borçlanmasında da sigortalıların, taraflarına borcun tebliğinden itibaren 1 aylık ödeme süresi bulunmaktadır.

5434 sayılı Kanuna tabi kamu görevlisi sigortalıların ise askerlik borçlanmalarını Kurumlarınca aylıklarından %16 oranında kesinti yapılmak suretiyle taksitle veya taraflarınca tek seferde ödeme imkanı bulunmaktadır.

##### Eşim 6 yıllık Devlet Memuru iken vefat etti. 4/a’ya (SSK) tabi çalışıyorum.1.10.2008 tarihinden sonra Emekli Sandığından dul aylığı alabilir miyim?

Bu Kanuna göre; eşlerin çalışması, dul aylığı bağlanmasına engel bir durum olmadığından tarafına yapılmış olan toptan ödemeyi ihya edip ihya tutarını ödemesi halinde ödeme tarihini takip eden aybaşından itibaren dilekçe ile Kamu Görevlileri Emeklilik İşlemleri Daire Başkanlığı Mithat paşa Cad. No:7 06420 Sıhhiye/ANKARA adresine müracaat edilebileceği gibi e-devlet üzerinden de başvuru yapabilir.

##### Emekli Polis Memuruyum. 4/a’lı (SSK) bir işe girersem ek ödemem kesilir mi?

Göreve girdiğiniz tarihi takip eden aybaşından itibaren, ek ödemeniz kesilir.

##### Kısmi askerlik borçlanması yapabilir miyim?

Evet

##### Eşim, 1 yıl 2 ay hizmeti varken vefat eden bir devlet memuruydu. Başka hizmeti yok. Askerlikte geçen 20 ay süresini borçlanarak yeni Yasaya (5510 sayılı Kanun) göre tarafıma aylık bağlanması mümkün mü?

Aylık bağlanabilmesi için; hizmet ve borçlanılacak süre toplamının en az 5 yıl olması gerekmektedir. Borçlanacağınız süre ile de eşinizin hizmeti 5 yılı doldurmayacağından tarafınıza aylık bağlanması mümkün değildir.

##### Devlet Memuruyum. 4/c (Emekli Sandığı) hizmeti ile iç içe geçen 4/a (SSK) hizmetinden hangisi geçerlidir?

4/c’ye (Emekli Sandığı) tabi hizmet süreleriniz geçerli olup, 4/a (SSK) hizmetlerinizin iptal edilmesi gerekmektedir.

##### Devlet memuru olarak çalışmaktayım. Emekli ikramiyemin hesaplanmasında bir düşüş veya ikramiye tutarımın ödenmemesi gibi bir durum söz konusu mudur?

Emekli ikramiyeleri 5434 sayılı T.C. Emekli Sandığı Kanunundaki usul ve esaslara göre ödenmeye devam edilmektedir. Tamamen kaldırılması söz konusu değildir.

##### 01.10.2008 tarihinden önce (SSK) hizmeti olan sigortalı, 01.10.2008 tarihinden sonra devlet memuru olarak işe başlarsa, statüsü (4/a,4/b.4/c) ne olur?

2008 yılı Ekim ayı başından sonra ilk defa devlet memuru olarak göreve başlayanlar 4/c sigortalısı sayılacak ve haklarında 5510 sayılı Kanun hükümleri uygulanacaktır.

##### Babam 6 yıllık Devlet Memuru iken vefat etti ve tarafıma kız yetim aylığı bağlandı. 657 sayılı Kanunun 4/b sözleşmeli öğretmen olmam halinde yetim aylığım kesilir mi?

5510 sayılı Kanun hükümlerine göre çalışmaya başladığınız tarihi takip eden aybaşından itibaren aylığınız kesilir.

##### 5510 sayılı Yasa hükümlerine göre polisler hangi eğitim sürelerini borçlanabilirler?

5510 sayılı Kanunun yürürlüğe girdiği tarihte Polis Akademisi ile fakülte ve yüksek okullarda Emniyet Genel Müdürlüğü hesabına okunan veya kendi hesabına okumakta iken Emniyet Genel Müdürlüğü hesabına okumaya devam edilen öğrencilik sürelerinin,

5510 sayılı Kanunun yürürlüğe girdiği tarihte Emniyet Hizmetleri sınıfında 4/1(c) bendi kapsamında sigortalı olarak çalışmakta olanların Polis Akademisi ile fakülte ve yüksek okullarda Emniyet Genel Müdürlüğü hesabına okunan veya kendi hesabına okumakta iken Emniyet Genel Müdürlüğü hesabına okumaya devam edilen öğrencilik sürelerinin,

Fakülte ve yüksekokullarda kendi hesabına okuduktan sonra, komiser yardımcısı veya polis memuru olarak atananların başarılı öğrenim sürelerinin (sivil öğrencilik süreleri),

borçlandırılması mümkündür.

##### Askerlik borçlanması yapmam halinde, sigortalılık başlangıç tarihinde herhangi bir değişiklik olur mu?

5510 sayılı Kanuna göre askerlikte geçen hizmet süreleriniz, sigortalılığınızın başlangıç tarihinden önce ise; sigortalılık başlangıç tarihi, borçlandırılan süre kadar geriye götürülmektedir. Ancak 5510 sayılı Kanunun geçici 4 üncü maddesi gereğince haklarında 5434 sayılı Kanunun borçlanma hükümleri uygulanmaya devam etmekte olan 4/1-c sigortalıları için ise kanun koyucu kasıtlı olarak borçlanmanın geriye yürüyeceğine dair 5434 sayılı Kanunda herhangi bir düzenleme getirmediğinden sigortalılık başlangıç tarihi değişmemektedir.

Bu kuralın 5434 sayılı Kanuna tabi olan 4/1-c sigortalılar için,

1416 sayılı Kanun kapsamında yurtdışında geçen eğitim sürelerinin

3201 sayılı Kanuna tabi yapılan yurtdışında geçen sürelerinin

borçlanılması olmak üzere kanunla açıkça düzenlenmiş olan iki istisnası bulunmaktadır.

##### Devlet Memuru olarak çalışıyorum. Yedek subay okulunda geçen öğrencilik sürelerimi borçlanabilmem için gerekli belgeler nelerdir?

Borçlanma talep dilekçesi elden, posta yolu ile veya e-devlet üzerinden başvurabilirsiniz.

##### Eşim 3,5 yıllık Devlet Memuru iken vefat etti. Askerlik süresini borçlanarak 5 yıla tamamlarsam, bana aylık bağlanır mı? Gerekli olan belgeler nelerdir?

Bu süreyi borçlanarak 5 yılı tamamlamanız halinde size aylık bağlanacaktır.

-Talep dilekçesi ile birlikte,

Kamu Görevlileri Emeklilik Daire Başkanlığı

Mithat Paşa Cad. No:7 06420 Sıhhiye/ANKARA

adresine müracaat edebileceğiniz gibi e-devlet üzerinden de başvuru yapabilirsiniz.

##### Babam 3,5 yıllık Devlet Memuru iken vefat etti. Askerlik süresini borçlanarak 5 yıla tamamlamam halinde tarafıma aylık bağlanır mı?

Bu süreyi borçlanarak 5 yılı tamamlamanız halinde ve 5510 sayılı Kanunun 34 üncü maddesinde belirtilen şartlara sahip olmanız halinde aylık bağlanabilecektir.

Talep dilekçesi ile birlikte,

Kamu Görevlileri Emeklilik Daire Başkanlığı

Mithat Paşa Cad. No:7 06420 Sıhhiye/ANKARA

adresine müracaat edebileceğiniz gibi e-devlet üzerinden de başvuru yapabilirsiniz.

##### Devlet memuru iken vefat eden kişinin evli kız çocukları, emekli ikramiyesinden faydalanabilir mi?

Aylığa müstahak olan kişilere ve Emekli Sandığı mensubu olmakla beraber, bekar kız çocuklarına ödenmektedir. Evli kız çocuklarına ikramiye ödemesi yapılmamaktadır.

##### Eşim Devlet Memuru iken vefat etti. Ben yabancı uyrukluyum, tarafıma aylık bağlanır mı?

Sosyal Güvenlik Anlaşması olan bir ülkenin vatandaşı iseniz; TC Vatandaşı gibi işlem görürsünüz.

Sosyal Güvenlik Anlaşması olmayan bir ülkenin vatandaşı iseniz; Dışişleri Bakanlığı aracılığı ile ilgili konsoloslukla yapılan yazışma neticesinde, o ülkenin TC Vatandaşlarına verdiği haklar nispetinde aylığınız bağlanır.

##### Eşim Devlet Memuru iken vefat etti. Ölüm yardımı için nereye başvurmam gerekir?

Kurumları tarafından ödenir. Bunun için eşinizin son çalıştığı Kuruma başvurmanız gerekmektedir.

##### Eşim, 6 yıllık Devlet Memuru iken vefat etti. 4/b’ye (BAĞ-KUR) tabi çalışıyorum. Emekli Sandığından dul aylığı alabilir miyim?

4/b’ye (BAĞ-KUR) tabi çalışmanız, Emekli Sandığından dul aylığı almanıza engel değildir.

##### Eşimden 4/a’dan (SSK) dul aylığı alıyorum. Babamdan Emekli Sandığı yetim aylığı alabilir miyim?

4/a’dan (SSK) dul aylığı alan kadınlar, Emekli Sandığından babasından dolayı yetim aylığı alabilirler.

##### 4/a (SSK) emeklisi bir bayanım. Babam Emekli Sandığı emeklisi iken vefat etti, babamın emekli aylığından yararlanabilir miyim?

Babanızdan dolayı yetim aylığı alabilirsiniz ancak bekar veya dul olmanız gerekmektedir.

##### 4/a ya (SSK) tabi olarak çalışıyorum. Emekli Sandığından yetim aylığı alabilir miyim?

Vefat etmiş olan kişinin hizmetinin 10 yıldan fazla olması halinde 4/a’ya (ssk) tabi çalışan kız yetimlere, emekli sandığı kanununa göre aylık bağlanabilir. Erkek yetimlere ise malul ve muhtaç olmaları halinde aylık bağlanır. Vefat etmiş olan kişinin hizmetinin 5 ila 10 yıl arasında olması halinde 4/a’lı (ssk) çalışan kız ve erkek yetimlere aylık bağlanamaz.

##### Eşimden 4/b’den (BAĞ-KUR) dul aylığı alıyorum. Babamdan Emekli Sandığı yetim aylığı alabilir miyim?

4/b’den (Bağ-kur) dul aylığı alan kadınlar, Emekli Sandığından babasından dolayı yetim aylığı alabilirler.

##### 5434 sayılı Emekli Sandığı Kanununa göre dul-yetim aylığı kimlere, hangi oranda bağlanır?

'Eş karı ve koca) ve çocuklar ile ana ve baba olarak belirlenmiştir.

Dul ve yetimlere ait aylık bağlama oranları şu şekildedir;

*Eş : %75

*5434 sayılı Kanun kapsamında Çalışan ya da emekli aylığı alan eş : %50

*Eş, 1 yetim : %60 %30

*Eş, 2 yetim : %50 %25, %25

*Tek yetim : %50

*2 yetim : %40, %40

##### Emekli Sandığı emeklisi bir bayanım. Ölen annem/babam da Emekli Sandığı emeklisi. Her iki aylığı birlikte alabilir miyim?

Her iki aylığı birlikte alamazsınız. Ancak yüksek olanı tercih edebilirsiniz.

##### Emekli Sandığından yetim aylığı alan annem, vefat etti. Ne yapmalıyım?

Vefat eden annenizin ölüm tarihini nüfusa işleterek, bir dilekçe ile bu durumu kurumumuza bildirmeniz gerekmektedir.

##### Emekli Sandığından erkek yetim aylığı almaktayım. Öğrenciliğim devam ederken sigortalı olarak işe girmem halinde, aylığım kesilir mi?

Yetim aylığı ister 5434 sayılı Kanuna ister 5510 sayılı Kanuna göre bağlanmış olsun, 25 yaşına kadar öğrenciliği devam eden erkek yetimlerin sigortalı olarak işe girmesi halinde aylıkları kesilmez.

##### Emekli Sandığından erkek yetim aylığı almaktayım. Öğrenciliğim devam ederken sigortalı olarak işe girmem halinde, aylığım kesilir mi?

Yetim aylığı ister 5434 sayılı Kanuna ister 5510 sayılı Kanuna göre bağlanmış olsun, 25 yaşına kadar öğrenciliği devam eden erkek yetimlerin sigortalı olarak işe girmesi halinde aylıkları kesilmez.

##### Emekli Sandığından dul aylığı alıyorum. İsteğe bağlı sigortalı olmam halinde dul aylığım kesilir mi?

İsteğe bağlı sigortalı olmanız halinde dul aylığınız kesilmeyecektir.

##### Emekli Sandığı Emeklisi iken vefat eden babamdan erkek yetim aylığı alan üniversite öğrencisiyim. İsteğe bağlı sigortalı olmam halinde yetim aylığım kesilir mi?

Erkek yetimlere 18 yaşına kadar, öğrenci olmaları halinde orta öğretimde 20, yükseköğretimde 25 yaşına kadar aylık bağlanmaktadır.

Bu şartları taşımayanlara aylık bağlanabilmesi için malullük ve muhtaçlık şartları aranmaktadır.

Yetim aylığınız isteğe bağlı sigortalı olmanız halinde kesilmeyecektir.

##### Emekli Sandığından kız yetim aylığı alıyorum. İsteğe bağlı sigortalı olmam halinde genel sağlık sigortası primi ödemem gerekir mi?

Kanun uyarınca; isteğe bağlı sigortalı olanların malullük, yaşlılık ve ölüm sigorta primi ile genel sağlık sigortası primi ödemeleri zorunludur.

##### Emekli Sandığından erkek yetim aylığı alıyorum. İsteğe bağlı sigortalı olmam halinde genel sağlık sigortası primi ödemem gerekir mi?

Kanun uyarınca; isteğe bağlı sigortalı olanların malullük, yaşlılık ve ölüm sigorta primi ile genel sağlık sigortası primi ödemeleri zorunludur.

##### Emekli Sandığından dul aylığı alıyorum. İsteğe bağlı sigortalı olmam halinde genel sağlık sigortası primi ödemem gerekir mi?

01.10.2008 tarihinden sonra; isteğe bağlı sigortalı olanların malullük, yaşlılık ve ölüm sigorta primi ile genel sağlık sigortası primi ödemeleri zorunlu dur.

##### Emekli Sandığı Emeklisi iken vefat eden annemden kız yetim aylığı alan lise öğrencisiyim. İsteğe bağlı sigortalı olmam halinde yetim aylığım kesilir mi?

İsteğe bağlı sigortalı olmanız halinde yetim aylığınız kesilmeyecektir.

##### Emekli Sandığı emeklisi iken vefat eden kişilerin varislerine ödeme yapılabilmesi için gerekli olan belgeler nelerdir?

İlgililerin kanuni varislerine ödeme yapılabilmesi için gerekli olan belgeler şunlardır;

*Veraset ilamında adı geçen varislerin talep dilekçeleri (bu talep e-Devlet üzerinden de “Muristen Doğan Hakkın Ödenmesi Talebi” bölümü tıklanarak gerçekleştirilebilmektedir),

*Veraset ilamı (Aslı veya tasdikli örneği), veya noterden alınmış mirasçılık belgesi,

*Veraset ve intikal vergisinden muaf veya vergisinin ödendiğine dair ilgili vergi dairesinden alınacak, resmi mühürle tasdik edilmiş belge.

##### Emekli Sandığından aylık alıyorum. İkamet adresim değişti, nereye bildirmem gerekir?

Adres değişikliğinizi belirtir dilekçenizi, Kamu Görevlileri Ödemeler Daire Başkanlığı

Mithatpaşa Cad.No:7 06410 Sıhhiye/ANKARA adresine göndermeniz gerekmektedir.

Ayrıca, bu işleminizi e-Devlet üzerinden de “4C Banka ve Adres Değişikliği” bölümünü tıklayarak da gerçekleştirebilirsiniz.

##### Eşimden, Emekli Sandığından dul maaşı alıyorum. Annem/babam Emekli Sandığı Emeklisi iken öldü, aylık tercih etme hakkım var mı?

Dilekçe ile aylık tercihi müracaatında bulunulması halinde tercih ettiği aylık bağlanabilecektir.

##### Eşim Emekli Sandığı Emeklisi iken vefat etti. Eşimin ölümünden sonra doğum yaptım, çocuğuma maaş bağlanır mı?

Emeklinin ölümünden önce hamile kaldığınız çocuğunuza, doğum tarihini takip eden aybaşından itibaren maaş bağlanır.

##### Emekli Sandığı Emeklisi eşimden boşandım. Müşterek çocuklarımıza ve bana, dul-yetim aylığı bağlanır mı?

Yetimlere aylık bağlama şartlarını taşımaları halinde aylık bağlanır. Eşe aylık bağlanması evli iken ölüm halinde olabilir. Boşanan eşe müşterek çocukları olsa dahi maaş bağlanmaz.

##### Babam Emekli Sandığı Emeklisi iken öldü, ben Reddi Miras Davası açtım. Bu durumda Emekli Sandığından yetim aylığı alabilir miyim?

Reddi Miras Davası açmanız, aylık almanıza engel bir durum değildir. Ancak mirastan iskat(men) edilme durumunda aylık alamazsınız.

##### 18 yaşımı bu yıl doldurdum. Haziran ayında liseden mezun oldum, aynı dönemde üniversiteyi kazandım. Ara dönemdeki aylıklarım ödenir mi?

Orta öğrenimi bitirmiş ve 20 yaşını doldurmadan önce ilk ders yılında yükseköğrenime başlamış iseniz aylıklarınız kesintisiz ödenir.

##### Emekli Sandığından Kasım 2008 tarihinde kızım ve bana 01.10.2008 tarihinden sonra aylık bağlandı. Aralık 2008de kızım evlendi ve 24 ay üzerinden evlenme ikramiyesi aldı. Benim aylık oranım ne zaman artar?

Kızınıza evlenme ikramiyesi ödendiğinden, sizin aylıklarınız 24 aylık sürenin bitiminde artırılacaktır.

##### Eşim, Geçici Köy Korucusu iken çatışmada öldü. Bana ve çocuklarıma Emekli Sandığından aylık bağlanır mı?

Çatışma sırasında vefat eden Geçici Köy Korucularının dul ve yetimlerine aylık bağlanır. Kendi statüsünde aylık bağlamaya yeterli hizmeti yoksa Kamu Görevlileri Emeklilik Daire Başkanlığına yazılı müracaatınız gerekmektedir.

##### Emekli Sandığından; annem, kardeşim ve ben şehit aylığı alıyoruz. Tütün İkramiye tutarları, aylık oranlarımıza göre mi ödenir?

Tütün İkramiye tutarları; aylıkta bulunan kişilere eşit oranda ödenmektedir.

##### Emekli Sandığı aylığımı aldığım banka şubesini değiştirmem gerekiyor, ne yapmalıyım?

Banka değişikliği için dilekçe ile Kamu Görevlileri Ödemeler Daire Başkanlığına veya SGK İl/Merkez Müdürlüklerine başvurabileceğiniz gibi, bu işleminizi e-Devlet üzerinden de “4C Banka Değişikliği” bölümünü tıklayarak gerçekleştirebilirsiniz.

##### Emekli maaşım evde almak istiyorum. Kurumunuz tarafından konutta ödeme yapılıyor mu?

Bağlı bulunduğunuz SGK İl/Merkez Müdürlüklerine bir dilekçe ile başvurmanız halinde aylıklarınız konutunuzda ödenebilecektir.

##### Emekli Sandığından aylık alan bir emekliyim ve 2 yıllık yüksekokulu bitirdim. İntibakım yeniden yapılarak aylık derecem ve kademem yükseltilebilir mi?

Aktif olarak görevde olanların intibakı yapıldığından, yeni öğrenim durumunuza göre intibakınızın yapılması ve emekli aylıklarınızın yükseltilmesi mümkün değildir.

##### Eşim, hakkı olan 3 aylık maaşını alamadan vefat etti. Ne yapmam gerekir?

Kamu Görevlileri Ödemeler Daire Başkanlığımıza dilekçe ile müracaat etmeniz halinde, bankadan iade edilen miktar, vefat tarihi itibarı ile incelenerek varislere ödenecektir.

##### Emekli Sandığı/4-c aylığımı hangi banka şubelerinden alabilirim?

AKBANK T.A.Ş.

ANADOLUBANK A.Ş.

AKTİF YATIRIM BANKASI A.Ş.

ALBARAKA TÜRK K.B. A.Ş.

ALTERNATİFBANK A.Ş.

DENİZBANK A.Ş.

TÜRKİYE EMLAK KATILIM BANKASI

BURGAN BANK AŞ.

FİBABANKA

FİNANSBANK A.Ş.

GARANTİ BANKASI A.Ş

T.HALK BANKASI A.Ş.

HSBC BANK A.Ş.

İŞ BANKASI T.A.O.

KUVEYT TÜRK KATILIM BANKASI AŞ

ODEABANK A.Ş.

ING BANK A.Ş

PTT

ŞEKERBANK T.A.Ş

ICBC TURKEY BANK A.Ş.

TÜRK EKONOMİ BANKASI A.Ş.

T FİNANS KATILIM BANKASI A.Ş.

TURKISH BANK A.Ş.

VAKIFLAR BANKASI T.A.O

VAKIF KATILIM

YAPI KREDİ BANKASI A.Ş.

T.C. ZİRAAT BANKASI A.Ş.

ZİRAAT KATILIM A.Ş.

##### 01-10-2008 tarihinden önce Emekli Sandığı Kanununa göre malullük aylığı alıyorum. 4/a’ya (SSK) tabi işe girmem halinde aylıklarım kesilir mi?

4/a’ya (SSK) tabi işe girmeniz halinde aylığınız kesilmez. Ancak devlet memuru olmanız halinde aylıklarınız kesilir.

##### Kamu Sektöründeki 4/a’lı (SSK) hizmetlerime Emekli Sandığı tarafından ikramiye ödenir mi?

Kamu da 4/a’lı (SSK) olarak çalışılan sürelere emeklilik ikramiyesi ödenebilmesi için kamudaki sigortalı görevinden ayrıldığı tarih itibariyle kıdem tazminatını almamış ve kıdem tazminatı ödemesine müstehak olması şartıyla ikramiye ödenir.

##### 4/a’lıyım (SSK), daha önce Emekli Sandığı hizmetlerim var. Bu hizmetlerime ikramiye alabilir miyim?

26.01.2012 tarihinden itibaren yürürlüğe giren 6270 sayılı kanuna göre emekli ikramiyesi ödenebilmesi için,

8.9.1999 tarihinden sonra istifaen görevinden ayrılmış olması,

İstifaen görevinden ayrıldığı tarih itibariyle 15 yıl sigortalılık süresi olması,

En az 3600 gün prim ödenmiş olması şartı aranmaktadır.

Ayrıca, 26/01/2012 tarihinden itibaren yürürlüğe giren 6270 sayılı Kanun kapsamında yapılan değişiklik sonrasında memuriyet sürelerine ikramiye ödenebilmesi için 5434 sayılı Kanunun 89 ve geçici 223 üncü maddelerinde belirtilen şartların taşınması gerekmektedir.

##### Devlet Memuru iken emeklilik başvurusunda bulundum. Evraklarım Kurumunuz kayıtlarına geçtikten sonra emekli olmaktan vazgeçebilir miyim? Bunun için belli bir süre var mıdır?

İlgililerin emeklilik evrakının Kurumuz kayıtlarına geçtiği andan itibaren emekliliğin iptali mümkün değildir.

##### Ordu vazife malulüyüm. 4/a (SSK) sigortalısı olarak çalışmam halinde, malul aylığım kesilir mi?

5434 sayılı Kanuna göre Ordu vazife malullüğü aylığı almakta iken 4/a kapsamında çalışmaya başlayanların aylıkları kesilmemektedir. Ancak 5510 sayılı Kanuna göre Ordu vazife malullüğü aylığı alanların 4/a kapsamında çalışmaya başlamaları halinde aylıkları kesilmektedir.

##### Emekli Sandığından emekli aylığı alıyorum. Bu aylığımdan genel sağlık sigortası primi kesilir mi?

Emekli aylığınızdan genel sağlık sigortası primi kesilmeyecektir.

##### 01-10-2008 tarihinden önce Emekli Sandığı Kanununa göre eşimden 10 yıldan beri dul aylığı alıyorum. 2010 yılında evlenmem halinde evlenme ikramiyesi alabilir miyim?

Evlenmeniz halinde almakta olduğunuz dul aylığınızın 12 katı tutarında evlenme ikramiyesi tarafınıza ödenecektir.

##### Devlet Memuru olarak çalışmaktayım. Emekli Sandığı emeklisi iken ölen eşimin aylığından yararlanabilir miyim?

Emekli Sandığı emeklisi iken vefat eden eşinizden size % 50 oranında aylık bağlanır.

##### Polis Memuru iken ölen eşimden dul aylığı alıyorum. Tarafıma ek ödeme ödenir mi? Ödenirse hangi oranda ödenir?

Aylık bağlanan dul eşine, Sosyal Güvenlik Kurumlarına tabi çalışmamak kaydı ile ve aylık bağlanan hisse oranına göre ek ödeme yapılmaktadır.

##### Devlet memuru olarak 25 hizmet yılımı doldurdum. Emeklilik için gerekli olan yaşı beklemeden, emekli ikramiyemi alabilir miyim?

Devlet memurlarına, emekli aylığı bağlanmadığı veya toptan ödeme yapılmadığı sürece ikramiye ödemesi yapılmamaktadır.

##### Emekli Sandığına/4-c’ye tabi hizmetlerimin en fazla kaç yılına ikramiye alabilirim?

Emekli Sandığına tabi hizmetlerinizin tam yıllarının tamamına karşılık emekli ikramiyesi alabilirsiniz.

##### Emekli Sandığı çalışanıyım. 4/a (SSK) ve 4/b’ye (BAĞ-KUR) tabi hizmetlerimi, Emekli Sandığı hizmetlerimle birleştirdim. Bu hizmetlerime emekli ikramiyesi ödenir mi?

Emekli Sandığına tabi hizmetleri ile birlikte kıdem tazminatı ödenmemiş ve kıdem tazminatı ödenilmesine müstehak olmak şartıyla kamuda sigortalı geçen hizmetlere ikramiye ödenir. Özel sektörde 4/a’lı (sigortalı) geçen ve 4/b’li (bağ-kur) geçen sürelerine emeklilik ikramiyesi ödenmez.

##### Eşimden 4/b’den (BAĞ-KUR) dul aylığı alıyorum. Babamdan Emekli Sandığından yetim aylığı alabilir miyim?

4/b’den (BAĞ-KUR) dul aylığı almanız, Kız çocuk olarak Emekli Sandığından yetim aylığı almanıza engel değildir.

##### Emekli Sandığı Kanunu uyarınca, isteğe bağlı iştirakçilikte geçen sürelere ikramiye ödenecek mi?

İsteğe bağlı iştirakçi olarak geçen sürelere ikramiye ödenmeyecektir.

##### Devlet Memuru bir bayanım. Doğum borçlanması yaptığım sürelere emekli ikramiyesi alabilir miyim?

Doğum borçlanması yaptığınız hizmet sürelerinize emekli ikramiyesi ödenmektedir.

##### 4/a’ya (SSK) tabi olarak çalışıyorum. Emekli Sandığından yetim aylığı alabilir miyim?

Vefat etmiş olan kişinin hizmetinin 10 yıldan fazla olması halinde 4/a’ya (ssk) tabi çalışan kız yetimlere, emekli sandığı kanununa göre aylık bağlanabilir. Erkek yetimlere ise malul ve muhtaç olmaları halinde aylık bağlanır. Vefat etmiş olan kişinin hizmetinin 5 ila 10 yıl arasında olması halinde 4/a’lı (ssk) çalışan kız ve erkek yetimlere aylık bağlanamaz. Ancak öğrenimleri nedeniyle 25 yaşını dolduruncaya kadar 4/a kapsamında çalışan kız ve erkek yetimlere aylık bağlanabilmektedir.

##### Devlet Memuru olarak çalışıyorum. Borçlandığım askerlik sürelerime emekli ikramiyesi alabilir miyim?

Borçlanılan askerlik sürelerine emekli ikramiyesi ödenmektedir.

##### Emekli Sandığı ikramiyem eksik hesaplanmış; nereye ve nasıl müracaat etmem gerekir?

Kamu Görevlileri Emeklilik Daire Başkanlığı

Mithat Paşa Cad. No:7 06420 Sıhhiye/ANKARA adresine yazılı müracaatınız halinde durumunuz incelenecektir.

##### Devlet Memuru olarak çalışmaktayım. 3201 sayılı Yasaya göre borçlandığım yurt dışı hizmetlerime karşılık emekli ikramiyesi alabilir miyim?

3201 sayılı Kanuna göre yapılan yurt dışı borçlanmalarına emeklilik ikramiyesi ödenmemektedir.

##### Kamuda, sözleşmeli öğretmen olarak çalışırken kadrolu öğretmen olarak atandım. Sözleşmeli çalıştığım sürelere emekli ikramiyesi alabilir miyim?

Sözleşmeli olarak çalıştığınız süreler emekli ikramiyesi hesabında değerlendirilir.

##### Polis Memuru olarak çalışmaktayım. Fiili hizmet süresi zamları, emekli ikramiyesi hesabında dikkate alınır mı?

Polis Memurlarının fiili hizmet süresi zamları, emekli ikramiyesi hesabında değerlendirilir.

##### 01.10.2008 tarihinden önce Emekli Sandığı Kanunun Geçici 192nci maddesi uyarınca, iştirakçilikte geçen sürelere ikramiye ödenir mi?

Emekli Sandığına (Devredilen) tabi olarak geçen sürelerine ikramiye ödenecek olup, Geçici 192. Madde iştirakçiliğinde özel sektörde geçen sürelere ikramiye ödenmeyecektir.

##### Devlet Memuru olarak çalışmaktayım. Borçlandığım ücretsiz izin sürelerine karşılık emeklilik ikramiyesi ödenecek mi?

Borçlandırılan süreler, emekli ikramiyesine esas hizmet süresinde dikkate alındığından, bu sürelere ikramiye ödenir.

##### Emekli Sandığından aylık almakta iken evlenen kız yetimlerin aylıktan çıkması durumunda diğer aylık alanların aylıkları yükseltilecek mi?

5434 sayılı Kanun kapsamında yetim aylığı almakta iken evlenen kız yetimlerin aylıktan çıkması durumunda diğer aylık alanların aylıkları yükseltilecektir.

5510 sayılı Kanun kapsamında ölüm aylığı almakta iken evlenen kız yetimlerin aylıktan çıkması durumunda ise diğer aylık alanların aylıkları 24 ay süresince yükseltilmemektedir.

##### 22 yaşında bir bayanım. Beni evlat edinen annem/babam Emekli Sandığı Emeklisi iken vefat etti. Tarafıma aylık bağlanır mı? Gerekli belgeler nelerdir?

Evlat edinen anne ya da baba tarafından size yetim aylığı bağlanır.

Kamu Görevlileri Emeklilik Daire Başkanlığı

Mithat Paşa Cad.No:7 06420 Sıhhiye/ANKARA

adresine müracaat edebileceğiniz gibi e-devlet üzerinden de başvuru yapabilirsiniz.

##### Eşim, Emekli Sandığı Emeklisi iken öldü. Eşimin ilk eşinden olan çocuklarına, benim çocuklarımdan daha fazla aylık bağlandı, neden?

İlk eşten olan çocuklar, ana baba yetimi sayıldığından, aylık bağlama oranları diğer eşin çocuklarından fazladır.

##### Evlatlık verdiğim çocuğum emekli iken vefat etti. Emekli Sandığından tarafıma aylık bağlanır mı? Bağlanırsa gerekli olan evraklar nelerdir?

Evlatlık verdiğiniz çocuğunuzdan dolayı size aylık bağlanır. Dilekçe ile müracaat edilmesi gerekmektedir.

##### Emekli Sandığı Emeklisi olan babam/annem, üç aylığını aldığı gün vefat etti. Dosyadan başka aylık alacak kimse yok. Hakkı olmayan aylıkları, biz varislerinden geri alınır mı?

Aylıklarını üçer aylık dönemler halinde alanların peşin ödenen aylıkları ölümleri halinde geri alınmamaktadır. Ancak makam-görev/temsil tazminatları ilgililere hayatta bulundukları sürece ödeneceğinden, hak sahibinin vefatı halinde makam-görev/temsil tazminatlarına ilişkin tutarlar ile 5434 sayılı Kanunun ek 81, ek 84, ek 85 ve ek 86. maddelerine göre ödenecek ek ödemeler borç çıkartılarak tahsil edilecektir.

##### Emekli Sandığı Emeklisi eşimle aramızda 30 yaş fark var. Eşim vefat etti, tarafıma aylık bağlanır mı?

Müşterek çocuklarınız varsa veya evlendiğiniz tarihten itibaren 10 yıl geçmiş ise; normal oranlarda aylık bağlanır. Şayet bu şartları taşımıyorsanız yarı oranda aylık bağlanır.

##### Emekli Sandığından Emekli olan eşime, boşanmak için dava açmıştım. Mahkeme tarafından boşanma kararı verildiği sırada eşim öldü. Tarafıma aylık bağlanır mı?

Mahkeme tarafından verilen karar kesinleşmiş ise tarafınıza aylık bağlanmaz.

##### Emekli Sandığından erkek yetim aylığı alıyorum. Evlendim, evlenme ikramiyesi alabilir miyim?

Erkek yetim aylığı alanlara evlenme ikramiyesi ödenmemektedir.

##### 4/a’dan (SSK) malulen emekli oldum. Diyaliz hastasıyım ve %80 özürlü raporum var. Emekli Sandığı Emeklisi iken ölen babamdan erkek yetim aylığı alabilir miyim?

Erkek yetimlere Emekli Sandığı Kanununa göre aylık bağlanabilmesi için; malullük ve muhtaçlık artları birlikte aranmaktadır. 4/a’dan (SSK) emekli aylığı aldığınız için muhtaç olamayacağınızdan, tarafınıza aylık bağlanması mümkün değildir.

##### 4 yıllık yüksekokulu bitirdim, 25 yaşını doldurmadan yüksek lisans kazandım. Aylık alabilir miyim?

25 yaşını doldurana kadar aylık alabilirsiniz.

##### 4/c kapsamında yetim aylığı almaktayım. Askere gidersem aylığım kesilir mi?

Öğrencilik haklarından yararlandığınız sürece askere gitseniz de aylıklarınız ödenmeye devam edilir.

##### Emekli Sandığından erkek yetim aylığı alan öğrenciyim. Kayıt dondurdum, maaşımı almaya devam edebilir miyim?

Öğrencilik haklarından yararlanmadığınız için tarafınıza aylık ödenmez.

##### Doktora yapıyorum, Emekli Sandığından yetim aylığı alabilir miyim?

5434 sayılı Kanun kapsamında yetim aylığı alanlara 25 yaşını doldurmamış olsa bile doktora öğrenimi boyunca aylık ödenmemekte idi. Ancak, 09.01.2025 tarihli 7538 sayılı Kanun ile 5434 sayılı Kanuna göre erkek yetimlere aylık bağlanırken Yükseköğretim kurumlarında öğrenim görme halinde 25 yaşına kadar sağlanan hak sahipliği imkânının lisans, yüksek lisans ve doktora öğrenimi veya ikinci yükseköğrenim ayrımı yapılmaksızın tanınması sağlanmıştır. Bu nedenle 01.02.2025 tarihinden itibaren doktora öğrenimi süresince aylık ödenmektedir.

##### Emekli Sandığından erkek yetim aylığı alıyorum. 2. kez yüksek lisans (mastır) yapmam halinde aylık almaya devam edebilir miyim?

5434 sayılı Kanun kapsamında yetim aylığı alanlara 25 yaşını doldurmamış olsa bile ikinci yüksek lisans öğrenimi boyunca aylık ödenmemekte idi. Ancak, 09.01.2025 tarihli 7538 sayılı Kanun ile 5434 sayılı Kanuna göre erkek yetimlere aylık bağlanırken Yükseköğretim kurumlarında öğrenim görme halinde 25 yaşına kadar sağlanan hak sahipliği imkânının lisans, yüksek lisans ve doktora öğrenimi veya ikinci yükseköğrenim ayrımı yapılmaksızın tanınması sağlanmıştır. Bu nedenle 01.02.2025 tarihinden itibaren ikinci yüksek lisans öğrenimi süresince aylık ödenmektedir.

##### İki yıllık yüksekokul bitirdikten sonra 2. üniversiteyi kazandım. 25 yaşını doldurmadığım için Emekli Sandığından tekrar yetim aylığı alabilir miyim?

5434 sayılı Kanun kapsamında yetim aylığı alanlara 25 yaşını doldurmamış olsa bile iki yıllık yüksekokul bitirdikten sonra 2. üniversiteye başlaması durumunda aylık ödenmemekte idi. Ancak, 09.01.2025 tarihli 7538 sayılı Kanun ile 5434 sayılı Kanuna göre erkek yetimlere aylık bağlanırken Yükseköğretim kurumlarında öğrenim görme halinde 25 yaşına kadar sağlanan hak sahipliği imkânının lisans, yüksek lisans ve doktora öğrenimi veya ikinci yükseköğrenim ayrımı yapılmaksızın tanınması sağlanmıştır. Bu nedenle 01.02.2025 tarihinden itibaren iki yıllık yüksekokul bitirdikten sonra 2. üniversitede okuyanlara öğrenimi süresince aylık ödenmektedir.

##### Emekli Sandığından, 01.10.2008 tarihinden önce 12 ay üzerinden evlenme ikramiyesi almıştım. Yeni çıkan Yasadan (01.10.2008 tarihinden sonra) yararlanarak evlenme ikramiyemi 24 ay üzerinden alabilir miyim?

5434 sayılı Kanun kapsamında aylık alan ana, eş ve kız yetimlerin evlenmeleri halinde aylıklarının 12 katı tutarında evlenme ikramiyesi ödendiğinden tarafınıza 01.10.2008 tarihinden sonra 5510 sayılı Kanun kapsamında bulunanlara ilişkin hükümlerinin uygulanması mümkün değildir.

##### Evlenme ikramiyemden herhangi bir kesinti yapılır mı?

Evlenme ikramiyenizden, hak etmeden aldığınız aylıklar ve her türlü kanuni kesintiler yapılabilir.

##### Emekli Sandığı hizmeti (5-10) yıl arası iken vefat eden eşimden dolayı 01.10.2008 tarihinden sonra tarafıma dul aylığı bağlandı. Evlenmem halinde evlenme ikramiyesi alabilir miyim?

İlgiliye bağlanmış olan aylıklar 5510 sayılı kanun hükümlerine göre bağlanmış olduğundan ve 5510 sayılı kanuna göre evlenme ikramiyesi sadece kız çocuklarına ödendiğinden tarafınıza evlenme ikramiyesi ödenmez.

##### 5434 sayılı Kanununa göre eşimden 10 yıldan beri dul aylığı alıyorum. 2010 yılında evlenmem halinde evlenme ikramiyesi alabilir miyim?

Evlenmeniz halinde almakta olduğunuz dul aylığınızın on iki katı tutarında evlenme ikramiyesi tarafınıza ödenecektir.

##### Eşim Kore Gazisi iken vefat etti. Ben dul aylığı alıyorum, evlenirsem evlenme ikramiyesi alabilir miyim?

Evlenme ikramiyesi ödenmemektedir.

##### İstifa eden bir polis memuruyum. Fiili hizmet süresi zamlarımı 4/a (SSK) hizmetlerim ile birleştirebilir miyim?

Fiili hizmet sürelerine, fiili hizmet süresi zamları da ilave edilerek bildirildiğinden, ayrıca bir işleme gerek kalmaksızın söz konusu süreler, toplam fiili hizmet süreleri birleştirilir.

##### Devlet memurlarına emekli aylığı bağlanırken fiili hizmet süresi zammı dikkate alınır mı?

Fiili hizmet süresi zammı; emekli ikramiyesi, emekli aylığı ve tabi olunan emeklilik yaşının hesabında dikkate alınır.

##### Türk Silahlı Kuvvetlerinde görev yapan subaylar, en fazla kaç yıl fiili hizmet süresi zammından yararlanabilirler?

Türk Silahlı Kuvvetlerinde görev yapan subaylar, en fazla 8 yıl fiili hizmet süresi zammından yararlanabilirler.

##### 'Türk Silahlı Kuvvetlerinde Yedek Subay olarak görev yaptığım sürelere fiili hizmet süresi zammı alabilir miyim?

Türk Silahlı Kuvvetlerinde yedek subay olarak görev yapanlara fiilen çalıştığı her yıl için 90 gün fiili hizmet süresi zammı verilmektedir.

##### Türk Silahlı Kuvvetlerinde Subay olarak görev yapmaktayım. Ücretsiz izinde geçen sürelerime fiili hizmet süresi zammı alabilir miyim?

Ücretsiz izinde geçen sürelere, fiili hizmet süresi zammı verilmemektedir.

##### Polis memuru bir bayanım. Ücretsiz iznimi borçlandım, bu sürelere fiili hizmet süresi zammı alabilir miyim?

Ücretsiz izinli olarak geçen sürenizi borçlanmış olsanız bile bu sürelere fiili hizmet süresi zammı verilmemektedir.

##### Emniyet Hizmetlerinde çalışan Polis Memuruyum. En fazla kaç yıl fiili hizmet süresi zammı alabilirim?

Emniyet Hizmetlerinde çalışan polis memurları en fazla 8 yıl fiili hizmet süresi zammından yararlanabilirler.

##### Türk Silahlı Kuvvetlerinde Uzman çavuş olarak görev yapmaktayım. Fiili hizmet süresi zammı ne kadardır?

Türk Silahlı Kuvvetlerinde çalışan uzman erbaşlara fiilen çalıştığı her yıl için 90 gün fiili hizmet süresi zammı verilmektedir.

##### Milli İstihbarat Teşkilatı Mensubuyum. Fiili Hizmet Süresi Zammım ne kadardır?

Milli İstihbarat Teşkilatı mensuplarına toplamda 8 yılı geçmemek üzere yıllık olarak 90 gün fiili hizmet süresi zammı verilmektedir.

##### Emniyet teşkilatında çalışan komiserim. 2 yıl yurt dışında görevlendirildim. Bu sürelere fiili hizmet süresi zammı alabilir miyim?

Kadronuzun Emniyet hizmetleri sınıfında kalması ve bulunduğunuz kadro ile ilişiğinizin kesilmemesi şartıyla, fiili hizmet süresi zammından yararlanmaya devam edersiniz.

##### Devlet memuruyum 60 gün fiili hizmet süresi zammı uygulanan bir işte çalışıyorum. Benden ve kurumumdan tahsil edilecek malullük, yaşlılık ve ölüm sigortası prim oranları kaçtır?

Çalışmalarının 60 gün fiili hizmet süresi zammı eklenecek işler kapsamında olması durumunda malullük, yaşlılık ve ölüm sigorta prim oranı 3,33 puan artırılmak suretiyle belirlenerek, bu şekilde bulunacak orana ait primin işveren tarafından ödenmesi gerektiğinden; malullük, yaşlılık ve ölüm sigorta primi sigortalı hissesi %9, işveren hissesi %14,33 olmak üzere toplam %23,33 olacaktır.

##### Devlet memuruyum. 90 gün fiili hizmet süresi zammı uygulanan bir işte çalışıyorum. Benden ve Kurumumdan tahsil edilecek malullük, yaşlılık ve ölüm sigortası prim oranları kaçtır?

90 gün fiili hizmet süresi zammı eklenecek işler kapsamında olması durumunda malullük, yaşlılık ve ölüm sigorta prim oranı 5 puan artırılmak suretiyle belirlenerek, bu şekilde bulunacak orana ait primin işveren tarafından ödenmesi gerektiğinden; malullük, yaşlılık ve ölüm sigorta primi sigortalı hissesi %9, işveren hissesi %16 olmak üzere toplam %25 olacaktır.

##### Devlet memuruyum. 180 gün fiili hizmet süresi zammı uygulanan bir işte çalışıyorum. Benden ve kurumumdan tahsil edilecek malullük, yaşlılık ve ölüm sigortası prim oranları kaçtır?

180 gün fiili hizmet süresi zammı eklenecek işler kapsamında olması durumunda malullük, yaşlılık ve ölüm sigorta prim oranı 10 puan artırılmak suretiyle belirlenerek, bu şekilde bulunacak orana ait primin işveren tarafından ödenmesi gerektiğinden; malullük, yaşlılık ve ölüm sigorta primi sigortalı hissesi %9, işveren hissesi %21 olmak üzere toplam %30 olacaktır.

##### Emekli Sandığına tabi bir Subayım. Harp Okulunda geçen sürelerime fiili hizmet süresi zammı verilir mi?

Harp Okullarında geçen öğrencilik süreleri için fiili hizmet süresi zammı verilmemektedir.

##### Polis Memuru olarak çalışmaktayım. Fiili hizmet süresi zamları, emekli ikramiyesi hesabında dikkate alınır mı?

Fiili hizmet süresi zamları, emekli ikramiyesi hesabında değerlendirilir.

##### 4/b’ye (BAĞ-KUR) tabi çalışan bir bayanım. Emekli Sandığından yetim aylığı alabilir miyim?

Vefat etmiş olan kişinin hizmetinin 10 yıldan fazla olması halinde 4/b’ye (BAĞ-KUR) tabi çalışan kız yetimlere, emekli sandığı kanununa göre aylık bağlanabilir. Vefat etmiş olan kişinin hizmetinin 5 ila 10 yıl arasında olması halinde 4/b’ye (BAĞ-KUR) çalışan kız yetimlere aylık bağlanamaz.

##### Emekli Sandığından sicil numarası alabilmem için gerekli belgeler nelerdir?

Emekli sicil numaranızı, Kurumunuz aracılığı ile alabilirsiniz.

Görev yapmakta olduğu Kuruma müracaat edilmesi yeterlidir.

##### Devlet Memuruyum. Üniversitede geçen fahri asistanlık sürelerimi borçlanmak istiyorum. Gerekli olan belgeler nelerdir?

Borçlanma talep dilekçesi ve fahri asistanlık sürelerinin başlangıç ve bitiş tarihlerini gösterir belge ile elden, posta ile veya e-devlet kanalıyla borçlanma başvurusu yapabilirsiniz.

##### Emekli Sandığına tabi 15 yıl hizmetim varken istifa ederek görevden ayrıldım. Açıktan emekli olabilir miyim?

Kişinin emeklilik için öngörülen yaşını doldurduğu tarihte emekli aylığı bağlanması talebi ile yazılı olarak Kamu Görevlileri Emeklilik Daire Başkanlığına müracaat etmesi gerekmektedir.

##### Emekli Sandığına tabi olarak hizmetlerimi doldurdum. Fakat yaşımı doldurmadan istifa ederek görevden ayrıldım. Emekli olmak için ne yapmam gerekir?

Kişinin emeklilik için öngörülen yaşını doldurduğu tarihte emekli aylığı bağlanması talebi ile yazılı olarak Kamu Görevlileri Emeklilik Daire Başkanlığına müracaat etmesi gerekmektedir.

##### 4/b (BAĞ-KUR) ve 4/a (SSK) hizmetlerim, Emekli Sandığından bağlanacak aylığımı etkiler mi?

Birleştirilen bütün hizmetler, emekli aylığı hesabında dikkate alınır. Aylık bağlama oranı, toplam hizmet süresi üzerinden hesap edilir.

##### Devlet Memuruyum. 01.10.2008 tarihinden sonra görevden uzaklaştırılan memurlardan sigorta primi tahsil edilir mi?

Görevi ile ilgili olsun veya olmasın herhangi bir suçtan tutuklanan veya gözaltına alınanlardan, kanunları gereğince eksik aylığa müstahak bulunanların prime esas kazançlarının yarısı; bu müddetler için sonradan görevlerine iade edilerek tam aylığa hak kazananların ise prime esas kazançlarının tamamı üzerinden prim alınır.

##### 01.10.2008 tarihinden önce isteğe bağlı iştirakçi iken kendi isteğimle sigortalılığımı sona erdirdim. Yeniden aynı Kanuna tabi isteğe bağlı sigortalı olabilir miyim?

Tekrar isteğe bağlı iştirakçi olmanız mümkün değildir.

##### 01.10.2008 tarihinden önce isteğe bağlı iştirakçi iken emekli kesenek ve kurum karşılığını ödememem nedeniyle sigortalılığım sona erdi. Yeniden aynı Kanuna tabi isteğe bağlı iştirakçi olabilir miyim?

Toplu ya da fasılalı olarak toplam 6 aydan daha fazla emeklilik keseneği ve kurum karşılığı ödememe nedeniyle isteğe bağlı iştirakçilikleri sona erenlerin tekrar isteğe bağlı iştirakçi olmaları mümkün değildir.

##### Zorunlu sigortalı olmam nedeniyle 01.10.2008 tarihinden önce isteğe bağlı iştirakçiliğim sona erdi. Yeniden aynı Kanun kapsamında isteğe bağlı sigortalı olabilir miyim?

Zorunlu sigortalı olmaları nedeniyle isteğe bağlı iştirakçilikleri sona erenler, zorunlu sigortalılığının sona erdiği tarihten itibaren 6 ay içinde yazılı olarak müracaat etmeleri halinde tekrar isteğe bağlı iştirakçi olabilirler.

##### 01.10.2008 tarihinden sonra göre Devlet memuru olarak göreve başladım. Kıst aylıklarımdan sigorta primi kesilir mi?

Ekim 2008 aybaşından sonra göreve başlayanların, göreve başladıkları aya ait kıst aylıklarından sigorta primi alınır.

##### Devlet memuru iken tutuklanıp beraat ettim. Tutuklu kaldığım sürelerin primleri ne şekilde tahsil edilir?

Görevden uzaklaştırılan, görevi ile ilgili olsun veya olmasın herhangi bir suçtan tutuklanan veya gözaltına alınanlardan, kanunları gereğince eksik aylığa müstahak bulunanların prime esas kazançlarının yarısı üzerinden; bu müddetler için sonradan görevlerine iade edilerek tam aylığa hak kazananların ise prime esas kazançlarının tamamı üzerinden prim alınır.

##### Emekli Sandığı Emeklisi iken ölen babamın/annemin aylığından yararlanmak isteyen bir kız çocuğum. Aylık alabilir miyim? Gerekli olan evraklar nelerdir?

Bekar olması ve Emekli Sandığına tabi bir görevde çalışmaması veya Emekli Sandığından(4/c’ye tabi) aylık almaması halinde yazılı olarak müracaat etmesi şartıyla aylık bağlanır.

##### Emekli Sandığından emekli aylığı almaktayım. Benimle aynı süre çalışıp emekli olan kişiden daha az aylık alıyorum, neden?

Kamu Görevlileri Emeklilik Daire Başkanlığı

Mithat Paşa Cad. No:7 06420 Sıhhiye\ANKARA adresine emsal gösterdiği kişinin emekli sicil numarasını da belirtir şekilde yazılı müracaatınız halinde durumunuz incelenecektir.

##### Emekli Sandığına tabi isteğe bağlı iştirakçilik hangi hallerde son bulur?

*Toplu ya da fasılalı olarak toplam 6 aydan daha fazla emeklilik keseneği ve kurum karşılıklarının süresi içinde yatırılmaması,

*İsteğe bağlı iştirakçi olarak, Emekli Sandığı ile ilgilendirildikten sonra, 01.10.2008 tarihinden sonra 4/a (SSK) veya 4/b (BAĞ-KUR) kapsamında çalışmaya başlanılması,

*Vazgeçme isteklerinin Kuruma yazılı olarak bildirmesi hallerinde Emekli sandığına tabi isteğe bağlı iştirakçilik sona erer.

##### Emekli Sandığı Kanunu uyarınca, isteğe bağlı iştirakçilerin yatırması gereken aylık kesenek ve kurum karşılık tutarı ne kadardır?

İsteğe bağlı iştirakçilerin ödemesi gereken bir aylık kesenek ve karşılık tutarı sigortalının görevinden ayrıldığı tarihteki derece kademesinin göstergesi, varsa bu dereceye ait ek gösterge rakamının müracaat ettiği tarihteki katsayı ile çarpımı sonucu bulunacak tutara o tarihte yürürlükte olan taban aylığı, kıdem aylığı, emeklilik tazminatı tutarı ilave edilmek suretiyle bulunacak toplam tutarın %16 emeklilik keseneği ve %20 kurum karşılığı olmak üzere toplam %36’sıdır.

Ayrıca, 5434 sayılı Kanunun mülga 12 nci maddesi uyarınca isteğe bağlı iştirakçi olarak Kurumumuzla ilgilendirilenler 1/1/2012 tarihinden itibaren isteklerine bakılmaksızın %12 oranındaki genel sağlık sigortası primlerinin tamamını da kendileri ödeyeceklerdir.

##### Zorunlu sigortalı olmam nedeniyle 5434 sayılı Kanuna göre isteğe bağlı iştirakçiliğim sona erdi. Yeniden aynı Kanun kapsamında isteğe bağlı sigortalı olabilir miyim?

Zorunlu sigortalılığınızın sona erdiği tarihten itibaren 6 ay içinde yazılı olarak müracaat etmeniz halinde tekrar isteğe bağlı iştirakçi olabilirsiniz.

##### 5434 sayılı Kanuna göre isteğe bağlı iştirakçi iken emekli kesenek ve kurum karşılığını ödememem nedeniyle sigortalılığım sona erdi. Yeniden aynı Kanuna tabi isteğe bağlı iştirakçi olabilir miyim?

Toplu ya da fasılalı olarak toplam 6 aydan daha fazla emeklilik keseneği ve kurum karşılığı ödememe nedeniyle isteğe bağlı iştirakçilikleri sona erenlerin 5434 sayılı Kanun uyarınca tekrar isteğe bağlı iştirakçi olmalarına imkan bulunmamaktadır.

##### Emekli Sandığına tabi 25 yıl hizmetim varken istifa ettim. Yaşım dolana kadar hangi haklardan faydalanabilirim?

Kanunda öngörülen yaşını doldurduğu tarihte yazılı olarak müracaat etmesi halinde emekli aylığınız bağlanacaktır. Bu zaman zarfında genel sağlık sigortasına prim ödeyerek sağlık haklarından faydalanabilirsiniz.

##### Emekli Sandığı maaşımı yurt dışındaki bir bankadan alabilir miyim?

Kurumumuzdan aylık alan ve yurt dışına yerleşenlerden, aylıklarının yurt dışına transferini isteyenlerin aylıkları, yazılı talepleri (aylıklarının transfer edilmesi istenen banka şubesi adı, adresi, banka kodları, banka hesap numarası, IBAN ile ikamet adresini içeren) üzerine transfer masrafları kendilerince karşılanmak şartıyla talep dilekçelerinde belirtilen banka şubesindeki hesap numaralarına gönderilmek üzere MOSİP sistemine aktarılmakta ve Muhasebe Daire Başkanlığı tarafından T.C. Ziraat Bankası Ankara Kurumsal Bankacılık şubesi aracılığı ile döviz olarak transfer edilmektedir. Bu kapsamda aylıklarını yurt dışına transfer etmek isteyenler, taleplerini aynı zamanda e-Devlet üzerinden de “Emekli Aylığının Yurt Dışına Transfer Edilmesi Talebi bölümünü tıklayarak gerçekleştirebilirler.

##### Emekli Sandığından eşinden dul aylığı almakta olan bir kişiyim. 4/a’lı (SSK) işe başlamam halinde almakta olduğum aylığım kesilir mi?

Evlenmediğiniz sürece 4/a veya başka herhangi bir statüye tabi çalışmaya başlamanız, dul aylığı almanıza engel değildir.

##### Emekli Sandığı Emeklisiyim, vergi iadesi tutarlarını hangi dönemlerde alıyorum?

01.01.2006 tarihinden itibaren; vergi iade tutarları, ek ödeme adı altında aylıklarınızla birlikte ödenmektedir.

##### Emekli Sandığından aylık almakta olan Terör Malulüyüm. Devlet memuru olmam halinde maaşım kesilir mi?

Aylıklarınız kesilmeyecektir. Ancak hakkınızda; devlet memuriyetine başlamanız halinde uzun vadeli sigorta kolları hükümleri uygulanacaktır. Genel sağlık primi kesilmez.

##### Eşim, 1 yıl 2 ay hizmeti varken vefat eden bir devlet memuruydu. Başka hizmeti yok. Askerlikte geçen 20 ay süresini borçlanarak yeni Yasaya göre tarafıma aylık bağlanması mümkün mü?

Aylık bağlanabilmesi için; hizmet ve borçlanılacak süre toplamının en az 5 yıl olması gerekmektedir.

##### İkamet ettiğim ilçede banka şubesi yok, Emekli Sandığı aylığımı nereden alabilirim?

Aylıklarınızı, PTT Bank Şubelerinden alabilirsiniz.

##### Babam, Geçici Köy Korucusu iken çatışmada şehit oldu. Bize maaş bağlanır mı?

Şehit olanların dul ve yetimlerine vazife malullüğü aylığı bağlanır.

##### Emekli Sandığı emeklisiyim, aynı zamanda Kıbrıs Gazisiyim. Her iki maaşı birlikte alabilir miyim?

Emekli Sandığından aylık almakta olan kişiler, aynı zamanda Kıbrıs Gazisi aylıklarını da alabilirler.

##### Eşim, Geçici Köy Korucusu iken çatışmada öldü. Bana ve çocuklarıma Emekli Sandığından aylık bağlanır mı?

Çatışma sırasında vefat eden Geçici Köy Korucularının dul ve yetimlerine aylık bağlanır. Kendi statüsünde aylık bağlamaya yeterli hizmeti yoksa Kamu Görevlileri Emeklilik Daire Başkanlığına yazılı müracaatınız gerekmektedir.

##### Babamdan dolayı Tütün İkramiyesinden faydalanan annem vefat etti. Bu ikramiyeden biz varisleri faydalanabilir miyiz?

Annenizin vefatından önce hak edip de alamadığı tütün ikramiyesi var ise varislerin, Kurumumuza dilekçe ve veraset ilamı ile veya noterden alınacak mirasçılık belgesi ile müracaatları halinde ödenecektir.

##### Emekli Sandığından; annem, kardeşim ve ben şehit aylığı alıyoruz. Tütün İkramiye tutarları, aylık oranlarımıza göre mi ödenir?

Tütün İkramiye tutarları; aylıkta bulunan kişilere eşit oranda ödenmektedir.

NOT: Tütün İkramiye tutarları, yılın ilk üç ayı içerisinde ödenir.

##### Emekli Sandığından aylık almakta olan terör malulüyüm. 4/a (SSK) veya 4/b’ye (BAĞ-KUR) tabi bir göreve başlamam halinde vazife malullüğü aylığım kesilir mi?

Aylıklarınız hiçbir suretle kesilmeyecektir; ancak 4/a (SSK) veya 4/b (BAĞ-KUR) kapsamında bir işe başlamanız halinde iş kazası ve meslek hastalığı sigortası hükümleri uygulanacaktır. Genel sağlık sigortası pirimi kesilmez.

##### Emekli Sandığından malul erkek yetim aylığı alıyorum. 4/a (SSK), 4/b (BAĞ-KUR) veya 4/c’ (Emekli Sandığı) tabi bir işe girmem halinde aylığım kesilir mi?

Malul erkek çocuklara aylık bağlanabilmesi için; malul ve muhtaç olması şartı birlikte aranmaktadır. Göreve girmeniz halinde muhtaçlığınız ortadan kalkacağından, aylığınız kesilir.

##### Bayram ikramiyesi nedir? 4/c kapsamında aylık almakta olan emekli, dul ve yetimlerimiz bu ikramiyeden nasıl faydalanırlar?

Bayram ikramiyesi, Ramazan ve Kurban bayramları öncesinde emeklilerimize ve Kurumumuzdan ilgili mevzuat kapsamında gelir veya aylık alan hak sahiplerine yapılan ödemedir. Bu ödeme için herhangi bir talebe gerek yoktur. 4/c kapsamında bu ikramiyeden faydalanabilmek için bayramın içinde bulunduğu ayda mutlak surette Kurumumuzdan emekli aylığı, yaşlılık aylığı, vazife malullüğü aylığı veya ölüm aylığı alıyor olmak gerekmektedir.

Bayram ikramiyesi emeklinin kendisi için 4.000 TL olmakla birlikte, vefat eden sigortalılarımızdan dolayı aylık almakta olan hak sahiplerine bayram ikramiye ödemeleri hisseleri oranında ödenmektedir. Birden fazla dosyadan aylık/gelir almakta olan emekli veya hak sahiplerine bayram ikramiyesi en fazla ödeme aldıkları dosya üzerinden yapılmakta olup, birden fazla dosya için aynı kişiye bayram ikramiyesi ödeme imkanı bulunmamaktadır. Ayrıca, Bayram ikramiyesi ödemelerinden kesinti yapılamadığı gibi haciz işlemi de gerçekleştirilemez.

##### Askeri öğrencilik süreleri sigortalılık süresi sayılmakta mıdır?

*15/10/2008 tarihi itibariyle askeri öğrencilik süreleri mesleğe atanılması şartı ile sigortalı hizmet sayılmaktadır. (5510 4/d)

*15/10/2008 öncesinde atandığı için haklarında 5434 sayılı Kanun hükümleri uygulanmakta kişilerin askeri okul süreleri ise;

11/7/1978 tarihi itibariyle harp okulunda, astsubay sınıf okulunda geçen 18 yaş üstü süreler okulun başarı ile bitirmiş olması şartıyla fiili hizmetten sayılmaktadır. Subay nasbedilmek şart değildir. (5434 12/j).

11/7/1978 tarihi öncesi astsubay sınıf okulu süreleri ise borçlanma kapsamında olup 5434 sayılı Kanunun geçici 170 nci maddesine göre ortakokul ve dengi okulu, astsubay hazırlama okulu, lise ve dengi okulu mezunu olup da sınıf okullarını başarı ile bitirerek astsubay nasbedilenlerin astsubay sınıf okullarında geçen başarılı eğitim ve öğrenim süreleri fiili hizmet müddetinden sayılması ve bundan doğacak borçlanmaların iştirakçiler tarafından astsubay nasbedildikleri tarihteki astsubay çavuş aylığı üzerinden Kurumumuza bir yıl içinde ödenmesi söz konusudur.

##### Polis Meslek Eğitim Merkezlerinde (POMEM) polislik eğitimine tabi tutulan adayların bu süreleri hizmetten sayılır mı?

2/8/2013’ten sonraki POMEM süreleri mesleğe atanma koşulu ile hizmetten sayılmaktadır ancak bu tarihten önceki POMEM eğitim süreleri hizmet sayılmaz ve borçlanılması da mümkün değildir.

##### 5510 sayılı Kanun kapsamında 4/1-c sigortalısıyım ve göreve başlama tarihim 11/12/2008’ dir. Daha önce 1999-2000 öğretim yılında 8 ay süre ile vekil öğretmenlik yaptım. 5434 sayılı Kanuna tabi olur muyum?

Vekil öğretmenlik, vekil imamlık görevleri sırasında kişiler için Kurumumuza emekli keseneği gönderilmektedir ve 5434 sayılı Kanunun 31. maddesine göre adına kesenek gönderilmesi ile kişinin sigortalı hizmet süresi başlamaktadır.Dolayısıyla 5434 sayılı Kanuna tabi sigortalı sayılırsınız.

Eğer Kurumumuz mevcut kayıtlarında yer almayan vekil öğretmenliğiniz, vekil imamlığınız var ise görev yaptığınız sürelere ilişkin olarak görev yaptığınız okul, yer, tarih, il ve ilçe gibi verileri içeren bir dilekçe ve varsa konuya ilişkin olarak temin edebileceğiniz belge örnekleri ile Sosyal Güvenlik Kurumu Emeklilik Hizmetleri Genel Müdürlüğü Kamu Görevlileri Tescil ve Hizmet Daire Başkanlığı, Mithatpaşa Caddesi No:7 Sıhhiye Çankaya/ANKARA adresine müracaat etmeniz halinde durumunuzun incelenmesi mümkün olabilecektir.

##### 5434 sayılı Kanun kapsamında 4/1-c sigortalısıyım. Sigorta başlangıç tarihim 15/4/2000 olup 1993 yılında 8 ay süre ile vekil öğretmenlik yaptım. Bu durumun sigortalılığıma ve emeklilik haklarıma etkisi nedir?

Vekil öğretmenlik sürenize göre sigorta başlangıç tarihiniz belirlenecek olup emeklilik için gerekli yaş ve hizmet şartlarınız belirlenirken bu süreler de dikkate alınacaktır.

##### Açıktan vekil olarak atananların sosyal güvenlik statüsü nedir?

2008 Ekim ayı başından sonra 657 sayılı Kanunun 86. maddesi gereğince memurların, kanuni izin, geçici görev, disiplin cezası uygulaması veya görevden uzaklaştırma sebebiyle işlerinden geçici olarak ayrılmaları halinde yerlerine açıktan vekil olarak atananlar 5510 sayılı kanunun 4/1(c) bendine tabi sigortalı sayılacaktır.

##### HİTAP nedir? HİTAP kayıtlarım hatalı, ne yapmam gerekir?

Hizmet Takip Programı(HİTAP), 4/c sigortalılarının, ilk göreve başladıkları tarihten itibaren tüm hizmet sürelerini, emeklilikte tabi oldukları yaş ve emekli olabilecekleri tarihi gösteren programdır. HİTAP bilgileri, ilgililerin çalıştığı kurum/kurumlarca girilmektedir. HİTAP kayıtlarınızda hata var ise halen veya son defa çalıştığınız Kurumunuza başvurmanız gerekmektedir.

##### HİTAP dökümü resmi belge olarak kullanılabilir mi?

E-devlet sistemi üzerinden alınan hizmet belgesi, Kurumunuzca yapılan bildirimleri göstermektedir. Kurumunuz, siz emekli olana kadar bu bilgileri değiştirme ve güncelleme yetkisine sahiptir. Programa internet üzerinden aktarılacak bilgilerin doğruluğundan kamu idareleri sorumlu olup, aktarılacak bilgiler adli ve idari makamlar nezdinde resmî belge olarak geçerlidir.

##### E-devlet üzerinden hangi işlemleri yapabilirim?

E devlet üzerinden SGK nın pek çok işlemi için müracaatta bulunmanız mümkündür.

Devlet memurlarının da SGK, Emeklilik Hizmetleri Genel Müdürlüğünce yürütülmekte olan işlemlerden sigortalılıklarına ilişkin kayıtları görme, isteğe bağlı ilgilendirilme başvurusu, borçlanma başvurusu, fiili hizmet süresi zammı bilgisi talebi, hak sahiplerine ölüm yardımı ödemesi veya dul/yetim aylığı bağlanması talebi gibi işlemlerini e-devlet kanalıyla yapabilmesi mümkündür.

Ayrıca Ekim 2008 aybaşından sonra göreve başlayan 5510 sayılı Kanuna tabi 4/1(c) sigortalılarının askerlik ve doğum borçlanması başvurusu üzerine borç tahakkuk bildirimleri de yine e-devlet kanalıyla yapılmaktadır.

##### HİTAP üzerinden Kurumum vasıtasıyla hangi başvuruları yapabilirim?

Kurumunuzca HİTAP üzerinden sadece emeklilik başvuruları Kurumumuza iletilmektedir. Borçlanma vb. konulardaki Kurumumuza başvurularınızı e-devlet sayfanız aracılığıyla yapabilirsiniz.

##### Sağlık çalışanları fiili hizmet süresi zammından faydalanmakta mıdır?

5510 sayılı Kanunun 4 üncü maddesinin birinci fıkrasının (a) ve (c) bendine tabi sağlık çalışanları, 7146 sayılı Kanunun 11 inci maddesi ile 5510 sayılı Kanununun 40 ıncı maddesinin ikinci fıkrasında yer alan tabloya eklenen (20) sıra numarası ile hükmün yürürlüğe girdiği 03/08/2018 tarihinden geçerli olmak üzere Sağlık Bakanlığınca belirlenen unvan ve kadrolarda insan sağlığına ilişkin işlerde geçen fiili çalışmalarının her 360 günü için 60 gün fiili hizmet süresi zammından yararlandırılmaktadır.

##### Ceza İnfaz Kurumlarında görev yapanlar fiili hizmet süresi zammından yararlandırılmakta mıdır?

15/8/2017 tarihli ve 694 sayılı KHK 153 üncü maddesi ile 5510 sayılı Kanununun 40 ıncı maddesinin ikinci fıkrasında yer alan tabloya eklenen (19) sıra numarası ile eklenen ve 1/09/2017 tarihi itibariyle yürürlüğe giren hüküm gereğince ceza infaz kurumlarında ceza infaz kurumu müdürü, idare memuru, infaz ve koruma baş memuru, infaz ve koruma memuru unvanlı kadrolarda bulunanlar ile Adalet Bakanlığı taşra teşkilatına tahsisli kadro veya pozisyonlarda bulunup ceza infaz kurumlarında görev yapan ve ceza infaz kurumlarında hükümlü ve tutuklularla bilfiil irtibat içinde olan diğer görevliler fiili çalışmalarının her 360 günü için 90 gün fiili hizmet süresi zammından yararlandırılmaktadır.

##### Emekli aylığı almakta iken belediye başkanlığı görevine seçilenler de 5510 sayılı Kanunun 4/1-c bendi kapsamında sigortalı olmak zorunda mıdır?

Emekli aylığı almakta iken belediye başkanı olanların 5510 sayılı Kanunun 4/1-c bendi kapsamında sigortalı olmaları, sigortalıların isteğine bağlıdır. Bunlar isterlerse emekli aylığı kesilmek suretiyle dilekçelerinin kurum kayıtlarına geçtiği tarihi takip eden ay başından itibaren bu kapsamda sigortalı olabilirler.

##### Emekli aylığı almakta iken belediye başkan yardımcısı olarak görevlendirilenler 5510 sayılı Kanunun 4/1-c bendi kapsamında sigortalı olabilirler mi?

Belediye Meclisi üyeleri 5510 sayılı Kanunun 4/1-c bendi kapsamında sigortalı sayılmazlar.

##### Belediye Meclisi üyeleri 5510 sayılı Kanunun 4/1-c bendi kapsamında sigortalı olabilirler mi?

Belediye Meclisi üyeleri 5510 sayılı Kanunun 4/1-c bendi kapsamında sigortalı sayılmazlar.

##### İl Genel Meclisi Üyeleri 5510 sayılı Kanunun 4/1-c bendi kapsamında sigortalı olabilirler mi?

İl Genel Meclisi Üyeleri 5510 sayılı Kanunun 4/1-c bendi kapsamında sigortalı sayılmazlar.

##### İl encümenine seçimle gelen üyeler 5510 sayılı Kanunun 4/1-c bendi kapsamında sigortalı olabilirler mi?

İl encümenine seçimle gelen üyeleri isteklerine bakılmaksızın zorunlu olarak 5510 sayılı Kanunun 4/1-c bendi kapsamında sigortalıdırlar.

##### 5510 sayılı Kanunun 4/1-b bendi kapsamında sigortalılığı devam etmekte iken il encümen üyeliğine seçilenlerin bu kapsamda sigortalılığı devam eder mi?

İl encümenin seçimle gelen üyeleri 5510 sayılı Kanunun 4/1-c bendi kapsamında sigortalı sayıldıklarından bunların 4/1-b kapsamındaki sigortalılığı il encümen üyeliğine seçildiği tarihten itibaren son bulacaktır.

#### MALULLÜK

##### Kimler malul sayılır?

Sosyal güvenlik sistemi içerisinde çalışma hayatına girdikten sonra, herhangi bir hastalık veya kaza sonucu çalışma /meslekte kazanma gücünü en az % 60 oranında kaybettiği Kurum Sağlık Kurulunca tespit edilen kişiler malul sayılır.

##### Maluliyete esas teşkil edecek rapor nasıl ve nerede hazırlanır?

Maluliyete ilişkin Kurum sağlık kurulunca yapılacak değerlendirmeye esas teşkil eden sağlık kurulu raporlarını düzenlemeye, Kurumca yetkilendirilen sağlık hizmeti sunucuları yetkilidir. Bunlar Sağlık Bakanlığı Eğitim ve Araştırma Hastaneleri, Devlet Üniversite Hastaneleri, Sağlık Bakanlığı Devlet Hastaneleridir. Sigortalıların bu hastanelere sevki malul oldukları iddiasıyla başvuruda bulundukları, bağlı bulundukları sosyal güvenlik merkezleri veya il müdürlüklerince yapılır.

##### Kurum sağlık kurulu nedir? Görevleri nelerdir?

Kurum Sağlık Kurulları, Kurumca yetkilendirilen sağlık hizmeti sunucularının sağlık kurullarınca düzenlenecek raporlardaki teşhis ve bu teşhise dayanak teşkil eden belgeleri inceleyerek ;

Çalışma gücü kaybı ve meslekte kazanma gücü kaybı oranlarını,

Erken yaşlanma halini,

Vazifelerini yapamayacak şekilde meslekte kazanma gücü kaybını,

Malullük derecelerini belirlemeye yetkili hekimlerden ve/veya diş hekimlerinden oluşan kurullardır.

##### Kurum sağlık kurullarınca verilen kararlara karşı itiraz edilebilir mi?

Sigortalılar, Kurum sağlık kurullarının kararlarına karşı bağlı bulundukları sosyal güvenlik il/merkez müdürlüğünün ilgili servislerine başvurarak itiraz edebilir ve dosyalarının Sosyal Sigorta Yüksek Sağlık Kurulunca yeniden değerlendirmesini talep edebilirler.

##### Yüksek Sağlık Kurulu itirazları değerlendirirken yeniden muayene eder mi?

Kurul, gerek görmesi halinde değerlendirdiği dosya sahibini muayene için davet edebilir, buna ilişkin karar dosyanın gönderildiği birime iletilir. Bildirim yazısında Kurulun huzurda muayene tarihi ve kararı, Sosyal Sigorta Yüksek Sağlık Kurulunun toplantı adresi, Kurulda muayeneyi kabul etmemesi veya belirtilen tarihte anılan Kurulda bulunmaması halinde Sosyal Sigorta Yüksek Sağlık Kurulunda değerlendirme yapılamayacağı hususları belirtilir. Kurulda muayenesine karar verilmekle birlikte, tıbbi olarak gelemeyecek durumda olanlar hakkında, karar veren kurum sağlık kurulunun bağlı bulunduğu sosyal güvenlik il müdürlüğünce görevlendirilen bir hekim tarafından yerinde muayene edilerek durum tespit tutanağı düzenlenir, imza altına alınır ve Kurula gönderilir.

##### 4(b)’den malulen emekli oldum, 4(b)’li işe girmem halinde malul aylığım kesilir mi?

5510 sayılı Kanunun malullük aylığının kesilmesine ilişkin 27 nci maddesinde, sigortalıların bu Kanuna göre veya yabancı bir ülke mevzuatı kapsamında çalışmaya başlamaları halinde malullük aylığının kesileceği öngörülmüştür.

##### 4(b)’den malulen emekli oldum, 4(c)’li işe girmem halinde malul aylığım kesilir mi?

5510 sayılı Kanunun 27 nci maddesi gereği aylığı kesilir ve hakkında tüm sigorta kolları uygulanır.

##### Devlet memurları, malullükleri ile ilgili olarak Kurum Sağlık Kurulu kararlarına itiraz edebilirler mi?

Kurum Sağlık Kurulu tarafından verilmiş olan vazife malullüğü ve adi malullük kararlarına karşı Yüksek Sağlık Kuruluna itirazda bulunabilirler.

##### Maluliyette 4(a),(b),(c) ayrımı var mıdır?

4(a) ve 4(b)’de maluliyet sigortasından aylık bağlanma şartları açısından bir farklılık bulunmamaktadır. 4(c)’li sigortalılar için vazife malullüğü hükümleri uygulanır.

##### Vücuttaki bütün kayıp oranları malul sayılmada toplanır mı? Değerlendirme nasıl yapılır?

Sigortalıların çalışma gücü kayıp oranları Kurum sağlık kurulu tarafından Maluliyet ve Çalışma Gücü Kaybı Tespiti İşlemleri Yönetmeliğinde belirlenen usul ve esaslara göre tespit edilir.Sigortalıların maluliyet tespitlerinde yönetmelik ekinde yer alan hastalık listesi dikkate alınır. Sigortalının sağlık kurulu raporlarında birden fazla hastalık mevcut ise çalışma gücü kaybı oranının değerlendirilmesinde en ağır sekel (kalıcı) bulgu dikkate alınır. Ancak birden fazla hastalığın bir arada olduğu ve tedaviye rağmen çalışma olanağı vermediğine Kurum sağlık kurulunca karar verilenler de malul sayılır.

##### İşe girmeden önce %60 oranında engeli olanlara malul aylığı bağlanır mı?

Sigortalı olarak ilk defa çalışmaya başladığı tarihten önce sigortalının çalışma gücünün %60’ını veya vazifesini yapamayacak derecede meslekte kazanma gücünü kaybettiği önceden veya sonradan tespit edilirse, sigortalı bu hastalık veya özürleri sebebiyle malullük aylığından yararlanamaz. Bu sigortalılar, 15 yıldan beri sigortalı bulunmak ve en az 3960 gün malullük, yaşlılık ve ölüm sigortaları primi bildirilmiş olmak şartıyla yaşlılık aylığına hak kazanırlar.

##### 4(a) ve4(b liler malul aylığının bağlanabilmesi için nereye müracaat ederler?

Sosyal güvenlik il müdürlükleri ve merkezlerine müracaat ederler.

##### Sigortalı başkasının bakımına muhtaç ise 10 yıllık sigortalılık süresi aranır mı?

Başka birinin sürekli bakımına muhtaç derecede malul olan sigortalılar için sigortalılık süresi aranmaksızın 1800 gün malullük, yaşlılık ve ölüm sigortaları primi bildirilmiş olması, gerekmektedir.

##### Maluliyet aylığı için sigortalının işten ayrılması gerekir mi?

Kişiye malullük aylığı bağlanabilmesi için maluliyeti nedeniyle sigortalı olarak çalıştığı işten ayrılması gerekir. Öte yandan bu şart maluliyetin tespiti için aranmamaktadır.

##### Maluliyet aylığı için 4/1-b kapsamında sigortalı olanların işyerini kapatması gerekir mi?

4(b)’li sigortalıya maluliyet aylığı bağlanabilmesi için sigortalının işyerini kapatması veya devrettikten sonra Kurumdan yazılı istekte bulunması gerekir.

##### 4/1-b’e borcu olan kişi malulen emekli olabilir mi?

4(b)’li sigortalılarının malulen emekli olabilmeleri için kendi sigortalılığı nedeniyle genel sağlık sigortası primi dahil, prim ve prime ilişkin her türlü borçlarının ödenmiş olması zorunludur.

##### Maluliyet aylığı kısmi aylık mıdır? Aylık düşük mü bağlanır?

Maluliyet aylığı kısmi aylık değildir. Malullük aylığı; 4/b sigortalıları için prim ödeme gün sayısı 9000 günden az olan sigortalılar için 9000 gün üzerinden, 9000 gün ve daha fazla olanlar için ise toplam prim ödeme gün sayısı üzerinden, 4/a sigortalıları için prim ödeme gün sayısı 7200 günden az olan sigortalılar için 7200 gün üzerinden, 7200 gün ve daha fazla olanlar için ise toplam prim ödeme gün sayısı üzerinden 5510 sayılı kanunun 29 uncu madde hükümlerine göre hesaplanır.

##### Maluliyet aylığı dilekçe tarihine göre mi, rapor tarihine göre mi bağlanır?

5510 sayılı kanunun 27. Maddesine göre malullük aylığı, 4 üncü maddenin birinci fıkrasının (a) ve (b) bentleri kapsamındaki sigortalılar ile (c) bendi kapsamında sigortalı iken görevinden ayrılmış ve daha sonra başka bir sigortalılık haline tabi olarak çalışmamış olanların; Malûl sayılmasına esas tutulan rapor tarihi yazılı istek tarihinden önce ise yazılı istek tarihini, Malûl sayılmasına esas tutulan rapor tarihi yazılı istek tarihinden sonra ise rapor tarihini, 4 üncü maddenin birinci fıkrasının (c) bendi kapsamında çalışmakta olanların ise, malûliyetleri sebebiyle görevlerinden ayrıldıkları tarihi, takip eden aybaşından itibaren başlar.

##### 4(b)’den malulen emekli oldum, 4(a)’lı işe girmem halinde malul aylığım kesilir mi?

4(b) kapsamında 01/10/2008 sonrası sigortalı olanların malullük aylıkları, 4 (a) kapsamında çalışmaları halinde 5510 sayılı Kanunun 27 nci maddesi gereği kesilir ve haklarında tüm sigorta kolları uygulanır.

##### Malul aylığı alırken kontrollere gitmek zorunda mıyım? Gitmemem halinde aylığım kesilir mi?

Kontrol muayenesi;

Kurum sağlık kurullarınca ihtiyaç duyulması,

Kurum sağlık kurullarınca verilen kararlara sigortalı ve hak sahiplerince itiraz edilmesi,

Sigortalılar dışında bu kararlara yapılan itiraz, ihbar ve şikâyetler,

Kurumca yürütülen denetim ve soruşma hallerinde yaptırılabilir. Sigortalıların kontrol muayenelerini Kurumun yazılı bildiriminde belirtilen tarihlerde yaptırmamaları halinde malullük aylıkları kesilir.

##### 4(a)’dan malulen emekli oldum, 4(a)’lı işe girmem halinde malul aylığım kesilir mi?

2008 Ekim tarihinden önce ve sonra sigortalı olanlar için: 4 (a)’ dan malulen emekli olan sigortanın 4(a)’lı olarak işe girmesi halinde, malullük aylığı kesilir. 5510 sayılı Kanun’un 27 nci maddesi gereği hakkında tüm sigorta kolları uygulanır.

##### 4(a)’dan malulen emekli oldum, 4(b)’lı işe girmem halinde malul aylığım kesilir mi?

2008 Ekim tarihinden önce sigortalı olanlar için; 4 (a)’ dan malulen emekli olan sigortalıya 4(b)’li olarak işe girmesi halinde, malullük aylığı ödenmeye devam edilir. 29/2/2016 tarihine kadar malullük aylığından sosyal güvenlik destek primi kesilmekte iken, 1/3/2016 tarihinden itibaren sigortalı sayılmaz ve prim alınmaz.

2008 Ekim tarihinden sonrası ilk defa sigortalı olanlar için ise 5510 sayılı Kanun’un 27 nci maddesi gereği alığı kesilir ve hakkında tüm sigorta kolları uygulanır.

##### En düşük Malullük Aylığı tutarı ne kadardır?

5510 sayılı Kanunun Ek 19 uncu maddesi uyarınca en düşük malullük aylığı tutarı 16.881 TL dir.

##### Bayram İkramiyesi Nedir?

Bayram ikramiyesi, Ramazan ve Kurban Bayramları öncesinde emeklilere ve Kurumumuzdan ilgili mevzuat kapsamında gelir veya aylık alan hak sahiplerine yapılan ödemedir.

##### Bayram İkramiyesi Kimlere Ödenir?

Bayramın içinde bulunduğu ay içerisinde Kurumumuzdan emekli aylığı, yaşlılık aylığı, vazife malullüğü aylığı, malullük aylığı, ölüm aylığı ile sürekli iş göremezlik geliri ve ölüm geliri alanlara ödenir.

Ayrıca Kurumdan aylık alan; şehit yakınları, gaziler, muharip gaziler, güvenlik korucuları, şampiyon sporcular ve terörden zarar gören sivil vatandaşlar ile bu kişilerin hak sahiplerine bayram ikramiyesi ödenir.

##### Bayram İkramiyesi Tutarı Ne Kadardır?

Ramazan ve Kurban Bayramlarından önce ödenecek bayram ikramiyesi tutarı 4.000 TL’dir.

##### Bayram İkramiyesi için nereye başvuru yapılır?

Bayram ikramiyesi başvuru şartı olmaksızın gelir aylık almakta olduğunuz banka hesabınıza yatırılmaktadır.

##### Birden fazla dosyadan gelir ve/veya aylık alanların Bayram İkramiyesi ödemesinde hangi dosya esas alınır?

Birden fazla dosyadan gelir ve/veya aylık alan emekli ve hak sahiplerine en fazla ödemeye imkân veren dosya üzerinden ödeme yapılır.

##### Kimler 5510 sayılı Kanunun 28 inci maddesi 5 inci fıkrası kapsamında çalışma gücünü kaybetmiş sayılır?

Kurumca yetkilendirilen sağlık hizmet sunucularının sağlık kurullarınca düzenlenecek raporlara istinaden yapılan Kurum sağlık kurulu değerlendirmesi neticesinde orta ya da hafif düzeyde çalışma gücünü kaybetmiş olduğu tespit edilen sigortalılar bu kapsamdadır. Sağlık durumlarının ya da engellerinin çalışma hayatlarında yarattığı kısıtlılık ve kayıpların tespiti yapılır, engel oranı tespiti değil.

##### Engellilik ile çalışma gücü kaybı arasında ne fark var?

Engellilik, bireyin toplumsal hayatında diğer bireylere göre zorluklar yaşamasına sebep olabilecek fiziksel ya da ruhsal kısıtının olması olarak tanımlanmaktadır. Engelli oranı tespiti ile ilgililere sosyal hak ve yardımlar sağlayabilmek amaçlanmaktadır. Kurumumuzca sağlık kurullarınca tespit edilen çalışma gücü kaybı ise sosyal güvence sistemi altındaki sigortalıların çalışma hayatına katılımına ilişkin fiziksel veya ruhsal eksikliklerinin belirlenmesi olup burada amaç ilgililerin iş gücü kapasitesindeki azalmayı ölçerek, mesleki veya sosyal risk yüzünden gelir veya kazançlarındaki kesintinin telafisidir.

#### ÖLEN SİGORTALININ HAKSAHİPLERİ ÖLÜM AYLIĞI

##### Hizmet akdine tabi 4/a sigortalısı olarak çalışıyorum. Emekli Sandığından yetim aylığı alabilir miyim?

Vefat etmiş olan kişinin hizmetinin 10 yıldan fazla olması halinde hizmet akdi ile 4/a’ya tabi çalışan kız yetimlere, Emekli Sandığı Kanununa göre aylık bağlanabilir. Erkek yetimlere ise malul ve muhtaç olmaları halinde aylık bağlanır. Vefat etmiş olan kişinin hizmetinin 5 ila 10 yıl arasında olması halinde 4/a’ya tabi çalışan kız ve erkek yetimlere aylık bağlanamaz.

##### Doktora ve yüksek lisans 2. bir üniversite midir? Yoksa üniversite devamı olarak mı sayılır?

5510 sayılı Kanuna göre hak sahibi erkek çocuk, yükseköğrenime devam ettiği sürece 25 yaşına kadar aylık alabilmektedir. 2. bir üniversite okuması veya yüksek lisans, doktora yapması fark etmez.

Ancak, 5434 sayılı Kanun kapsamında yetim aylığı alanlara 25 yaşını doldurmamış olsa bile iki yıllık yüksekokul bitirdikten sonra 2. üniversiteye başlaması durumunda, doktora veya ikinci yüksek lisans yapılması durumunda aylık ödenmemekte idi. 09.01.2025 tarihli 7538 sayılı Kanun ile 5434 sayılı Kanuna göre erkek yetimlere aylık bağlanırken Yükseköğretim kurumlarında öğrenim görme halinde 25 yaşına kadar sağlanan hak sahipliği imkânının lisans, yüksek lisans ve doktora öğrenimi veya ikinci yükseköğrenim ayrımı yapılmaksızın tanınması sağlanmıştır. Bu nedenle 01.02.2025 tarihinden itibaren 25 yaşına kadar yükseköğrenim ayrımı yapılmaksızın öğrenim süresince aylık ödenmektedir.

##### Eşimden dolayı 4(b)’den (Bağ-Kur) ölüm aylığı alıyorum, 4(b)’li işe girmem halinde aylığı almaya devam edebilir miyim?

5510 sayılı Kanunun 34 üncü maddesi gereği ölüm aylığı bağlanan eşin aylığı ancak, evlenmesi halinde kesilir. Çalışması halinde kesilmez.

##### Eşimden dolayı 4(b)’den (Bağ-Kur) ölüm aylığı alıyorum, 4(c)’li işe girmem halinde aylığı almaya devam edebilir miyim?

5510 sayılı Kanunun 34 üncü maddesi gereği ölüm aylığı bağlanan eşin aylığı ancak, evlenmesi halinde kesilir. Çalışması halinde kesilmez.

##### 4(a)’dan (SSK) emekli maaşı almaktayım, oğlumdan 4(a)’dan (SSK) kalan aylığı da alabilir miyim?

Ana ve babaya aylık bağlanabilmesi için; diğer çocuklardan hak kazanılan gelir ve aylıklar hariç olmak üzere gelir ve/veya aylık bağlanmamış olması şartı aranmaktadır. Dolayısıyla kendi çalışmanızdan dolayı emekli aylığı alıyor olmanız nedeniyle çocuğunuz üzerinden aylık bağlanmaz.

##### 4(a)’dan (SSK) emekli maaşı almaktayım, oğlumdan 4(b)’den (Bağ-Kur) kalan aylığı da alabilir miyim?

Ana ve babaya aylık bağlanabilmesi için; diğer çocuklardan hak kazanılan gelir ve aylıklar hariç olmak üzere gelir ve/veya aylık bağlanmamış olması şartı aranmaktadır. Dolayısıyla kendi çalışmanızdan dolayı emekli aylığı alıyor olmanız nedeniyle çocuğunuz üzerinden aylık bağlanmaz.

##### 4(b)’den (Bağ-Kur) emekli maaşı almaktayım, oğlumdan 4(a)’dan (SSK) kalan aylığı da alabilir miyim?

Ana ve babaya aylık bağlanabilmesi için; diğer çocuklardan hak kazanılan gelir ve aylıklar hariç olmak üzere gelir ve/veya aylık bağlanmamış olması şartı aranmaktadır. Dolayısıyla kendi çalışmanızdan dolayı emekli aylığı alıyor olmanız nedeniyle çocuğunuz üzerinden aylık bağlanmaz.

##### 2008 öncesi babamdan kalan 4/a (SSK) yetim aylığı alıyorum. 2008 öncesi annemden 4/a’dan (SSK) kalan yetim aylığını da alabilir miyim?

4/a’dan (SSK) olan anne ve 4/a’dan (SSK) olan babadan ayrı ayrı ölüm aylığına hak kazanılması durumunda (506 sayılı Kanunun 92 nci maddesi gereğince) yüksek olan aylığın tamamı, düşük olan aylığın yarısı ödenir.

##### 2008 öncesi annemden dolayı 4/b’den (Bağ-Kur) yetim aylığı alıyorum. 2008 öncesi babamdan 4/b’den (Bağ-Kur) kalan yetim aylığını da alabilir miyim?

4/b’li (Bağ-kur) olan anne ve 4/b’li (Bağ-Kur) olan babadan ayrı ayrı ölüm aylığına hak kazanılması durumunda; hak sahibi 18 yaşına kadar her iki aylığı alabilir. 18 yaşından sonra ise hak sahibine yalnızca yüksek olan aylık ödenir.

##### 2008 öncesi babamdan dolayı Emekli Sandığı’ndan yetim aylığı alıyorum. 2008 öncesi annemden 4/a’dan (SSK) kalan yetim aylığını da alabilir miyim?

Emekli Sandığı iştirakçisi babadan (anneden) ve 4/a (SSK) sigortalısı anneden (babadan) ayrı ayrı ölüm aylığına hak kazanılması durumunda her iki aylık tamdan ödenir.

##### 2008 öncesi babamdan dolayı Emekli Sandığı’ndan yetim aylığı alıyorum. 2008 öncesi annemden 4/b’den (Bağ-Kur) kalan yetim aylığını da alabilir miyim?

Emekli Sandığı iştirakçisi babadan (anneden) ve 4/b (Bağ-Kur) sigortalısı anneden (babadan) ayrı ayrı ölüm aylığına hak kazanılması durumunda her iki aylık tamdan ödenir.

##### 2008 öncesi annemden 4/a’dan (SSK) kalan yetim aylığını alıyorum. 4/a’dan (SSK) emekli olmam halinde yetim aylığını almaya devam edebilir miyim?

Ölen sigortalının çocuklarına yetim aylığı bağlanabilmesi için 5510 sayılı Kanun veya yabancı bir ülke mevzuatı kapsamında çalışmamaları veya kendi sigortalılığı nedeniyle gelir veya aylık bağlanmamış olması gerekmektedir. 4/a’dan (SSK) yetim aylığı almakta iken 4/a’dan (SSK) emekli olan kişinin yetim aylığı kesilir.

##### 2008 öncesi babamdan 4/b’den (Bağ-Kur) kalan yetim aylığını alıyorum. 4/a’dan (SSK) emekli olmam halinde yetim aylığı almaya devam eder miyim?

4/b’den (Bağ-Kur) yetim aylığı almakta iken 4/a’dan (SSK) emekli olan kişinin yetim aylığı kesilir.

##### 2008 öncesi annemden Emekli Sandığı’ndan kalan yetim aylığını alıyorum. 4/a’dan (SSK) emekli olmam halinde yetim aylığını almaya devam edebilir miyim?

5434 sayılı Kanuna göre yetim aylığı almakta iken 4/a’dan (SSK) emekli aylığı alan hak sahibinin yetim aylığı kesilmez.

##### 2008’den sonra eşimden 4(c)’den (Emekli Sandığı) kalan dul aylığı almaktayım. 2008’den sonra 4(b)’den emekli olmam halinde dul aylığı almaya devam edebilir miyim?

5510 sayılı Kanunun 54. maddesine göre her iki aylığın ödenmesine devam edilir.

##### 2008 öncesi annemden 4/a’dan (SSK) kalan yetim aylığını alıyorum. Emekli Sandığı’ndan emekli olmam halinde yetim aylığını almaya devam edebilir miyim?

Ölen sigortalının çocuklarına yetim aylığı bağlanabilmesi için Kanun veya yabancı bir ülke mevzuatı kapsamında çalışmamaları veya kendi sigortalılığı nedeniyle gelir veya aylık bağlanmamış olması gerekmektedir. 4/a’dan (SSK) yetim aylığı almakta iken Emekli Sandığı’ndan emekli olan kişinin yetim aylığı kesilir.

##### 2008 öncesi annemden 4/b’den (Bağ-Kur) kalan yetim aylığını alıyorum. Emekli Sandığı’ndan emekli olmam halinde yetim aylığını almaya devam edebilir miyim?

4/b’den (Bağ-Kur) yetim aylığı almakta iken Emekli Sandığından emekli olan kişinin yetim aylığı kesilir.

##### 2008 öncesi annemden 4/a’dan (SSK) kalan yetim aylığını alıyorum. 2008 sonrası babamdan 4(a)’dan (SSK) kalan yetim aylığını alabilir miyim?

5510 sayılı Kanunun 54 üncü maddesine göre, ana ve babasından ayrı ayrı aylığa hak kazanan çocuklara, her iki aylığın ödemesi yapılır. Ancak, yüksek olan aylık tamdan, düşük olan aylık yarımdan ödenir.

##### 2008 öncesi annemden 4/a’dan (SSK) kalan yetim aylığını alıyorum. 2008 sonrası babamdan 4/b’den (Bağ-Kur) kalan yetim aylığını alabilir miyim?

Ölen sigortalıların aylık bağlama statüleri farklı olduğundan her iki aylık da tamdan ödenir.

##### 2008 öncesi annemden 4/a’dan (SSK) kalan yetim aylığını alıyorum. 2008 sonrası babamdan 4(c)’den (Emekli Sandığı) kalan yetim aylığını alabilir miyim?

Ölen sigortalıların aylık bağlama statüleri farklı olduğundan her iki aylık da tamdan ödenir.

##### 2008’den önce annemden 4/b’den (Bağ-Kur) kalan yetim maaşını alıyorum. 2008 sonrası babamdan 4/b’den (Bağ-Kur) kalan yetim aylığını alabilir miyim?

Ölen sigortalıların aylık bağlama statüleri aynı olduğundan 54 üncü madde hükümlerine göre değerlendirme yapılarak yüksek olanı tamdan, az olanı yarımdan ödenir.

##### 2008’den önce annemden 4/b’den (Bağ-Kur) kalan yetim maaşını alıyorum. 2008 sonrası babamdan 4(c)’den (Emekli Sandığı) kalan yetim aylığını alabilir miyim?

Ölen sigortalıların aylık bağlama statüleri farklı olduğundan her iki aylık da tamdan ödenir.

##### 4/b’den (Bağ-Kur) emekli maaşı almaktayım, oğlumdan 4/b’den (Bağ-Kur) kalan aylığı da alabilir miyim?

Ana ve babaya aylık bağlanabilmesi için; diğer çocuklardan hak kazanılan gelir ve aylıklar hariç olmak üzere gelir ve/veya aylık bağlanmamış olması şartı aranmaktadır. Dolayısıyla kendi çalışmanızdan dolayı emekli aylığı alıyor olmanız nedeniyle çocuğunuz üzerinden aylık bağlanmaz.

##### 2008’den sonra eşimden 4(c)’den (Emekli Sandığı) kalan dul aylığı almaktayım. 2008’den sonra 4/b’den (Bağ-Kur) emekli olmam halinde dul aylığı almaya devam edebilir miyim?

5510 sayılı Kanunun 54. maddesine göre her iki aylığın ödenmesine devam edilir.

##### Eşimden dolayı 4(a)’dan (SSK) ölüm aylığı alıyorum, 4(a)’lı (SSK) işe girmem halinde aylığı almaya devam edebilir miyim?

5510 sayılı Kanunun 34 üncü maddesi gereği ölüm aylığı bağlanan eşin aylığı ancak, evlenmesi halinde kesilir. Çalışması halinde kesilmez.

##### Eşimden dolayı 4(a)’dan (SSK) ölüm aylığı alıyorum, 4/b’li (Bağ-Kur) işe girmem halinde aylığı almaya devam edebilir miyim?

5510 sayılı Kanunun 34 üncü maddesi gereği ölüm aylığı bağlanan eşin aylığı ancak, evlenmesi halinde kesilir. Çalışması halinde kesilmez.

##### Eşimden dolayı 4(a)’dan (SSK) ölüm aylığı alıyorum, 4(c)’li işe girmem halinde aylığı almaya devam edebilir miyim?

5510 sayılı Kanunun 34 üncü maddesi gereği ölüm aylığı bağlanan eşin aylığı ancak, evlenmesi halinde kesilir. Çalışması halinde kesilmez.

##### Eşimden dolayı 4(b)’dan (SSK) ölüm aylığı alıyorum, 4(a)’lı işe girmem halinde aylığı almaya devam edebilir miyim?

5510 sayılı Kanunun 34 üncü maddesi gereği ölüm aylığı bağlanan eşin aylığı ancak, evlenmesi halinde kesilir. Çalışması halinde kesilmez.

##### 2008 öncesi eşinden dolayı dul 4/a’dan (SSK) dul aylığı alıyorum. 2008’den sonra 4/a’dan (SSK) emekli olmam halinde dul aylığını almaya devam edebilir miyim?

5510 sayılı Kanunun 54 üncü maddesine göre değerlendirme yapılarak, her iki aylığı da tamdan ödenir.

##### 2008 öncesi eşinden dolayı dul 4/a’dan (SSK) dul aylığı alıyorum. 2008’den sonra 4/c’den (Emekli Sandığı) emekli olmam halinde dul aylığını almaya devam edebilir miyim?

2008 öncesi 4/a’dan (SSK) ölüm aylığı alan eş, 2008 sonrası Emekli Sandığından yaşlılık aylığı alırsa eşinden aldığı ölüm aylığı ödenmeye devam edilir.

##### 2008 öncesi eşinden dolayı 4/a’dan (SSK) dul aylığı alıyorum. 2008’den sonra 4/b’den (Bağ-Kur) emekli olmam halinde dul aylığını almaya devam edebilir miyim?

2008 öncesi 4/a’dan (SSK) ölüm aylığı alan eş, 2008 sonrası 4/b’den (Bağ-Kur) yaşlılık aylığı alırsa eşinden aldığı ölüm aylığı ödenmeye devam edilir.

##### 2008’den sonra eşimden 4(a)’dan (SSK) kalan dul aylığı almaktayım. 2008’den sonra 4(a)’dan (SSK) emekli olmam halinde dul aylığı almaya devam edebilir miyim?

5510 sayılı Kanunun 54. maddesine göre her iki aylığın ödenmesine devam edilir.

##### 2008’den sonra eşimden 4(a)’dan (SSK) kalan dul aylığı almaktayım. 2008’den sonra 4/b’den (Bağ-Kur) emekli olmam halinde dul aylığı almaya devam edebilir miyim?

5510 sayılı Kanunun 54. maddesine göre her iki aylığın ödenmesine devam edilir.

##### 2008’den sonra eşimden 4(a)’dan (SSK) kalan dul aylığı almaktayım. 2008’den sonra 4(c)’den (Emekli Sandığı) emekli olmam halinde dul aylığı almaya devam edebilir miyim?

5510 sayılı Kanunun 54. maddesine göre her iki aylığın ödenmesine devam edilir.

##### 2008’den sonra eşimden 4(b)’den (Bağ-Kur) kalan dul aylığı almaktayım. 2008’den sonra 4(b)’den emekli olmam halinde dul aylığı almaya devam edebilir miyim?

5510 sayılı Kanunun 54. maddesine göre her iki aylığın ödenmesine devam edilir.

##### 2008’den sonra eşimden 4(b)’den (Bağ-Kur) kalan dul aylığı almaktayım. 2008’den sonra 4(a)’dan emekli olmam halinde dul aylığı almaya devam edebilir miyim?

5510 sayılı Kanunun 54. maddesine göre her iki aylığın ödenmesine devam edilir.

##### 2008’den sonra eşimden 4(b)’den (Bağ-Kur) kalan dul aylığı almaktayım. 2008’den sonra 4(c)’den emekli olmam halinde dul aylığı almaya devam edebilir miyim?

5510 sayılı Kanunun 54. maddesine göre her iki aylığın ödenmesine devam edilir.

##### Dul ve Yetim Aylığı tutarı en düşük ne kadardır?

5510 sayılı Kanuna ve 5434 sayılı Kanuna göre ödenen alt sınır tutarı farklıdır.

5510 sayılı Kanununun ek 19'uncu maddesinde yapılan düzenleme ile 5510 sayılı Kanun veya bu Kanunla yürürlükten kaldırılan ilgili kanun hükümlerine göre malullük ve yaşlılık sigortasından ödenen aylıklar ve aylıklar ile birlikte her ay itibarıyla yapılan ödemeler toplamının dosya bazında, 5454 sayılı Kanunun 1'inci maddesi uyarınca yapılacak ek ödeme dahil 20.000,00 TL'den az olamayacağı, ölüm sigortasından yapılan ödemeler toplamının ise bu tutarın hak sahiplerinin hisseleri oranı esas alınarak tespit olunacak tutarından az olamayacağı ve düzenlemenin 2025/Temmuz ödeme döneminden itibaren yürürlüğe gireceği öngörülmüştür.

Öte yandan, 5434 sayılı Kanunun ek 19 uncu maddesi uyarınca, emekli, adi malullük ve vazife malullüğü aylıklarının ödenmesinde alt sınırı aylığı uygulanmakta olup, söz konusu aylıklar bu Kanuna bağlı gösterge tablosunun 14 üncü derecesinin 2 nci kademesi üzerinden 30 fiili hizmet yılı için hesaplanacak emekli aylığı olarak belirlenmiştir.

Dul ve yetimlere ödenecek aylıklar ise hesaplanan emekli aylığı alt sınır tutarının;

 a) Dul ve yetim sayısı 3 ve daha fazla ise tamamından,
b) Dul ve yetim sayısı 2 kişi ise %90’ından,
c) Dul ve yetim sayısı l kişi ise %80’inden, az olamamaktadır.

Buna göre 01/01/2026-30/06/2026 tarihleri arasında dul ve yetimlere aylık ödenirken hak sahibi sayısı bir kişi ise 20.089,63 TL'den, hak sahibi sayısı iki kişi ise toplam 22.600,83 TL'den, hak sahibi sayısı üç kişi ise toplam 25.112,04 TL'den az aylık ödenmemektedir. Ayrıca, bu tutarlara 5454 sayılı Kanun gereğince ve 5434 sayılı Kanunun ek 86 ncı maddesi uyarınca ek ödeme ilave edilmektedir. Bu kapsamda da en düşük aylık tutarı ek ödemeler dahil 27.772,31 TL dir. Söz konusu tutar hak sahiplerine yukarıdaki oranlar esas alınarak ödenmektedir.

##### Bayram İkramiyesi Nedir?

Bayram ikramiyesi, Ramazan ve Kurban Bayramları öncesinde emeklilere ve Kurumumuzdan ilgili mevzuat kapsamında gelir veya aylık alan hak sahiplerine yapılan ödemedir.

##### Bayram İkramiyesi Kimlere Ödenir?

Bayramın içinde bulunduğu ayda Kurumumuzdan emekli aylığı, yaşlılık aylığı, vazife malullüğü aylığı, malullük aylığı, ölüm aylığı ile sürekli iş göremezlik geliri ve ölüm geliri alanlara ödenir.

Ayrıca Kurumdan aylık alan; şehit yakınları, gaziler, muharip gaziler, güvenlik korucuları, şampiyon sporcular ve terörden zarar gören sivil vatandaşlar ile bu kişilerin hak sahiplerine bayram ikramiyesi ödenir.

##### Bayram İkramiyesi Tutarı Ne Kadardır?

Ramazan ve Kurban Bayramlarından önce ödenecek bayram ikramiyesi tutarı 4.000’er TL’dir.

##### Bayram İkramiyesi için nereye başvuru yapılır?

Bayram ikramiyesi başvuru şartı olmaksızın gelir aylık almakta olduğunuz banka hesabınıza yatırılmaktadır.

##### Birden fazla dosyadan gelir ve/veya aylık alanların Bayram İkramiyesi ödemesinde hangi dosya esas alınır?

Birden fazla dosyadan gelir ve/veya aylık alan emekli ve hak sahiplerine en fazla ödemeye imkân veren dosya üzerinden ödeme yapılır.

##### Dul ve Yetim Aylığı Alanlara Bayram İkramiyesi Ödemesi Nasıl Yapılır?

Vefat eden sigortalılarımızdan dolayı gelir ve/veya aylık almakta olan hak sahiplerinin bayram ikramiyesi ödemesi hak sahiplerinin hisseleri oranında ödenir.

Örneğin; eşinin vefat etmesi nedeniyle % 50 hisse oranı ile eşe, % 25 hisse oranı ile yetim çocuğa ölüm aylığı ödenmesi halinde; 4.000 TL tutarındaki bayram ikramiyesi hak sahiplerine hissesi oranı esas alınarak ödeneceğinden, eşe 2.000 TL, yetim çocuğa ise 1.000 TL tutarında bayram ikramiyesi ödemesi yapılır.

Örneğin; meslekte kazanma gücü kayıp oranı % 25 olması nedeniyle sürekli iş göremezlik geliri almakta olanlara, 4.000 TLnin % 25i oranında yani 1000 TL tutarında bayram ikramiyesi ödenir. Bayram İkramiyelerinden herhangi bir kesinti yapılamaz.

#### ÖLEN SİGORTALININ HAKSAHİPLERİ ÖLÜM GELİRİ

##### İş kazası veya meslek hastalığı sonucu vefat eden sigortalın hak sahiplerine ölüm geliri bağlama şartları nelerdir?

Ölüm geliri; sigortalının sürekli iş göremezlik geliri almakta iken ya da iş kazası veya meslek hastalığı sonucu hayatını kaybetmesi sonucu sigortalının hak sahiplerine bağlanan gelirdir. Ölen sigortalıların hak sahiplerine ölüm geliri bağlanması için sigortalılık süresi, yaş veya prim ödeme gün sayısı gibi koşullar bulunmamaktadır. Kişi sigortalı olarak ilk defa çalışmaya başladığı gün iş kazası veya meslek hastalığı sonucu hayatını kaybettiği takdirde bile, hak sahiplerine ölüm geliri bağlanmaktadır.

##### Eşim 2006 yılında iş kazası geçirdi, sürekli iş göremezlik geliri alırken vefat etti. 2007 yılında yaptığım ölüm geliri başvurusu reddedildi. Yeniden başvursam gelir bağlanır mı?

Sosyal Sigorta İşlemleri Yönetmeliğine 5/12/2017 tarihinde eklenen geçici 36 ncı madde ile, iş kazası ve meslek hastalığı sonucu meslekte kazanma gücünü % 50 oranının altına kaybetmesi nedeniyle sürekli iş göremezlik geliri bağlanmış iken 5510 sayılı Kanunun yürürlük tarihinden önce ölen sigortalıların, ölümünün geçirdiği iş kazası veya tutulduğu meslek hastalığına bağlı olmaması nedeniyle gelir bağlanmamış hak sahiplerine ölüm geliri bağlanması imkanı getirilmiştir.

Bu kapsamda, hak sahiplerinin 5/12/2017 tarihinden sonra söz konusu haktan yararlanmak için sosyal güvenlik il müdürlüklerine talepte bulunmaları durumunda gelir bağlama işlemleri sonuçlandırılmaktadır.

##### Kendi sigortalılığım kapsamında yaşlılık aylığı alıyorum. Ölen eşimden dolayı ölüm gelirine başvursam gelir bağlanır mı?

5510 sayılı Kanuna göre bu aylık ve gelirlerden yüksek olanın tamamı düşük olanın yarısı ödenir.

##### Yakalandığı meslek hastalığı nedeniyle vefat eden babamdan dolayı ölüm aylığı ve geliri talebinde bulunsam hangisi bağlanır?

Hem aylık hem gelir bağlanır. Yüksek olanın tamamı düşük olanın yarısı ödenir.

##### Geçirdiğim iş kazası nedeniyle sürekli iş göremezlik geliri alıyorum. Eşim iş kazası sonucu vefat etti. Talepte bulunsam vefat eden eşimden dolayı ölüm geliri bağlanır mı?

5510 sayılı Kanuna göre sürekli iş göremezlik geliri ile birlikte ölen eşinden dolayı da gelire hak kazanan eşe her iki geliri bağlanır.

#### ÖLEN SİGORTALININ HAKSAHİPLERİ CENAZE ÖDENEĞİ

##### Emekli Sandığı emeklisiyim. Bakmakla yükümlü olduğum Annem/babam vefat etti. Ölüm yardımı alabilir miyim?

Bakmakla yükümlü olunan kişilerin vefat etmesi halinde ölüm yardımı ödemesi yapılamamaktadır.

##### Emekli Sandığından emekli olan komşumun cenazesini ben kaldırdım, ölüm yardımı alabilir miyim?

Vefat eden kişinin eşi, çocukları, anne, babası ve kardeşlerinin hayatta bulunmaması şartı ile ve cenazenin sizin tarafınızdan kaldırıldığına dair muhtarlıktan alacağınız belge ve harcamalara ilişkin faturaların aslı ile birlikte Kamu Görevlileri Ödemeler Daire Başkanlığına müracaat etmeniz gerekmektedir.

##### Emekli Sandığından dul ve yetim aylığı alan kişilerin vefatı halinde ölüm yardımı ödenir mi?

Dul ve yetim aylığı alan kişilerin vefatı halinde ölüm yardımı ödenmez.

##### Babam 4/1-(a) (SSK) kapsamında yaşlılık aylığı alırken vefat etti. Cenaze ödeneği alabilir miyim?

Kurumumuzdan sürekli iş göremezlik geliri, malullük ve yaşlılık aylığı alırken vefat eden sigortalıların hak sahiplerine cenaze ödeneği ödenmektedir.

##### Babam 4/1-(b) (Bağ-Kur) kapsamında malullük aylığı alırken vefat etti. Cenaze ödeneği alabilir miyim?

Kurumumuzdan sürekli iş göremezlik geliri, malullük ve yaşlılık aylığı alırken vefat eden sigortalıların hak sahiplerine cenaze ödeneği ödenmektedir.

##### 4/1-(a) (SSK) 4/1-(b) (Bağ-Kur) kapsamındaki sigortalıların cenaze ödeneği miktarı ne kadardır?

4/1-(a) (SSK) 4/1-(b) (Bağ-Kur) kapsamındaki sigortalılar için 2026 yılı için cenaze ödeneği miktarı 6.398,00 TL’dir

##### 5434 Sayılı Emekli Sandığı Kanununa tabi sigortalıların cenaze ödeneği ne kadardır?

5434 Sayılı Emekli Sandığı Kanununa tabi sigortalıların cenaze ödeneği kişinin emekli aylığından az olmamak üzere (makam, temsil ve görev tazminatı gibi tazminatlar hariç) 01.01.2026-30.06.2026 dönemi için 26.369,55 TL'dir.

#### İŞ KAZASI

##### İş kazası ve meslek hastalığı hükümleri hangi sigortalılar hakkında uygulanır?

*Hizmet akdi ile çalışanlar (4/a)

*Kendi adına ve hesabına bağımsız çalışanlar ile köy ve mahalle muhtarları (4/b)

*Ceza İnfaz Kurumları ile Tutukevlerinde çalışanlar

*Aday çırak, çırak ve stajyerler,

*Harp Malulleri ile Vazife Malullüğü aylığı bağlanmış malullerden Kanunun 4 üncü maddesinin birinci fıkrasının (a) ve (b) bentleri kapsamında çalışanlar

*Türkiye İş Kurumu kursiyerleri

*Sosyal güvenlik sözleşmesi olmayan ülkelerde iş üstlenen işverenlerce yurt dışındaki işyerlerinde çalıştırılmak üzere götürülen Türk işçileri

*İntörn öğrenciler

*Tarım ve orman işlerinde hizmet akdiyle süreksiz olarak çalışan sigortalılar

*Ek 9 uncu maddede belirtilen şartlarda ev hizmetlerinde çalışan sigortalılar

##### Şehir içi toplu taşıma araçlarında 10 günden az çalışanlar hakkında iş kazası ve meslek hastalığı hükümleri uygulanır mı?

Kanunun Ek 6 ncı maddesi kapsamında belirtilen bu kişiler hakkında kısa vadeli sigorta hükümleri uygulanmaz.

##### Bir Olayın İş Kazası Sayılabilmesi için Hangi Unsurları Taşıması Gerekmektedir?

*Kazayı geçiren kişinin sigortalı olması,

*Kaza sonucu bedence veya ruhça özre uğraması,

*Kaza ile sonuç arasında uygun bir illiyet bağının bulunması,

şartlarının bir arada bulunması ile birlikte, olayın Kanunun 13 üncü maddesinde sayılan hallerden birinde meydana gelmesi gerekmektedir.

##### Bir işveren, yanında çalışan işçinin geçirdiği iş kazasının nereye ve kaç gün içinde bildirilmesi gerekir?

Kazanın olduğu yerdeki yetkili kolluk kuvvetlerine derhal, Kuruma da kazadan sonraki üç işgünü içinde bildirmesi gerekir.

##### İşverenin kontrolü dışındaki meydana gelen iş kazalarının bildirimi nereye ve kaç gün içerisinde yapılması gerekmektedir?

İş kazasının işverenin kontrolü dışındaki yerlerde meydana gelmesi halinde, iş kazasının öğrenildiği tarihten itibaren 3 iş günü içinde işyerinin bağlı bulunduğu Sosyal Güvenlik İl Müdürlüklerine/Sosyal Güvenlik Merkezlerine bildirilmesi gerekmektedir.

##### Kendi adına ve hesabına bağımsız çalışan sigortalının geçirdiği iş kazasının nereye ve kaç gün içinde bildirilmesi gerekir?

Kazanın meydana geldiği tarihten itibaren bir aylık süreyi geçmemek şartıyla, bildirim yapmaya engel halin ortadan kalktığı günü takip eden günden başlanarak kendisi tarafından üç işgünü içerisinde Kuruma bildirilmesi gerekmektedir.

##### Tarım veya orman işlerinde hizmet akdiyle süreksiz olarak çalışan sigortalının iş kazası yardımlarından yararlanması için aranan özel bir şart var mı?

5510 sayılı Kanunun Ek 5 inci maddesine göre tarım veya orman işlerinde hizmet akdiyle süreksiz olarak çalışan sigortalıların, iş kazası ve meslek hastalığı sigorta kollarından sağlanan yardımlardan yararlanabilmeleri için iş kazasının olduğu tarihten en az on gün önce tescil edilmiş olmaları ve sigortalılıklarının sona ermemiş olması, iş kazası veya meslek hastalığından dolayı geçici iş göremezlik ödeneği ödenmesi için prim ve prime ilişkin her türlü borçlarının ödenmiş olması gerekmektedir.

##### İş kazası bildirimi nasıl yapılır?

Meydana gelen iş kazasının işveren tarafından Kuruma e-Bildirim programı üzerinden bildirilmesi gerekmektedir. Elektronik İş Kazası ve Meslek Hastalığı Bildirim Formuna https://uyg.sgk.gov.tr/IsvBildirimFormu/gooKullaniciLogin.do linkinden ulaşılabilecektir.

Ancak, bilgi işlem altyapısında meydana gelen arızalar ya da elektronik erişimin sağlanamaması, e-Bildirge şifresi alınamaması gibi nedenlerle, bildirimin elektronik ortamda yapılamaması durumunda, işverenlerce veya sigortalılarca kâğıt ortamında İş Kazası Meslek Hastalığı Bildirim Formu veya aynı bilgileri taşıyan dilekçe ile yasal süresinde Kuruma yapılması halinde bildirim geçerli sayılacaktır.

##### İşverenin yanında çalışan işçinin geçirdiği iş kazasını bildirme yükümlülüğü var mı?

İş kazasının, işveren tarafından Kuruma bildirilmemesi halinde, bildirim tarihine kadar geçen süre için sigortalıya ödenecek geçici iş göremezlik ödeneği, Kurumca işverenden tahsil edilir. Ayrıca 6331 sayılı Kanunun 26 ncı maddesine göre söz konusu yükümlülüklerini yerine getirmeyen işverenlere işyerinde çalışan sigortalı sayısına ve işyerinin tehlike sınıfına göre farklılaştırılmış idari para cezası uygulanacağı öngörülmüştür.

##### İşveren tarafından iş kazası bildiriminin süresi içinde yapılmaması durumunda işçi hak kaybına uğrar mı?

İş kazasının işveren tarafından bildirilmemesi veya geç bildirilmesi sigortalının iş kazası sigortasından kaynaklanan yardımlardan faydalanmasına engel değildir.

##### Kendi adına ve hesabına bağımsız çalışan sigortalının iş kazası bildiriminin süresi içinde yapılmaması durumunda hak kaybı olur mu?

Bildirim tarihine kadar geçen süre için geçici iş göremezlik ödeneği kendilerine ödenmeyecek, sadece bildirim tarihinden sonraki sürelere ait geçici iş göremezlik ödeneği ödenecektir. Ancak bildirim tarihinden önceki süreler için ödenen ödenekler varsa sigortalıdan Kanunun 96 ncı maddesi hükmü gereği tahsil edilecektir.

##### İş kazası bildiriminin yapılmaması durumunda idari para cezası uygulanır mı?

6331 sayılı Kanunun 14 üncü maddesinde;

*İşveren, iş kazalarını kazadan sonraki üç iş günü,

*Sağlık hizmet sunucuları kendilerine intikal eden iş kazalarını en geç on gün içinde Kurumumuza bildirmekle yükümlü kılınmış, anılan Kanunun 26 ncı maddesinde söz konusu yükümlülüklerini yerine getirmeyenlere idari para cezası uygulanacağı öngörülmüş, uygulanacak idari para cezası miktarı da işyerinde çalışan sigortalı sayısına ve işyerinin tehlike sınıfına göre farklılaştırılmıştır.

Söz konusu idari para cezaları, her takvim yılı başından geçerli olmak üzere yeniden değerleme oranında artırılarak uygulanmaktadır.

##### İşe başladığı gün iş kazası geçiren sigortalıya istirahatli bırakıldığı günler için geçici iş göremezlik ödeneği ödenebilir mi?

Geçirilen kazanın Kurumumuzca iş kazası kabul edilmesi halinde, sigortalının istirahatli kaldığı günler için Kurumumuzdan geçici iş göremezlik ödeneği alması mümkün bulunmaktadır.

##### İş kazasının veya meslek hastalığının işverenin kastı ya da kusuru ile meydana gelmesi durumunda işverene yaptırım var mıdır?

İş kazası veya meslek hastalığı, işverenin kastı veya sigortalıların sağlığını koruma ve iş güvenliği mevzuatına aykırı bir hareketi sonucu meydana gelmişse, Kurumca sigortalıya veya hak sahiplerine bu Kanun gereğince yapılan veya ileride yapılması gereken ödemeler ile bağlanan gelirin başladığı tarihteki ilk peşin sermaye değeri toplamı, sigortalı veya hak sahiplerinin işverenden isteyebilecekleri tutarlarla sınırlı olmak üzere, Kurumca kusuru oranında işverene ödettirilir.

##### İş kazası ya da meslek hastalığı raporlarında prim gün sayısı şartı aranır mı?

Sigortalılara iş kazası veya meslek hastalığı nedeniyle iş göremedikleri sürece prim ödeme gün sayısı şartı aranmaksızın ilk günden itibaren her gün için geçici iş göremezlik ödeneği ödenir. Ancak tarım veya orman işlerinde hizmet akdiyle süreksiz olarak çalıştırılan sigortalıların, iş kazası ve meslek hastalığı sigorta kollarından sağlanan yardımlardan yararlanabilmeleri için; iş kazasının olduğu tarihten itibaren en az 10 gün önce tescil edilmiş olmaları, prim ve prime ilişkin her türlü borçlarının ödenmiş olması ve sigortalılıklarının sona ermemiş olması gerekmektedir. Bu kapsamdaki sigortalıya, tescil edildiği tarihten itibaren sonraki 10 gün içinde (onuncu gün dahil) iş kazası geçirmesi halinde geçici iş göremezlik ödeneği verilmeyecektir.

##### İş kazası ve meslek hastalığından sağlanan haklar nelerdir?

İş kazası veya meslek hastalığı sigortasından sağlanan haklar şunlardır:

*Sigortalıya, geçici iş göremezlik süresince günlük geçici iş göremezlik ödeneği verilmesi.

*Sigortalıya sürekli iş göremezlik geliri bağlanması.

*İş kazası veya meslek hastalığı sonucu ölen sigortalının hak sahiplerine gelir bağlanması.

*Gelir bağlanmış olan kız çocuklarına evlenme ödeneği verilmesi.

*İş kazası ve meslek hastalığı sonucu ölen sigortalı için cenaze ödeneği verilmesi.

#### MESLEK HASTALIĞI

##### Meslek hastalığı nedir?

Sigortalının çalıştığı veya yaptığı işin niteliğinden dolayı tekrarlanan bir sebeple veya işin yürütüm şartları yüzünden uğradığı geçici veya sürekli hastalık, bedensel veya ruhsal engellilik halleridir.

##### Meslek hastalığı sigortası?

Meslek hastalığına yakalandığı Kurum Sağlık Kurulunca tespit edilen sigortalılarımıza sosyal güvence sağlayan sigorta türüdür. Bu kapsamda sigortalılarımıza sağlanan haklar; geçici iş göremezlik ödeneği ve sürekli iş göremezlik geliridir.

##### Bir olayın Meslek Hastalığı Sayılabilmesi için Hangi Unsurları Taşıması Gerekmektedir?

Bir hastalık veya engellilik halinin meslek hastalığı sayılabilmesi için;

-Sigortalı olunması

- Yürütülen işin sonucu ortaya çıkması

-Meslek Hastalığının Kurum Sağlık Kurulunca tespit edilmesi unsurlarının bir arada bulunması gerekmektedir.

##### Meslek hastalığının tespiti nasıl yapılır?

Sigortalının çalıştığı işten dolayı meslek hastalığına tutulduğu;

*Kurumca yetkilendirilen sağlık hizmet sunucuları tarafından usulüne uygun olarak düzenlenen sağlık kurulu raporu ve bu raporun dayanağı diğer tıbbi belgelerin,

*Kurum tarafından gerekli görülmesi hallerinde işyerindeki çalışma şartlarını ve buna bağlı tıbbi sonuçlarını ortaya koyan denetim raporları ve gerekli diğer belgelerin,

Kurum Sağlık Kurulunca incelenmesiyle tespit edilir.

##### Hangi hastalıklar meslek hastalığı kapsamında değerlendirilir?

Sigortalının çalıştığı veya yaptığı işin niteliğinden dolayı tekrarlanan bir sebeple veya işin yürütüm şartları yüzünden uğradığı geçici veya sürekli hastalıklar bu kapsamda değerlendirilir.

Örneğin; kömür madenlerinde çalışan sigortalıların tutuldukları “Pnömokonyoz” ve “Antrekozis, mermer ocakları veya kot taşlama işyerlerinde çalışanların tutuldukları “Silikozis”, tütün işletmelerinde çalışan sigortalıların yakalandıkları “Tabakozis” gibi hastalıklar, işin niteliğine göre tekrarlanan bir sebeple meydana gelen tipik meslek hastalıklarından olduğu gibi, sıtma ile mücadele işlerinde çalışan sigortalıların bataklıkların kurutulması işinde çalıştıkları sırada yakalandıkları “Sıtma” hastalığı veya hayvanlarla ilgili işlerde çalışanların yakalandıkları “Şarbon” hastalığı, vb. hastalıklar da, işin yürütüm şartları yüzünden meydana gelen, meslek hastalıklarından sayılmaktadır.

##### Bir işveren yanında çalışan işçinin tutulduğu meslek hastalığının nereye ve kaç gün içinde bildirilmesi gerekir?

Kanunun 4 üncü maddesinin birinci fıkrasının (a) bendi ile 5 inci maddesinin (a), (b), (c) (e) ve (g) bentlerinde sayılan sigortalılar, Ek 5 Tarım ve orman işlerinde hizmet akdiyle süreksiz çalışan sigortalılar, Ek 9 uncu maddesinde belirtilen şartlarda ev hizmetlerinde çalışan sigortalılar ve 2547 sayılı Kanun kapsamında görev yapan intörn öğrencilerin meslek hastalığına yakalanmaları halinde, işverenleri tarafından bu durumun öğrenildiği günden başlayarak üç iş günü içerisinde sosyal güvenlik il müdürlüğü/sosyal güvenlik merkezlerine elektronik ortamda e-Bildirim programından bildirim yapılacaktır.

##### Kendi adına ve hesabına bağımsız çalışan sigortalının tutulduğu meslek hastalığının nereye ve kaç gün içinde bildirilmesi gerekir?

Kanunun 4 üncü maddesinin birinci fıkrasının (b) bendi kapsamındaki sigortalıların meslek hastalığına yakalanması halinde ise, ünitelerce meslek hastalığına tutulduklarının kendilerine bildirilmesi ve İş Kazası ve Meslek Hastalığı Bildirim Formu ile meslek hastalığı bildiriminde bulunması için yazılı tebligat gönderilecek, bu tebligatın sigortalıya tebliğ edildiği tarih itibariyle üç iş günü içinde kendilerince sosyal güvenlik il müdürlüğüne/sosyal güvenlik merkezlerine bildirim yapılacaktır.

##### Tarım veya orman işlerinde hizmet akdiyle süreksiz olarak çalışan sigortalının meslek hastalığı yardımlarından yararlanması için aranan özel bir şart var mı?

Prim ve prime ilişkin her türlü borçlarının ödenmiş olması gerekmektedir.

##### Meslek hastalığı bildirimi nasıl yapılır?

Söz konusu bildirim, 4 üncü maddenin birinci fıkrasının (a) bendi kapsamındaki sigortalılar için işverenlerince, (b) bendi kapsamındaki sigortalılar için ise kendilerince e-Bildirim programı işveren sicil numarası ve e-Bildirge şifresi olmayan 4-1/(b) sigortalıları, Kanunun 5 inci maddesinde belirtilen sigortalılardan E-Bildirim sistemini kullanamayan işverenleri ile Ek-5 ve Ek-9 uncu maddesine tabi çalışan sigortalılar tarafından kâğıt ortamında doğrudan ya da posta yoluyla da ilgili üniteye veya Kuruma gönderilebilecektir.

Bilgi işlem altyapısında çeşitli nedenlerle meydana gelen arızalar ya da elektronik erişimin sağlanamaması nedeniyle söz konusu bildirimin elektronik ortamda yapılamaması durumunda işverenlerce kâğıt ortamında Genelge ekinde yer alan (Ek-7) formu ya da aynı bilgileri taşıyan dilekçe ile ve yasal sürede Kuruma yapılması halinde bildirim geçerli sayılacaktır.

Dilekçe ile yapılan bildirimde sigortalının T.C. kimlik ve sigorta sicil numarası, adı ve soyadı, doğum tarihi, işyerinde yaptığı iş, işyerinde çalışmaya başladığı tarih, meslek hastalığının vuku bulduğu yer, çalışılan zaman aralığı, gösterilen tanıkların ad ve soyadları, işyerinin adresi, işverenin adı, soyadı, unvanı, ikametgâh adres bilgileri, şirket merkezi bilgileri ile imzalarının da bulunması gerekmektedir.

##### İşveren yanında çalışan işçinin geçirdiği tutulduğu meslek hastalığını bildirme yükümlülüğü var mı?

5510 sayılı Kanunun 14(4) maddesi uyarınca, 4/1(a) ve 5 inci madde kapsamında bulunan sigortalısının meslek hastalığına tutulduğunu öğrenen veya bu durum kendisine bildirilen işverenin bu durumu, öğrendiği günden başlayarak üç işgünü içinde, iş kazası ve meslek hastalığı bildirgesi ile Kuruma bildirmesi zorunludur.

##### İşveren tarafından meslek hastalığı bildiriminin süresi içinde yapılmaması durumunda işçi hak kaybına uğrar mı?

İşveren tarafından meslek hastalığı bildiriminin süresi içinde yapılmaması durumunda işçi hak kaybına uğramaz, hak etmiş olduğu geçici iş göremezlik ödeneklerini de alır. Ancak bildirim yükümlülüğü yerine getirmeyen veya yazılı olarak bildirilen hususları kasten eksik ya da yanlış bildiren işverene Kurumca bu durum için yapılmış bulunan masraflar ile ödenmişse geçici iş göremezlik ödenekleri rücû edilir.

##### Kendi adına ve hesabına bağımsız çalışan sigortalının meslek hastalığı bildiriminin süresi içinde yapılmaması durumunda hak kaybı olur mu?

Bildirim yükümlülüğünü yerine getirmeyen veya yazılı olarak bildirilen hususları kasten eksik ya da yanlış bildiren 4/1(b) kapsamındaki sigortalıya, Kurumca bu durum için yapılmış bulunan masraflar ile ödenmişse geçici iş göremezlik ödenekleri rücû edilir.

##### Meslek hastalığı bildiriminin yapılmaması durumunda idari para cezası uygulanır mı?

6331 sayılı Kanunun 14. maddesi uyarınca işveren, sağlık hizmeti sunucuları veya işyeri hekimi tarafından kendisine bildirilen meslek hastalıklarını, öğrendiği tarihten itibaren üç iş günü içinde. Sosyal Güvenlik Kurumuna bildirmekle yükümlüdür.

Sağlık hizmeti sunucuları da kendilerine intikal eden iş kazalarını, yetkilendirilen sağlık hizmeti sunucuları ise meslek hastalığı tanısı koydukları vakaları en geç on gün içinde Sosyal Güvenlik Kurumuna bildirmekle yükümlüdür.

Anılan Kanunun 26 ncı maddesinde söz konusu yükümlülüklerini yerine getirmeyenlere idari para cezası uygulanacağı öngörülmüş, uygulanacak idari para cezası miktarı da işverenler açısından işyerinde çalışan sigortalı sayısına ve işyerinin tehlike sınıfına göre farklılaştırılmıştır.

Söz konusu idari para cezaları, her takvim yılı başından geçerli olmak üzere yeniden değerleme oranında artırılarak uygulanmaktadır.

#### HASTALIK HALİ

##### Hastalık hali nedir?

Kanunun 15 inci maddesinde hastalık hali, sigortalının iş kazası ve meslek hastalığı dışında kalan ve iş göremezliğine neden olan rahatsızlıklar olarak tanımlanmaktadır.

##### Hastalık sigortası kapsamında bulunan sigortalılar kimlerdir?

*4/a sigortalılık statüsüne tabii sigortalılar,

*Aday çırak, çırak ve stajyerler,

*Sosyal güvenlik sözleşmesi olmayan ülkelerde iş üstlenen işverenlerce yurt dışındaki işyerlerinde çalıştırılmak üzere götürülen Türk işçileri,

*İntörn öğrenciler,

*Ev hizmetlerinde çalışanlardan ay içinde çalışma saati süresine göre hesaplanan çalışma gün sayısı 10 gün ve daha fazla olanlar,

hastalık sigortasının kapsamında bulunmaktadır.

4/b sigortalılık statüsüne tabi sigortalılara 5510 sayılı Kanuna göre hastalık sigorta kolundan geçici iş göremezlik ödeneği verilmemektedir.

##### Kendi nam ve hesabına bağımsız çalışanlar hakkında hastalık sigortası hükümleri uygulanır mı?

Söz konusu sigortalılara hastalık sigortası hükümleri uygulanmaz.

##### Hastalık sigortasından sağlanan haklar nelerdir?

Bu sigorta kolundan hastalık haline bağlı olarak ortaya çıkan iş göremezliğin üçüncü gününden başlamak üzere her gün için geçici iş göremezlik ödeneği verilmektedir.

##### Geçici iş göremezlik ödeneğinden yararlanılması için aranan şartlar nedir?

Geçici iş göremezlik ödeneği ödenebilmesi için;

*İstirahatin başladığı tarihte sigortalılık niteliğinin sona ermemesi,

*İstirahatin başladığı tarihten önceki 1 yıl içinde en az 90 gün kısa vadeli sigorta primi bildirilmiş olması,

*Sağlık Bakanlığınca yetkilendirilen hekimler veya sağlık kurullarından istirahat raporu alınmış olması gerekmektedir.

##### Geçici iş göremezlik ödeneği hangi günden başlar?

Hastalık sigortasında geçici iş göremezlik ödeneği istirahatin üçüncü gününden başlar.

##### Geçici iş göremezlik ödeneği nasıl hesaplanır?

Günlük kazanç; iş kazasının veya doğumun olduğu tarihten, meslek hastalığı veya hastalık halinde ise iş göremezliğin başladığı tarihten önceki oniki aydaki; prime esas kazançlar toplamının, bu kazançlara esas prim ödeme gün sayısına bölünmesi suretiyle hesaplanır. Ancak, önceki oniki ay içerisinde 180 günden az kısa vadeli sigorta primi bildirilmiş olanların geçici iş göremezlik ödeneğine esas tutulacak günlük kazanç tutarı, iş göremezliğin başladığı tarihteki günlük prime esas kazanç alt sınırının iki katını geçemez.

Oniki aylık dönemde çalışmamış ve ücret almamış olan sigortalı, çalışmaya başladığı ay içinde iş kazası veya meslek hastalığı nedeniyle iş göremezliğe uğrarsa verilecek ödeneklerin veya bağlanacak gelirlerin hesabına esas günlük kazanç; çalışmaya başladığı tarih ile iş göremezliğinin başladığı tarih arasındaki sürede elde ettiği prime esas günlük kazanç toplamının, çalıştığı gün sayısına bölünmesi suretiyle; çalışmaya başladığı gün iş kazasına uğraması halinde ise aynı veya emsal işte çalışan benzeri bir sigortalının günlük kazancı esas tutulur.

##### Yatarak tedavide verilen ödenek miktarı ne kadardır?

Kanunun 17 nci maddesine göre hesaplanacak sigortalının günlük kazancının yarısıdır.

##### Ayaktan tedavide verilen ödenek miktarı ne kadardır?

Kanunun 17 nci maddesine göre hesaplanacak sigortalının günlük kazancının üçte ikisidir.

##### Geçici iş göremezlik ödeneği için nereye müracaat etmeliyim?

Geçici iş göremezlik ödeneği için herhangi bir talep şartı aranmamaktadır. Rapor bitim tarihi itibariyle ödenekler ödenmekte ve anlaşmalı bankaya veya sigortalının sistemde tanımlı bir hesabı olması durumunda banka hesabına gönderilmektedir.

##### Geçici iş göremezlik ödemeleri nereden yapılmaktadır?

E-ödenek sistemi üzerinden işlemler tamamlandıktan sonra varsa sigortalının hesap numarasına yoksa T.C. kimlik numarasına protokol imzalanmış bankaya söz konusu ödenek gönderilmekte ve ödemesi yapılmaktadır.

##### Geçici iş göremezlik ödenek miktarında indirim yapılır mı?

Sigortalının aşağıdaki sayılan nedenlerden dolayı iş kazasına veya meslek hastalığına uğraması, hastalanması, tedavi süresinin uzaması veya iş göremezliğinin artması hallerinde geçici iş göremezlik ödeneği veya sürekli iş göremezlik geliri;

*Ceza sorumluluğu olmayanlar ile kabul edilebilir bir mazereti olanlar hariç, sigortalının iş kazası, meslek hastalığı, hastalık ve analık nedeniyle hekimin bildirdiği tedbir ve tavsiyelere uymaması sonucu tedavi süresinin uzamasına veya iş göremezlik oranının artmasına, malûl kalmasına neden olması halinde, uzayan tedavi süresi veya artan iş göremezlik oranı esas alınarak dörtte birine kadarı Kurumca eksiltilir.

*Ceza sorumluluğu olmayanlar hariç, ağır kusuru yüzünden iş kazasına uğrayan, meslek hastalığına tutulan veya hastalanan sigortalının kusur derecesi esas alınarak üçte birine kadarı Kurumca eksiltilir.

*Kasdî bir hareketi yüzünden iş kazasına uğrayan, meslek hastalığına tutulan, hastalanan veya Kurumun yazılı bildirimine rağmen teklif edilen tedaviyi kabul etmeyen sigortalıya, yarısı tutarında ödenir.

*Tedavi gördüğü hekimden, tedavinin sona erdiğine ve çalışabilir olduğuna dair belge almaksızın çalışan sigortalıya geçici iş göremezlik ödeneği ödenmez, ödenmiş olanlar da yersiz yapılan ödeme tarihinden itibaren 96 ncı madde hükümlerine göre geri alınır.

##### Geçici iş göremezlik ödenek miktarında artırım yapılır mı?

Sigorta prim ve ödeneklerinin hesabına esas tutulacak günlük kazançların alt sınırında meydana gelecek değişikliklerde, yeniden tespit edilen alt sınırın altında bir günlük kazanç üzerinden ödenek almakta bulunanların veya almaya hak kazanmış veya kazanacak olanların bu ödenekleri, günlük kazançlarının alt sınırındaki değişikliklerin yürürlüğe girdiği tarihten başlayarak değiştirilmiş günlük kazançların alt sınırına göre ödenir.

#### ANALIK HALİ

##### Analık hali nedir?

Sigortalı kadının, sigortalı erkeğin sigortalı olmayan eşinin, kendi çalışmalarından dolayı gelir veya aylık alan kadının, gelir veya aylık alan erkeğin sigortalı olmayan eşinin; gebeliğin başladığı tarihten itibaren doğumdan sonraki ilk sekiz haftalık, çoğul gebelik halinde ise ilk on haftalık süreye kadar olan gebelik ve analık hali ile ilgili rahatsızlık ve engellilik halleridir.

##### Analık sigortası hükümleri kimler için uygulanır?

*4/a sigortalılık statüsüne tabii sigortalılar

*4/b sigortalılık statüsüne tabii sigortalılar

*Ceza İnfaz Kurumları ile Tutukevlerinde çalışan hükümlü ve tutuklular

*Sosyal güvenlik sözleşmesi olmayan ülkelerde iş üstlenen işverenlerce yurt dışındaki işyerlerinde çalıştırılmak üzere götürülen Türk işçileri

*Ev hizmetlerinde çalışanlardan ay içinde çalışma saati süresine göre hesaplanan çalışma gün sayısı 10 gün ve daha fazla olanlar

##### Analık sigortasından sağlanan haklar nedir?

Analık sigortasından sağlanan haklar; geçici iş göremezlik ödeneği ile emzirme ödeneğidir.

##### Geçici iş göremezlik ödeneği verilmesi için hangi şartlar aranır?

*Doğumdan önceki bir yıl içinde en az doksan gün kısa vadeli sigorta primi bildirilmiş olması,

*İstirahatli olduğu süre içinde iş yerinde çalışmamış olması, (Sigortalı kadının isteği ve hekimin onayı ile doğuma 3 hafta kalıncaya kadar çalışma durumu hariç)

*İstirahatin başladığı tarihte sigortalılık niteliğinin yitirilmemiş olması,

*Doğum olayının canlı veya ölü olarak gerçekleşmiş olması,

*Kanunun 4 üncü maddesinin birinci fıkrasının (b) bendi kapsamında sigortalı sayılanların analıkları halinde, ayrıca geçici iş göremezlik ödeneği genel sağlık sigortası dahil prim ve prime ilişkin her türlü borçlarının ödenmiş olması, gerekmektedir.

##### Şirket ortağı olan sigortalılar geçici iş göremezlik ödeneği alabilir mi?

Analık sigortasından geçici iş göremezlik ödeneği yardımından anonim şirketlerin yönetim kurulu üyesi olan ortakları, sermayesi paylara bölünmüş komandit şirketlerin komandite ortakları, diğer şirket ve donatma iştiraklerinin ise tüm ortakları yararlanamamaktadır.

##### Geçici iş göremezlik ödeneği hangi süreyle verilir?

Geçici iş göremezlik ödeneği doğumdan önceki ilk sekiz haftalık, çoğul gebelik halinde ilk on haftalık; doğumdan sonraki sürede ise ilk sekiz haftalık çalışmadığı her gün için ödenir.

##### Geçici iş göremezlik ödeneği almak için nereye müracaat etmeliyim?

Analık sigortasından geçici iş göremezlik ödeneği ödenmesi için aranan şartlar arasında talep dilekçesi verilmesi şartı bulunmamaktadır. Bu nedenle analık sigortası nedeniyle sağlık hizmet sunucuları tarafından elektronik ortamda düzenlenerek Kurum kayıtlarına intikal eden raporlar sigortalının başvurusu ve talep dilekçesi aranmaksızın süratle ödenir.

##### Geçici iş göremezlik ödemeleri nereden yapılmaktadır?

E-ödenek sistemi üzerinden işlemler tamamlandıktan sonra varsa sigortalının hesap numarasına yoksa T.C. kimlik numarasına protokol imzalanmış bankaya söz konusu ödenek gönderilmekte ve ödemesi yapılmaktadır.

##### Emzirme ödeneği nedir?

Emzirme ödeneği her bir çocuk için doğum anında yaşaması şartıyla (canlı doğum) doğum tarihinde geçerli olan ve Kurum Yönetim Kurulunca belirlenerek Bakanlık Makamınca onaylanan tarife üzerinden verilen nakdi yardımdır.

##### Emzirme ödeneği verilmesi için aranan şartlar nedir?

Emzirme ödeneği verilebilmesi için, Kanunun 4 üncü maddesinin birinci fıkrasının;

*(a) bendi kapsamında olanlar için doğumdan önceki bir yıl içinde en az 120 gün kısa vadeli sigorta kolları primi bildirilmiş olması,

*(b) bendi kapsamında olanlar için doğumdan önceki bir yıl içinde en az 120 gün kısa vadeli sigorta kolları primi yatırılmış ve genel sağlık sigortası primi dahil prim ve prime ilişkin her türlü borçlarının ödenmiş olması,

gerekmektedir.

Ayrıca emzirme ödeneğine hak kazanan sigortalılardan Kanunun 9 uncu maddesine göre sigortalılığı sona erenlerin, bu tarihten başlamak üzere üç yüz gün içinde çocukları doğarsa, sigortalı kadın veya eşi analık sigortası haklarından yararlanacak sigortalı erkeğe, doğum tarihinden önceki on beş ay içinde en az 120 gün prim ödenmiş olması şartıyla emzirme ödeneği verilebilecektir.

##### Emzirme ödeneği kimlere verilir?

Emzirme ödeneği, doğum yapması halinde sigortalı kadına veya sigortalı olmayan karısının doğum yapması halinde sigortalı erkeğe verilir. Ayrıca hizmet akdine tabi ya da kendi adına ve hesabına yaptıkları çalışmalarından dolayı gelir veya aylık alan kadına ya da gelir veya aylık alan erkeğin sigortalı olmayan eşine emzirme ödeneği ödenir.

##### Emzirme ödeneği nasıl hesaplanır ve miktarı ne kadardır?

Emzirme ödeneği her bir çocuk için doğum anında yaşaması şartıyla (canlı doğum) doğum tarihinde geçerli olan ve Kurum Yönetim Kurulunca belirlenerek Bakanlık Makamınca onaylanan tarife üzerinden verilir. 2024 yılı için ise 857 TL, 2025 yılı için 1.238,00 TL ve 2026 yılı için 1.621,00 TL olarak belirlenmiştir.

##### Aile ve Sosyal Politikalar Bakanlığından doğum yardımı alanlar emzirme ödeneğinden yararlanabilir mi?

6637 sayılı Kanuna göre doğum yardımı yapılması, 5510 sayılı Kanuna göre emzirme ödeneği verilmesine engel teşkil etmemektedir.

#### İSTEĞE BAĞLI SİGORTALILIK

##### Kısmi süreli çalışan sigortalıların, eksik sürelerini isteğe bağlı ödeyebilme imkanı var mıdır?

Kanunun 4 üncü maddesinin birinci fıkrasının (a) bendi kapsamında sigortalı olarak çalışanlardan ay içinde 30 günden az çalışan ya da tam gün çalışmaması nedeniyle ay içindeki gün sayısı 30 günden az olan sigortalılar isteğe bağlı sigortaya prim ödeyerek noksan sürelerini 30 güne tamamlayabilirler.

##### Emekli Sandığı Kanunu uyarınca, isteğe bağlı iştirakçilikte geçen sürelere ikramiye ödenecek mi?

İsteğe bağlı iştirakçi olarak geçen sürelere ikramiye ödenmeyecektir.

##### 4(b) kapsamındaki isteğe bağlı sigortalıları iş kazası geçirmeleri halinde işgöremezlik ödeneği alabilecekler mi?

İsteğe bağlı sigortalılar kısa vadeli sigorta primi ödemedikleri için kısa vadeli sigorta kolları kapsamında sayılmazlar. Bu nedenle iş göremezlik ödeneği alamazlar.

#### YURTDIŞI İŞLEMLER

##### Yurtdışı borçlanma nedir?

Türk vatandaşları ile doğumla Türk vatandaşı olup da çıkma izni almak suretiyle Türk vatandaşlığını kaybedenlerin istekleri halinde, ikili veya çok taraflı sosyal güvenlik sözleşmesi yapılmış olup olmadığına bakılmaksızın yurt dışında 18 yaşını doldurduktan sonra, Türk vatandaşı olarak geçirdikleri belirli sürelerin prim karşılığını ödeyerek, 3201 sayılı Kanun hükümlerine göre sosyal güvenlikleri bakımından değerlendirilmesidir.

##### Yurtdışında geçen hangi süreler borçlandırılır?

Borçlanma kapsamındaki süreler; yurtdışında geçen sigortalılık süreleri, bu süreler arasında veya sonunda her birinde bir yıla kadar olan işsizlik süreleri ile medeni durumlarına bakılmaksızın ev kadını olarak geçen sürelerdir.

“Sigortalılık süresi” deyiminden, borçlanma kapsamındaki sürenin bulunduğu ülke mevzuatına göre ikamet süreleri hariç, çalışılmış ya da çalışılmış süre olarak kabul edilen süreler anlaşılmalıdır.

“İşsizlik süresi” ibaresi, ilgili ülke mevzuatına göre çalışma süreleri ile bu çalışma sürelerine eş değer süreler haricinde o ülkede çalışılmadan geçen süreyi ifade eder. İşsizlik sürelerinin tamamının borçlanma kapsamında değerlendirilmesine imkân bulunmadığından sigortalılık süreleri arasında veya sonunda her birinde olmak kaydıyla bir yıla kadar olan yurtdışında geçen işsizlik süreleri borçlandırılır. İkamet süreleri ve boşta geçen süreler de bu kapsamda değerlendirilir.

Yurtdışında “ev kadını olarak geçen süreler”, medeni durumlarına bakılmaksızın kadınların, sigortalılık süreleri haricinde yurtdışında bulundukları süreleri ifade eder. Ev kadınlığı sürelerinin ve işsizlik sürelerinin borçlanılmasında Türkiye’de geçirilen süreler dikkate alınmaz.

##### Borçlanma kapsamında olmayan süreler hangileridir?

Yurtdışında 18 yaşın doldurulmasından önce, Türk vatandaşlığının kazanılmasından önce veya Türk vatandaşlığının kaybedilmesinden sonra geçen süreler borçlanma kapsamında değildir.

Ayrıca, ülkemizdeki sosyal güvenlik kanunlarına göre malullük, yaşlılık ve ölüm sigortaları kapsamında geçen sürelerle çakışan yurtdışı süreleri için de borçlanma yapılamaz. Sözleşmelere göre kısmi sözleşme aylığı alanların işsizlik ile ev kadınlığı sürelerini de borçlanma hakkı bulunmamaktadır.

##### Yurtdışı borçlanma için aranılan şartlar nelerdir?

Yurtdışı sürelerinin borçlandırılabilmesi için; borçlanma anında Türk vatandaşı olmak ya da doğumla Türk vatandaşı olup da çıkma izni almak suretiyle Türk vatandaşlığını kaybetmiş olmak, borçlanma kapsamındaki yurtdışı sürelerini belgelendirmek ve yazılı istekte bulunmak şarttır. Ölen sigortalının hak sahipleri tarafından yapılan borçlanma başvurularında hak sahibinin borçlanma talep tarihinde Türk vatandaşı olması gerekmektedir.

Türk vatandaşlığı ile birlikte yabancı ülke vatandaşlığı devam edenler de, borçlanma hakkına sahiptir.

##### Sosyal güvenlik sözleşmesi imzalanmış ülkelerde çalışanların emekliliği nasıl olur?

Ülkemizin imzaladığı ikili sosyal güvenlik sözleşmelerine göre, sözleşmeli ülkelerde sigortalı olarak çalışmış olan kişilerin bu çalışma süreleri, Türk mevzuatına göre aylığa hak kazanmada gerekmesi halinde birleştirilerek aylık bağlanmaktadır.

Bu suretle aylığa hak kazanıldığında aylık, her iki ülkede geçen çalışmalar birlikte dikkate alınarak hesaplanmakta, Akit taraflar bu şekilde hesaplanan aylığın kendi ülkesinde geçen çalışma gün sayısına tekabül eden kısmını aylık (kısmi aylık) olarak ödemektedir.

Sözleşme hükümlerine göre sigortalılar aylık taleplerini ikamet ettiği ülkedeki sigorta kurumuna yapmakta olup bu talep aynı zamanda diğer ülke kurumuna da yapılmış sayılmaktadır.

##### Yurtdışı borçlanma talep dilekçesi var mıdır, nasıl temin edilir?

Yurt Dışı Süreleri Borçlanma Talep Dilekçesi veya Zorunlu Göç Kapsamında Gelenlerin Borçlanma Talep Dilekçesi olmak üzere iki adet borçlanma talep dilekçesi vardır. Dilekçe örnekleri yurt içinde Kurum üniteleri, yurt dışında ise Çalışma ve Sosyal Güvenlik Müşavirliği ya da Ataşeliklerinden temin edilebileceği gibi, Kurumun www.sgk.gov.tr internet sitesinde “Kurumsal/Form ve Dilekçeler” bölümünden de temin edilebilir.

##### Yurt dışında bulunduğum dönemlerin tamamı için borçlanma talebinde bulundum, bir kısmının ödemesini yapmadım. Kalan kısım için tekrar borçlanma yapabilir miyim?

Yurtdışında geçen sürelerden tamamının borçlanılması diye bir zorunluluk yoktur.

Başvuru sahipleri, bu sürelerin tamamını veya istedikleri kadarlık kısmını borçlanabilir. Bu konudaki tercihin, başvuru sırasında yazılı olarak belirtilmesi gerekir.

3201 sayılı Kanuna göre tahakkuk ettirilen borç tutarı, tebliğ edildiği tarihten itibaren üç ay içerisinde ödenir. Söz konusu üç aylık süre içerisinde borcun bir kısmının ödenmesi halinde, ödenen miktar ile orantılı süre geçerli sayılır, kalan sürenin geçerli sayılması yeni bir borçlanma talebine bağlıdır.

##### Borçlanma tarihinden sonra yurtdışında geçen süreler varsa bunlar da borçlanılabilir mi?

Borçlanma başvuru tarihinden sonra yurtdışında geçen süreleri bulunanların, bu süreleri borçlanma hakları bulunmaktadır. Ancak bunun için ayrı bir başvuru gerekmektedir.

##### Yurtdışı borçlanma işlemleri Kurumun hangi biriminde yürütülmektedir?

a) Borçlanma talep tarihinde, 4/b kapsamında sigortalılığı bulunmayanlar ile faaliyeti sona ermiş olanların borçlanma işlemleri:

KPS'den tespit edilecek adresin bulunduğu ildeki

KPS'de birden fazla adres kaydının bulunması halinde tercih edilen ildeki

KPS'de adres kaydı bulunmuyor ise nüfusa kayıtlı olunan ildeki

Hem adres bilgisinin hemde nüfusa kayıtlı olunan il bilgisinin tespit edilememesi halinde müracaat edilen ildeki

SGK ünitesi tarafından sonuçlandırılacaktır.
 Borçlanma tahakkuku gerçekleştirilmiş ve müteakip borçlanma talep tarihi itibariyle 4/b kapsamında faaliyeti bulunmayanların ek borçlanma talepleri de, ilk borçlanma işlemini yapan SGK ünitesi tarafından sonuçlandırılacaktır.

b)Borçlanma talep tarihinde 4/b kapsamındaki faaliyeti devam edenlerin borçlanma işlemleri, 4/b dosyasının bulunduğu SGK ünitesi tarafından sonuçlandırılacaktır.

c)İsviçre prim transferi yapılmış sürelere ilişkin yapılacak borçlanma başvuruları EHGM Yurtdışı Sözleşmeler ve Emeklilik Daire Başkanlığı tarafından sonuçlandırılacaktır.

d)İsviçre prim transferi yapılmış sürelere ilişkin yapılacak borçlanma başvurularıyla birlikte aynı anda ev kadınlığı yada başka bir sigortalılık süresinin borçlanılmak istenmesi halinde bu borçlanma işlemleri de EHGM Yurtdışı Sözleşmeler ve Emeklilik Daire Başkanlığı tarafından sonuçlandırılacaktır.

##### Yurtdışı sürelerine ait borçlanma miktarının belirlenmesi nasıl yapılır?

Bir günlük yurt dışı borçlanması tutarı; 5510 sayılı Sosyal Sigortalar ve Genel Sağlık Sigortası Kanununun 82 nci maddesinde belirtilen prime esas asgari ve azamî günlük kazanç arasında seçilecek günlük kazancın %45'idir. Seçilen bir günlük prime esas günlük kazancın %45'i ile borçlanılmak istenen gün sayısının çarpımı sonucu toplam borçlanılan tutar hesap edilir.

Başvuru tarihi, borçlanma talebine ilişkin dilekçenin Kurum kayıtlarına geçtiği tarihtir. Ancak, taahhütlü, iadeli taahhütlü, acele posta, Alo Post ve PTT Kargo olarak gönderilen yurtdışı borçlanma taleplerinde, dilekçenin postaya verildiği tarih, başvuru tarihi olarak kabul edilir.

##### Borçlanma miktarının ödenmesinde süre var mıdır?

3201 sayılı Kanuna göre tahakkuk ettirilen borç tutarı tebliğ edildiği tarihten itibaren üç ay içerisinde ödenir. Üç aylık yasal süre içerisinde ödeme yapmayanların borçlanma başvurusu geçersiz sayılır.

##### Yurtdışı borçlanması yaptım, 3 ay içinde borcumu ödeyemedim, tekrar borçlanma yapabilir miyim?

Üç aylık yasal süresinde ödeme yapmayanların tekrardan borçlanma başvurusunda bulunmaları mümkündür. Ancak, yeni borçlanma başvurusunun yapıldığı tarihte geçerli olan kurallar üzerinden borçlanma başvurusu işleme alınır.

##### Yurtdışı borçlanması yaptım iadesini isteyebilir miyim?

Tahakkuk ettirilen borcun tamamını veya bir kısmını ödeyenlerden borçlanmalarının iptal edilmesi için başvuruda bulunanların ödedikleri borçlanma tutarının tamamı faiz uygulanmaksızın Türk Lirası olarak iade edilir.

Borçlandıkları hizmetleri ile malullük ve yaşlılık aylığı bağlanmasına hak kazanamayan sigortalılar ile ölüm aylığı bağlanamayan hak sahiplerine başvuruları halinde ödenen borçlanma tutarının tamamı faiz uygulanmaksızın Türk Lirası olarak iade edilir.

Ancak, borçlandıkları hizmetler dikkate alınarak aylık almakta olanlar borçlanma talebinden vazgeçemezler ve bunların ödedikleri borçlanma tutarı iade edilmez.

##### Borçlandırılan süreler, Türkiye’deki hangi sigortalılık statüsüne göre nasıl değerlendirilir?

Borçlanılan yurt dışı süreleri, 5510 sayılı Kanunun 4 üncü maddesinin birinci fıkrasının (b) bendi kapsamında geçmiş sigortalılık süresi olarak kabul edilerek Türkiye’deki geçmiş hizmet olarak sayılır.

##### Borçlandırılan sürelere göre aylık bağlanması için aranan şartlar nelerdir?

Borçlanılan sürelere göre malullük, yaşlılık veya emekli aylığı bağlanabilmesi için;

*Yurda kesin dönülmüş olması,

*Tahakkuk ettirilen borçtan aylık bağlanmasına yetecek gün sayısına denk gelecek tutarın ödenmesi,

*Mülga sosyal güvenlik kanunları veya 5510 sayılı Kanun hükümlerine göre aylığa hak kazanılmış olması,

*Kuruma yazılı başvuruda bulunulması şarttır.

“Kesin dönüş” ibaresi, aylık tahsis talebinde bulunanların yurtdışındaki kısa süreli çalışma olarak adlandırılan işler hariç olmak üzere çalışmalarının sona ermesini, ikamete dayalı bir sosyal sigorta ya da sosyal yardım ödeneği almamaları durumunu ifade etmektedir.

##### Bağlanan aylıkların başlama tarihi nedir?

3201 sayılı Kanuna göre borçlanılan hizmetlere göre bağlanacak aylıklar talep tarihini takip eden ay başından başlar. Sosyal güvenlik sözleşmeleri uygulanmak suretiyle kısmi aylık almakta iken yurtdışı hizmet borçlanması yapanların kısmi aylıkları;

*Borcun ödendiği tarih kesin dönüş tarihinden önce ise kesin dönüş tarihini,

*Borcun ödendiği tarih kesin dönüş tarihinden sonra ise borcun ödendiği tarihi, takip eden aybaşından itibaren, tam aylığa yükseltilir.

##### Yurtdışı borçlanma yoluyla bağlanan aylıkların kesildiği haller nelerdir?

Yurtdışı borçlanmasına istinaden bağlanan aylıklar;

*Sosyal güvenlik sözleşmesi yapılmış olup olmadığına bakılmaksızın herhangi bir ülkede kısa süreli çalışma olarak adlandırılan işler hariç olmak üzere çalışmaya, ikamete dayalı bir sosyal sigorta ya da sosyal yardım ödeneği almaya başladıkları,

*5510 sayılı Kanunun sosyal güvenlik destek primine tabi tutulmasına ilişkin hükümleri saklı kalmak kaydıyla Türkiye’de sosyal güvenlik kanunlarına göre tüm sigorta kollarına tabi olarak çalışmaya başladıkları,

tarihte kesilir.

##### Yurtdışı borçlanma yaparak aylık bağlandıktan sonra yurtdışına çıkışın kuruma bildirimi gerekli midir?

Borçlandıkları süreler dikkate alınarak malullük, yaşlılık ve ölüm aylığı bağlananlardan altı aydan daha uzun süre yurtdışında bulunmuş olanlar, yurtdışında çalışıp çalışmadıklarını ve ikamete dayalı bir sosyal sigorta ya da sosyal yardım ödeneği alıp almadıklarını gösterir belgeleri, “3201 sayılı Kanuna Göre Aylık Alanlara Mahsus Yoklama Belgesi” ile birlikte söz konusu altı aylık sürenin dolduğu tarihten sonra üç ay içinde Kuruma vermek zorundadırlar.

Altı aydan daha uzun süre yurtdışında bulundukları halde, yukarıda belirtilen belgeleri, yine yukarıda belirtilen süre içinde Kuruma vermediği tespit edilenlerin aylıkları, bildirim yapılmaksızın söz konusu belgelerin intikaline kadar durdurulur.

Bu şekilde aylıkları durdurulanların Kuruma ibraz edecekleri belgelerden ya da Kurumca yapılacak olan araştırma sonucunda, yurtdışında;

*Çalışmadıkları, ikamete dayalı bir sosyal sigorta ya da sosyal yardım ödeneği almadıkları tespit edilenlerin aylıkları, durdurulduğu tarihten geçerli olmak üzere ödenir.

*Çalıştıkları, ikamete dayalı bir sosyal sigorta ya da sosyal yardım ödeneği aldıkları tespit edilenlerin aylıkları çalışmaya başladıkları tarihten geçerli olmak üzere kesilir, yersiz yapıldığı tespit edilen ödemeler, 5510 sayılı Kanunun 96 ncı maddesi hükümlerine göre geri alınır.

##### 3201 sayılı Kanuna göre aylık alanlara mahsus yoklama belgesi nedir?

Bu belge, 3201 sayılı Kanuna göre borçlandıkları yurtdışı süreleri dikkate alınarak malullük, yaşlılık ve emekli aylığı bağlananlardan altı aydan daha uzun süre yurtdışında bulunan ya da bulunmuş olanların, yurtdışında çalışıp çalışmadıklarını ve ikamete dayalı bir sosyal sigorta ya da sosyal yardım ödeneği alıp almadıklarının tespiti amacıyla kullanılır.

Bu belgenin, söz konusu altı aylık sürenin dolduğu tarihten sonraki üç aylık süre içinde Kurumun tarafınıza aylık bağlayan ünitesine verilmesi zorunludur. Altı aydan daha uzun süre yurtdışında bulundukları halde, bu belgeyi belirtilen süre içinde Kuruma vermediği Emniyet Genel Müdürlüğünden alınacak kayıtlardan tespit edilenlerin aylıkları, bildirim yapılmaksızın söz konusu belgelerin intikaline kadar ödenmez.

##### Sosyal güvenlik sözleşmesi imzalanmamış ülkelerde çalışanların emekliliği nasıl olur?

Sosyal güvenlik sözleşmesi imzalanmayan ülkelerde geçen sürelerinde 3201 sayılı Kanuna göre borçlanılması mümkündür. Yurtdışında hizmet borçlanmasına dair süreler 5510 sayılı Kanunun 4 üncü maddesinin birinci fıkrasının (b) bendi kapsamında geçmiş sigortalılık süresi olarak kabul edilir.

##### Zorunlu göçe tabi tutulanlar yurtdışı borçlanması yapabilirler mi?

08/05/2008 tarihinde yürürlüğe giren 5754 sayılı Kanunun 79 uncu maddesi ile 3201 sayılı Kanuna eklenen geçici 6 ncı maddesine göre, sosyal güvenlik sözleşmesi imzalanmamış ülkelerden zorunlu göçe tabi tutulduktan sonra Türk vatandaşı olup Türkiye’de ikamet edenlere geldikleri ülkedeki hizmetlerini borçlanma imkanı getirilmiştir.

Söz konusu düzenleme ile getirilen borçlanma hakkından yararlanabilmek için, ilgilinin;

*01/01/1989 ile 08/05/2008 tarihleri arasında geldikleri ülke tarafından zorunlu göçe tabi tutulması,

*Zorunlu göçten sonra Türk vatandaşı olup, Türkiye’de ikamet ediyor olması,

*2022 sayılı Kanun dahil olmak üzere ülkemizdeki sosyal güvenlik kuruluşlarından gelir ve aylık almaması,

*Geldikleri ülkedeki hizmet sürelerinin belgelendirilmesi,

*Borçlanma için yazılı istekte bulunması şarttır.

Söz konusu hizmetlerini borçlanmak isteyenlerin, Zorunlu Göç Kapsamında Gelenlerin Borçlanma Talep Dilekçesi ve çalıştıkları süreleri gösteren hizmet belgesi ile sosyal güvenlik il/merkez müdürlüğüne başvurmaları gerekmektedir.

##### Yurtdışı borçlanmasında ibrazı gerekli belgelere nereden ulaşabilirim?

Yurtdışı borçlanma talep dilekçesi örnekleri yurt içinde Kurum üniteleri, yurt dışında ise Çalışma ve Sosyal Güvenlik Müşavirliği ya da Ataşeliklerinden temin edilebileceği gibi, Kurumun www.sgk.gov.tr internet sitesinde “Kurumsal/Form ve Dilekçeler” bölümünden de temin edilebilir.

##### Borçlandırılan sürelerin Türkiye’deki sigortalılık sürelerinin başlangıcına etkisi var mıdır?

*Türkiye’deki sigortalılığın başlangıç tarihinden önceki süreler borçlanılmış ise sigortalılığın başlangıç tarihi, borçlanılan gün sayısı kadar geriye götürülür.

*Türkiye’de sosyal güvenlik kuruluşlarına tabi hizmeti bulunmayanların sigortalılıklarının başlangıç tarihi, borcun tamamen ödendiği tarihten, sigortalı ölmüş ise ölüm tarihinden, borçlanılan gün sayısı kadar geriye götürülmek suretiyle tespit edilir.

*Birden fazla yurtdışı hizmet borçlanması yapılması durumunda da sigortalılık süresi başlangıcı, borcun en son ödendiği tarihten, borçlanılan toplam gün sayısı kadar geriye götürülerek belirlenir.

*Sosyal güvenlik sözleşmesi yapılmış ülkelerdeki hizmetlerini, 3201 sayılı Kanuna göre borçlananların, sözleşme yapılan ülkede ilk defa çalışmaya başladıkları tarih, ilk işe giriş tarihi olarak dikkate alınmaz. Ancak, imzalanan sosyal güvenlik sözleşmelerinde Türk sigortasına girişinden önce âkit ülke sigortasına girdiği tarihin Türk sigortasına girdiği tarih olarak kabul edileceğine ilişkin özel hüküm bulunan ülkelerdeki sigortalılık sürelerini borçlananların âkit ülkede ilk defa çalışmaya başladıkları tarih, ilk işe giriş tarihi olarak kabul edilir.

İlk defa çalışmaya başlanılan tarihin Türkiye’de ilk işe giriş tarihi olarak kabul edildiği akit ülkeler listesi:

Almanya, Arnavutluk, Avusturya, Azerbaycan, Belçika, Bosna Hersek, Çek Cumhuriyeti, Fransa, Gürcistan, Hırvatistan, Hollanda, İsviçre, Kanada, Kebek, K.K.T.C., Lüksemburg, Makedonya, Slovakya, Kore, İtalya, Tunus, İran.

##### Vekâletname vererek vekil aracılığı ile borçlanma talebinde bulunabilir miyim?

Vekil aracılığı ile borçlanma talebinde bulunmak mümkün olup, verilen vekâletnamede mutlaka borçlanma veya yurt dışı borçlanma yetkisinin belirtilmesi gerekmektedir.

##### Sosyal Güvenlik Kurumu hangi ülkelerden gelir/aylık alanların ödenmesine aracılık etmektedir?

Sosyal Güvenlik Kurumu, Almanya ve Bulgaristan ile yapılan protokollere istinaden bu ülkelerden gelir/aylık alıp ülkemizde daimi ikamet eden kişilerin ödemelerine aracılık etmektedir.

##### Aylık talebi sırasında Kuruma bizzat başvurmam gerekir mi? Güncel tarihli hizmet belgesini hangi durumda ibraz etmeliyim?

Aylık başvurularında bizzat müracaat etme şartı bulunmamaktadır. Gerekli belgeler, usulüne uygun doldurulup imzalandıktan sonra Kurumun ilgili ünitesine doğrudan başvuru yoluyla verilebileceği gibi, yurt içi veya yurt dışından posta yolu ile de gönderilebilir. Ayrıca e-Devlet üzerinden de başvuru yapmak mümkündür.

Yurt dışından başvuruda bulunacak olanlar için son 3 ay içinde düzenlenmiş güncel tarihli hizmet belgesinin ibrazı istenmektedir.

“3201 Sayılı Kanuna Göre Aylık Talebinde Bulunanlara Mahsus Beyan ve Taahhüt Belgesi”nde Türkiye’de ikamet ettiklerini beyan edenlerin MERNİS kayıtlarında ikamet adreslerinin Türkiye olması şartıyla borçlanma için ibraz ettikleri yurt dışı sürelerini gösterir hizmet belgesi yeterli görülecek, bunlardan yeni bir belge talep edilmeyecektir.

##### Sosyal güvenlik sözleşmesine göre kısmi aylık almakta iken yurt dışı hizmet borçlanması yapanların aylıkları hangi tarih itibarı ile tam aylığa dönüştürülür?

Sosyal güvenlik sözleşmeleri uygulanmak suretiyle kısmi aylık almakta iken yurt dışı hizmet borçlanması yapanların kısmi aylıkları;

*Borcun ödendiği tarih kesin dönüş tarihinden önce ise kesin dönüş tarihini,

*Borcun ödendiği tarih kesin dönüş tarihinden sonra ise borcun ödendiği tarihi,

takip eden aybaşından itibaren tam aylığa yükseltilir.

Kısmi aylık alanlar, sadece yurt dışında geçen çalışma sürelerini borçlanarak aylıklarını tama yükseltebilir.

#### PRİMSİZ AYLIKLAR

##### Eşim, Geçici Köy Korucusu iken çatışmada öldü. Bana ve çocuklarıma Emekli Sandığından aylık bağlanır mı?

Çatışma sırasında vefat eden Geçici Köy Korucularının dul ve yetimlerine aylık bağlanır. Kendi statüsünde aylık bağlamaya yeterli hizmeti yoksa Kamu Görevlileri Emeklilik Daire Başkanlığına yazılı müracaatınız gerekmektedir.

##### Emekli Sandığından; annem, kardeşim ve ben şehit aylığı alıyoruz. Tütün İkramiye tutarları, aylık oranlarımıza göre mi ödenir?

Tütün İkramiye tutarları; aylıkta bulunan kişilere eşit oranda ödenmektedir.

##### Faizsiz Konut Kredisinden Yararlanacak Hak Sahipleri Kimlerdir?

*5434 sayılı T.C. Emekli Sandığı Kanununun 56 ncı maddesi ile mülga 45 inci ve 64 üncü maddelerine göre, 5510 sayılı Sosyal Sigortalar ve Genel Sağlık Sigortası Kanununun 47 nci maddesine göre, 2330 sayılı Nakdi Tazminat ve Aylık Bağlanması Hakkında Kanuna göre, 2330 sayılı Kanun hükümleri uygulanarak aylık bağlanmasını gerektiren kanunlara göre harp veya vazife malulü olmaları sebebiyle kendilerine aylık bağlananların,

*Yukarıdaki kanunlar kapsamına giren sebeplerle hayatını kaybedenlerin dul ve yetimlerinin,

*Harp veya vazife malullüğü aylığı almakta iken faizsiz kredi hakkından yararlanmaksızın hayatını kaybedenlerin dul ve yetimlerinin,

*Yukarıdaki haller kapsamında harp veya vazife malulü sayılanlardan sınıf veya görev değiştirerek çalışmaya devam eden kamu görevlilerinin,

*İlgili mevzuatına göre aylık bağlanan malullerden, 5510 sayılı Kanunun 4 üncü maddesi kapsamında çalışmaya başlamaları nedeniyle ödenmekte olan aylıkları kesilenlerin,

*684 sayılı KHK kapsamında olan 15 Temmuz Gazilerinin,

Faizsiz Konut Kredisinden yararlanma hakkı bulunmaktadır.

##### Krediden Yararlanacak Hak Sahipleri Arasında Öncelik Sıralaması Nasıldır?

Hak sahiplerinin talepte bulunması halinde öncelikle;

*Malulün kendisine,

*Faizsiz kredi hakkından yararlanmaksızın ölümü halinde, dul eşine,

*Eşi hayatta değilse veya evlenmişse, kredi kullanacak çocuklardan en az birisinin yetim aylığı almakta olması kaydıyla aylık bağlanma koşullarına bakılmaksızın talepte bulunan çocuklarına müştereken,

*Bu kişiler bulunmadığı takdirde de öncelikle anaya olmak üzere ana veya babasına,

konut sahibi yapmak amacıyla bir konut ile sınırlı olmak kaydıyla Toplu Konut İdaresi tarafından kredi verilmektedir.

#### EMEKLİLİKTEN SONRA TEKRAR ÇALIŞMA (SGDP)

##### 4/1-(c) Kapsamındaki Emeklilerin Yeniden Çalışmaya Başlamaları Durumunda SGDP Kesintisi Nasıl Olur?

5510 sayılı Kanunun 4 üncü maddesinin birinci fıkrasının (c) bendi kapsamında sigortalı sayılan kamu görevlilerinin emekli olduktan sonra yeniden çalışmaya başlamalarının, hangi kanun kapsamında emekli olduğuna, çalıştığı işyerine ve statüsüne göre farklı sonuçları bulunmaktadır.

5434 sayılı Kanun kapsamındaki 4/1-(c) Emeklilerinin 4/1-(a) kapsamında yeniden çalışmaya başlaması durumunda;

Özel sektörde 4/1-(a) kapsamında çalışmaya başlayanların aylıkları kesilmemekte, SGDP’ye tabi çalışabilmektedir. Ancak kamuda 4/1-(a) kapsamında çalışmaya başlayanların aylıkları kesilmekte, aylıklarından tüm sigorta kolları için prim yatırılması gerekmektedir. (SGDP yatırılamaz.)

Emekli veya yaşlılık aylığı almakta iken kamuda yeniden göreve girenlerin aylıklarının durumu 5335 sayılı Bazı Kanun ve Kanun Hükmünde Kararnamelerde Değişiklik Yapılmasına Dair Kanunun 30 uncu maddesi ile düzenlenmiştir. Bu hükmün ikinci fıkrasında aylığı kesilecek olanlar, dördüncü fıkrasında ise aylığı kesilmeksizin çalışabilecek olanlar belirtilmektedir.

5335 sayılı Kanunun 30 uncu maddesi kapsamında sayılan işyerlerinde yani kamuda 4/1-(a) kapsamında çalışılması durumunda aylıklar kesilecektir. Bu kişilerden uzun ve kısa vadeli primler ile genel sağlık sigortası primi alınacak olup, sosyal güvenlik destek primi alınmayacaktır.

Bu durumun tek istisnası 5335 sayılı Kanunun 30 uncu maddesinin dördüncü fıkrasının (f) bendine göre “Yaş haddini aşmamış olmaları kaydıyla her derece ve türdeki örgün ve yaygın eğitim kurumlarında ders ücreti karşılığı ders görevi verilenler”dir. Bu kapsamdakilerin hem aylıkları kesilmemekte, hem de SGDP kapsamında çalışması mümkün olmaktadır.

5434 sayılı Kanun kapsamındaki 4/1-(c) Emeklilerinin 4/1-(b) kapsamında yeniden çalışmaya başlaması durumunda;

6663 sayılı Kanunla 5510 sayılı Kanunun Geçici 14 üncü maddesinin birinci fıkrasının (b) bendi yürürlükten kaldırıldığından, 29.2.2016 tarihinden itibaren bu kişilerin emekli aylığından sosyal güvenlik destek primi kesilmeyecektir.

5434 ve 5510 sayılı Kanun kapsamındaki 4/1-(c) Emeklilerinin 4/1-(c) kapsamında yeniden çalışmaya başlaması durumunda;

Emekli aylığı almakta ikin Kanunun 4 üncü maddesinin birinci fıkrasının (c) bendi kapsamında çalışılması durumunda aylıklar kesilecektir. Bu kişilerden uzun ve kısa vadeli primler ile genel sağlık sigortası primi alınacak olup, sosyal güvenlik destek primi alınmayacaktır.

##### 4/1-(c) Kapsamında Emekli Oldum, Kamu Kesiminde Çalışmaya Başlamam Nedeniyle Temsil veya Görev Tazminatım Kesilir mi?

Aylıkları ile birlikte 5434 sayılı Kanunun mülga ek 68 nci maddesi hükümleri uygulanmak suretiyle makam veya yüksek hâkimlik tazminatından yararlandırılan emeklilere bu tazminatlara bağlı olarak ödenen “temsil veya görev tazminatı ödemeleri”, yönetim ve denetim kurulu üyelikleri dahil olmak üzere kamu kesiminde her ne suretle olursa olsun aylık veya ücret alıp almadıklarına bakılmaksızın görev almaları halinde madde ile belirlenen istisnalar dışında kesilmektedir. Bu kapsamda ilgililer göreve başladıklarını en geç bir ay içinde SGK’ye bildirmekle yükümlüdür.

İlgili mevzuatına göre emekli aylığı kesilmeksizin kamu kesiminde görev almak, temsil veya görev tazminatı ödemelerinin de kesilmesini gerektirmektedir.

##### Millî İstihbarat Hizmetleri ve Emniyet Hizmetleri Sınıfına Dahil Kadrolar İle Çarşı ve Mahalle Bekçisi Kadrolarından Emekli Olanlara Yapılan Ek Ödeme yeniden çalışmaya başlamaları durumunda kesilir mi?

Millî İstihbarat Hizmetleri ve Emniyet Hizmetleri Sınıfına dahil kadrolar ile çarşı ve mahalle bekçisi kadro unvanı esas alınarak emekli aylığı bağlananlardan 5434 sayılı Kanunun ek 81 inci maddesi uyarınca “Ek Ödeme” den, yararlanan emeklilerin, emekli aylığı bağlanmasından sonra sosyal güvenlik destek primi ödemek suretiyle çalışma dahil herhangi bir sigortalılık statüsüne tabi olarak çalışmaları bu ödemenin kesilme nedeni olacaktır. Bu ödemeden yararlanma şartlarını kaybedenler, en geç bir ay içinde durumu SGK’ye bildirmekle yükümlüdür.

##### Süresinde ödenmeyen sosyal güvenlik destek primi borçları için gecikme cezası ve gecikme zammı var mıdır?

Kanunun yürürlük tarihinden sonra yaşlılık ve malullük aylıklarından süresinde kesilmeyen sosyal güvenlik destek primi borçları için gecikme cezası ve gecikme zammı uygulanacaktır.

##### Sosyal güvenlik destek primi ödenmiş veya bildirilmiş süreler için toptan ödeme yapılır mı?

Gerek Kanunun yürürlük tarihinden önce gerekse yürürlük tarihinden sonra sosyal güvenlik destek primi ödenmiş veya bildirilmiş süreler Kanuna göre malullük, yaşlılık ve ölüm sigortaları prim gün sayısına ilave edilmeyecek ve toptan ödeme yapılmayacaktır.

##### Sosyal güvenlik destek primi kesintisi yapılan sigortalılar için kısa vadeli sigorta kolları primi alınır mı?

Aylıklarından sosyal güvenlik destek primi kesilen sigortalılardan kısa vadeli sigorta kolları primi alınmakta olup, sigortalının iş kazası geçirmesi veya meslek hastalığına tutulması halinde, bu sigorta kolundan sağlanan yardımlar yapılacaktır.

##### 2925 sayılı Tarım İşçileri Sosyal Sigortalar Kanununa göre yaşlılık aylığı almakta iken çalışmaya başlayanların aylıkları kesilir mi?

5838 sayılı Kanunun 32 nci maddesi ile Kanunun “Sosyal güvenlik destek primine ilişkin geçiş hükümleri” başlıklı geçici 14 üncü maddesine “2925 sayılı Tarım İşçileri Sosyal Sigortalar Kanununa göre yaşlılık aylığı almakta iken çalışmaya başlayanların aylıkları kesilmez ve bunlar hakkında da bu maddenin sosyal güvenlik destek primi alınmasına ilişkin hükümleri uygulanır.” hükmünü içeren fıkra eklenmiş ve anılan fıkra 1/10/2008 tarihinden itibaren yürürlüğe girmiştir.

Buna göre, 2925 sayılı Kanuna göre yaşlılık aylığı alanların Kanunun yürürlük tarihi olan 1/10/2008 tarihinden sonra 4/1-(a) kapsamında çalışmaya başlaması halinde aylıkları kesilmeyecek ve bunlar hakkında tercih hakkı olmaksızın sosyal güvenlik destek primi uygulanacaktır. 4/1-(b) kapsamında çalışmaya başlaması halinde ise yaşlılık aylığı ödenmeye devam edilecek ve 29/2/2016 tarihine kadar aylıklarından sosyal güvenlik destek primi kesilecektir. 1/3/2016 tarihinden itibaren 4/1-(b) kapsamındaki çalışmaları nedeniyle sigortalı sayılmayacak olup, aylıklarından sosyal güvenlik destek primi kesintisi de yapılmayacaktır. Ancak, bunlardan aylıklarının kesilmesi yönünde yazılı istekte bulunanların yaşlılık aylıkları yazılı taleplerini takip eden ay başından itibaren kesilecektir.

##### SGDP uygulamasında üst sınırlar nasıl belirlenmiştir?

Aylıklardan kesilecek SGDP tutarının 4/1-(b) sigortalılarına ilgili yılın Ocak ayında ödenen en yüksek yaşlılık aylığından alınabilecek sosyal güvenlik destek priminden fazla olamayacağı hüküm altına alınmış olup, bu hüküm doğrultusunda 506 ve 2925 sayılı Kanunların ilgili hükümlerine göre yaşlılık ve malullük, 1479 sayılı Kanunun mülga hükümlerine göre yaşlılık aylığı almakta olanlardan Kanunun yürürlüğe girdiği tarihte ve sonrasında 4/1-(b) kapsamında sigortalı olanların aylıklarından sosyal güvenlik destek primi kesilmektedir. Aylıklardan SGDP kesilecek sigortalılar için prim oranları 2011 yılından sonra % 15 olarak uygulanmaktadır.

##### SGDP kesintisi ne zamana kadar devam eder?

Sigortalıların terk işlemi yapılmadığı sürece aylıklarından SGDP kesintisi yapılmaya devam edilecektir.

Aylıklarından sosyal güvenlik destek primi kesintisi yapılmakta iken ölen sigortalıların birikmiş sosyal güvenlik destek primi borçlarında yapılması gereken nedir?

Aylıklarından sosyal güvenlik destek primi kesintisi yapılmakta iken ölen sigortalıların birikmiş sosyal güvenlik destek primi borçları gecikme cezası ve gecikme zammı uygulanmak suretiyle hak sahiplerinin aylıklarından 1/4 oranında kesilecektir. Reddi miras halinde, söz konusu borçlar ölüm aylıklarından kesilmeyecektir.

##### Avukat ve noterler hakkında SGDP yönünden nasıl işlem yapılır?

*2008 yılı Ekim ayı başından önce (4/a) kapsamında yaşlılık aylığı bağlandıktan sonra serbest avukat olarak çalışan ya da noterlik yapanların aylıklarından % 15 oranında sosyal güvenlik destek primi kesilmiştir.

*(4/a) ya da (4/c) kapsamında çalışanlar hariç avukatlık ve noterlik mesleği gelir vergisi mükellefiyetine tabi olmayı gerektirdiğinden, bu çalışmalar (4/b) kapsamında çalışma olarak değerlendirilmektedir.

*2008 yılı Ekim ayı başından sonra yaşlılık ve emekli aylığı bağlanıp avukatlık ve noterlik yapanların aylıklarından 2008 yılında % 12, 2009 yılında % 13, 2010 yılında % 14 ve 2011 yılında itibaren de % 15 oranında SGDP kesilmiştir.

*2008 yılı Ekim ayı başından önce (4/c)’den emekli aylığı alıp avukatlık ya da noterlik yapanlardan 1/2/2012 tarihinden itibaren SGDP kesintisi yapılmaya başlanmıştır.

##### Banka sandıklarından emekli olup (4/b) kapsamında çalışanlar;

506 sayılı Kanunun geçici 20 nci maddesine tabi banka sandıklarından emekli olanlar hakkında Sosyal Güvenlik Kurumuna devredilinceye kadar sandık mevzuatı doğrultusunda işlem yapılmakla birlikte sandık emeklilerinin kendi nam ve hesabına çalışmaları halinde bankalarca aylıklarından SGDP kesilerek Kurumumuza bildirilmektedir.

##### SGDP çakışmalarında ne yapılır?

Hizmetlerin birleştirilmesine yönelik yapılan işlemlerde sigortalının aynı anda birden fazla statüye tabi olması mümkün olmadığından yaşlılık aylığı bağlandıktan sonra özel sektöre tabi işlerde işveren yanında çalışıp SGDP’ye tabi olanlar ile kendi nam ve hesabına çalışması olup aylığından SGDP kesintisi yapılanlar hakkında 1/3/2011 tarihine kadar önce başlayan sigortalılık statüsüne göre işlem yapılmakta, 1/3/2011 tarihinden sonra ise hizmet akdine tabi sigortalılık geçerli sayıldığından aynı anda kendi nam ve hesabına çalışması bulunanların aylığından yapılan SGDP kesintisi kaldırılmaktadır.

##### SGDP’li çalışanlar tekrar emekli aylıklarına dönebilirler mi?

Evet dönebilirler. Ancak, SGDP’ye tabi hizmetleri yaşlılık aylığı hesabında dikkate alınmaz.

##### Engelli olarak emekli olan kişilerin tekrar çalışmaları halinde SGDP’ye tabi mi olurlar yoksa aylıkları kesilir mi?

2008 Ekim öncesi sigortalı olup, 5510 sayılı Kanunun 26 ncı maddesine göre tarafına malullük aylığı bağlanmış olan;

4(b) sigortalısı; 4(a) kapsamında sigortalı olursa prime esas kazançlarından geçici 14 üncü madde gereği sosyal güvenlik destek primi, 4(b) kapsamında sigortalı olursa 27 nci madde gereği aylığı, 4(c) kapsamında sigortalı olursa 27 nci madde gereği aylığı kesilir.

4(a) sigortalısı; 4(a) kapsamında sigortalı olursa 27 nci madde gereği aylığı kesilir. 4(b) kapsamında sigortalı olursa geçici 14 üncü madde gereği aylığından sosyal güvenlik destek primi kesilmekte iken 6663 sayılı Kanun ile Kanunda yapılan değişiklik gereği söz konusu sigortalılar için sosyal güvenlik destek primi uygulamasına 29/2/2016 tarihi itibariyle son verildiğinden, bu tarihten sonra aylıklar kesilmeyeceği gibi aylıklardan sosyal güvenlik destek primi de kesilmemektedir. Ancak, sigortalıların 1/3/2016 tarihinden itibaren yazılı istekte bulunmaları halinde yazılı istekte bulundukları tarihi takip eden ödeme döneminden itibaren aylıkları kesilir; 4(c) kapsamında sigortalı olursa 27 nci madde gereği aylığı kesilir.

#### VAZİFE MALULLÜĞÜ

##### Devlet memurları, malullükleri ile ilgili olarak Kurum Sağlık Kurulu kararlarına itiraz edebilirler mi?

Kurum Sağlık Kurulu tarafından verilmiş olan vazife malullüğü ve adi malullük kararlarına karşı Yüksek Sağlık Kuruluna itirazda bulunabilirler.

##### Vazife Malulüyüm; 4/a’ya (SSK) tabi bir işe girmem halinde aylığım kesilir mi?

Vazife malullüğü aylıklarının 4/a (SSK) veya 4/b’ye (BAĞ-KUR) tabi bir işte çalışmaya başlama halinde kesilip kesilmemesi konusu, hangi kanun kapsamında vazife malullüğü aylığı bağlandığına ve vazife malulünün çalıştığı sigortalılık statüsüne göre değişiklik göstermektedir. Buna göre;

*5434 sayılı Kanunun 45, 56 ve 64 üncü maddeleri ve 5510 sayılı Kanunun 47 nci maddesinin sekizinci fıkrası ile 2330 sayılı Nakdi Tazminat ve Aylık Bağlanması Hakkında Kanuna veya 2330 sayılı Kanun hükümleri uygulanarak aylık bağlanan harp ve vazife malulü olanların 4/1-(a) ve 4/1-(b) kapsamında sigortalı olarak çalışmaya başlamaları halinde aylıkları kesilmemektedir.

*Ancak 5510 sayılı Kanunun 47 nci maddesi kapsamında normal vazife malulü olanların 4/1-(a) statüsünde çalışmaları halinde bağlanan aylıkları kesilmektedir. Bunlardan 4/b kapsamında sigortalı olarak çalışmaya başlayanların aylıkları ise yazılı istekleri halinde kesilmektedir.

#### KISA VADELİ SİGORTA KOLLARI

##### Kısa vadeli sigorta kolları hangi sigortalardan oluşmaktadır?

5510 sayılı Kanun’un 3 üncü maddesine göre kısa vadeli sigorta kolları;

*İş kazası, meslek hastalığı,

*Hastalık,

*Analık, sigortalarından oluşmaktadır.

##### Geçici iş göremezlik ödeneği ne demektir ve nasıl ödenmektedir?

Geçici iş göremezlik; sigortalının iş kazası geçirmesi, meslek hastalığına tutulması veyahut hastalık ve analık hallerinde, Kurumca yetkilendirilen hekim veya sağlık kurulu raporlarında belirtilen istirahat süresince geçici olarak çalışamama halidir.

Sigortalı sağlık hizmet sunucusundan almış olduğu rapor nedeniyle istirahatli olduğu, dolayısıyla geçici olarak çalışamadığı için aylık ya da haftalık kazancında eksilme olmakta ve gelir kaybı yaşamaktadır. Bu gelir kaybının telafisi ise, geçici iş göremezlik ödeneği ile sağlanmaktadır.

Yaygın kullanım olarak halk arasında “rapor parası, istirahat raporu ücreti” olarak da bilinen geçici iş göremezlik ödeneğinin hesaplanması ve ödenmesi de dahil tüm işlemler Sosyal Güvenlik Kurumu tarafından yürütülmektedir.

##### Geçici iş göremezlik ödeneği kimlere ödenmektedir?

5510 Sayılı Sosyal Sigortalar ve Genel Sağlık Sigortası Kanununda, geçici iş göremezlik ödeneğinin sigortalıların bulundukları kapsam ve vaka türlerine göre kimlere ödeneceği belirlenmiştir.

Buna göre; 4 üncü maddenin birinci fıkrasının (a) ve (b) bentleri kapsamındaki sigortalıların yani hizmet akdi ile bir veya birden fazla işveren tarafından çalıştırılanlar ile muhtarlar, ticari ya da tarımsal faaliyetlerde bulunanlar, esnaf ve sanatkâr siciline kayıtlı olanlar, şirket ortakları olarak sıralayabileceğimiz kendi adına ve hesabına bağımsız çalışan sigortalıların, iş kazası geçirmesi ya da meslek hastalığına tutulması durumunda, istirahatli olduğu süre boyunca çalışamadıkları her gün için kısa vadeli sigorta kollarından sağlanan yardımlardan biri olan geçici iş göremezlik ödeneği ödenmektedir. İş akdine istinaden çalışan sigortalılara hastalık vaka türünden ödenecek ödenekler, geçici iş göremezliğin üçüncü gününden başlamak üzere her gün için ödenmektedir.

İş kazası meslek hastalığı, hastalık ve analık sigorta kollarına göre ödeneğe müstahak olma durumu sigortalılık kapsam türüne göre farklılıklar arz etmektedir. Buna göre;

*Hizmet akdi ile çalışmamakla birlikte, ceza infaz kurumları ile tutukevleri bünyesinde oluşturulan tesis, atölye ve benzeri ünitelerde çalıştırılan hükümlü ve tutuklular hakkında, iş kazası ve meslek hastalığı ile analık sigortası,

*Meslekî Eğitim Kanununda belirtilen aday çırak, çırak ve işletmelerde meslekî eğitim gören öğrenciler hakkında iş kazası ve meslek hastalığı ile hastalık sigortası; meslek liselerinde okumakta iken veya yükseköğrenimleri sırasında staja tabi tutulan öğrenciler ile Yükseköğretim Kanununa tabi olarak kısmi zamanlı çalıştırılan öğrenciler hakkında ise yalnızca iş kazası ve meslek hastalığı sigortası,

*Harp malulleri ve Terörle Mücadele Kanunu ve Nakdi Tazminat ve Aylık Bağlanması Hakkında Kanuna göre aylık alanlar ile aynı Kanun kapsamında vazife malullüğü aylığı alan er ve erbaşların sigortalı olarak bir işyerinde çalışmaları halinde haklarında iş kazası ve meslek hastalığı sigortası,

*Türkiye İş Kurumu tarafından düzenlenen meslek edindirme, geliştirme ve değiştirme eğitimine katılan kursiyerler hakkında iş kazası ve meslek hastalığı sigortası,

*Ülkemiz ile sosyal güvenlik sözleşmesi olmayan ülkelerde iş üstlenen işverenlerce yurt dışındaki işyerlerinde çalıştırılmak üzere götürülen Türk işçileri hakkında iş kazası, meslek hastalığı, hastalık ve analık sigortası,

*Tarım veya orman işlerinde hizmet akdiyle süreksiz olarak çalışanların ise prim ve prime ilişkin her türlü borçlarının ödenmiş olması, iş kazasının olduğu tarihten en az on gün önce tescil edilmiş olmaları ve sigortalılıklarının sona ermemiş olması şartları ile iş kazası ve meslek hastalığı sigortası,

*Vazife malullüğü, malullük, yaşlılık veya emekli aylığı bağlandıktan sonraki dönemde sosyal güvenlik destek primine tabi çalışanlar hakkında yalnızca iş kazası ve meslek hastalığı sigortası,

*Kanunun Ek 9 uncu maddesinin birinci fıkrasında belirtilen ev hizmetlerinde 10 günden fazla çalışanlar hakkında iş kazası ve meslek hastalığı sigortası, hastalık ve analık sigortası,

*Kanunun Ek 9 uncu maddesinin ikinci fıkrasında belirtilen ev hizmetlerinde 10 günden az çalışanlar hakkında iş kazası ve meslek hastalığı sigortası,

*Ek 29 uncu maddesine göre intörn statüsündeki öğrenciler hakkında iş kazası ve meslek hastalığı sigortası ile hastalık sigortası,

hükümleri uygulanmaktadır.

Hizmet akdine tabi çalışan sigortalılar ile kendi adına ve hesabına bağımsız çalışan sigortalılardan, ticarî kazanç veya serbest meslek kazancı nedeniyle gerçek veya basit usulde gelir vergisi mükellefi olanlar, gelir vergisinden muaf olup esnaf ve sanatkâr siciline kayıtlı olanlar ve tarımsal faaliyette bulunanlar hakkında analık sigortası hükümleri uygulanmakla birlikte, kendi nam ve hesabına çalışan sigortalılar için hastalık sigortası hükümleri uygulanmamaktadır.

##### Geçici iş göremezlik ödeneğine hak kazanan sigortalılar, ödeneği ne kadar sürede alabilirler?

Sigortalının geçici iş göremezlik ödeneğini hak etmesi halinde, istirahat raporuna ait ödeme işlemleri, sigortalının işyerinin bağlı bulunduğu sosyal güvenlik il ya da merkez müdürlüğünce rapor bitiş tarihini takip eden günden itibaren en kısa süre içerisinde yapılmaktadır.

İstirahat raporu için ödeme işlemi gerçekleştirildiğinde, şayet sigortalının telefon numarası tanımlandıysa, sigortalıya ödemenin bankaya gönderildiğine dair SMS gönderilmektedir. Ayrıca e-Devlet üzerinden de ödemenin akıbeti hakkında bilgi alınabilmektedir.

Aynı zamanda işverenlerin çalışılmadığına dair bildirim ekranından e-posta adreslerini kaydetmeleri halinde ödeneğe ilişkin bilgilendirme maili tanımlanan e-posta adresine gönderilmektedir.

##### Geçici iş göremezlik ödeneği hangi hallerde ödenmez ya da eksik ödenir?

Sigortalının geçici iş göremezlik ödeneğine hak kazanması için sigortalılık statüsünün yanı sıra 5510 sayılı Kanunda belirtilen şartların ve yükümlülüklerin yerine getirilmiş olması gerekmektedir. Öncelikle sigortalının kısa vadeli sigorta kolları açısından, sigortalılık niteliğinin sona ermemesi gerekmektedir. Kanuna göre, sigortalının hizmet akdinin sona ermesini takip eden onuncu gün sigortalılık niteliği sona ermiş olmaktadır. Dolayısıyla sağlık hizmet sunucusundan alınan istirahat raporuna ait ödeneğin ödenebilmesi için sigortalının raporun başlangıç tarihinin ya hizmet akdinin devam ettiği süre içerisinde ya da hizmet akdi sona ermişse, hizmet akdinin sona erdiği günü takip eden 9 gün içerisinde olması gerekmektedir.

Hizmet akdi sona ermemesine rağmen çeşitli sebeplerle işverenlerince sigortalı ücretsiz izinli gösterilebilmektedir. Eğer ücretsiz izin sebebi İş Kanunu’nda tanımlı olan yol izni ve analık izni kapsamında ise ücretsiz izinli olduğu süre boyunca sigortalının sigortalılık niteliği devam etmektedir. Bu iki tür izin dışında herhangi bir sebeple sigortalının ücretsiz izinli gösterilmesi halinde sigortalılık niteliği, az önce belirttiğimiz şartlar dahilinde sona ermiş kabul edilerek, sigortalı ödeneğe hak kazanamayacaktır.

Sigortalının yerine getirmesi gereken bir diğer yükümlülük, istirahatli olduğu dönem içerisinde işyerinde çalışmamasıdır. Sigortalı rapor süresi boyunca işyerinde çalışmışsa, sigortalıya ödenek ödenmemektedir. Kurum kayıtlarından elektronik ortamda sigortalının işyerinde çalışıp çalışmadığının kontrolü en geç rapor bitim tarihini takip eden ay sonuna kadar yapılmaktadır. Sigortalının rapor süresi boyunca işyerinde çalıştığının tespit edilmesi halinde, geçici iş göremezlik ödeneği ödenmemekte, eğer ödenmiş ise yasal faizi ile birlikte sigortalıdan tahsil edilmektedir.

Benzer şekilde, iş kazası meslek hastalığı ve hastalık hallerinde, tedavinin sona erdiğine ve çalışabilir olduğuna dair belge almaksızın çalışan sigortalıya geçici iş göremezlik ödeneği ödenmemekte, ödenmiş olanlar da Kanunun 96 ncı maddesine geri alınmaktadır.

Sigortalının kendisinden kaynaklanan sebeplerle ya da hekimin bildirdiği tedbir ve tavsiyelere uymaması sonucu tedavi süresinin uzaması, ağır kusuru veya kasti bir hareketi yüzünden istirahat raporu almak zorunda kalması durumlarında, Kanunun 22 nci maddesinde belirtilen oranlarda ödenekte kesinti yapılmaktadır.

Örneğin hekim, istirahat raporunun bitiş tarihini takip eden gün sigortalının sağlık durumunun kontrolünü öngörmüştür. Sigortalı rapor bitim tarihini takip eden iş günü sağlık hizmet sunucusuna başvurarak, sonu kontrol ibaresi olan raporunu, çalışır olarak güncelletmeli ya da hekim tarafından tedavinin devamının uygun görülmesi halinde yeni bir rapor almalıdır.

Bir diğer önemli örnek adli vaka ve trafik kazası olaylarıdır. Sigortalının adli bir vaka (darp, yaralama vb.) ya da trafik kazası geçirmesi sonucu iş göremezliğe uğraması halinde, Kurum tarafından olaya ait rapor, bilgi, belge ve tutanaklardan sigortalının olayda kusurlu olduğu tespit edilirse ödeneğinden kusur oranı dâhilinde Kanunda belirtilen tutarlar göz önüne alınarak kesinti yapılmaktadır.

##### Devam eden bir istirahat raporu varken işten ayrılan bir sigortalıya geçici iş göremezlik ödeneği ödenir mi?

Devam eden bir istirahat raporu varken işten ayrılan bir sigortalıya iş kazası ve meslek hastalığı durumunda işten ayrıldığı tarihe kadar, hastalık ve analık durumunda işten ayrıldığı tarihi takip eden ilk 9 gün gün için geçici iş göremezlik ödeneği ödenmektedir.

##### Geçici iş göremezlik ödeneğinin ödenmesi için prim ödeme gün sayısı şartı aranmakta mıdır?

*Sigortalının hastalık sebebiyle iş göremezliğe uğraması halinde, iş göremezliğin başladığı tarihten önceki bir yıl içinde en az doksan gün,

*Sigortalı kadının analığı halinde, doğumdan önceki bir yıl içinde en az doksan gün,

*Sigortalı kadına veya sigortalı olmayan eşinin doğum yapması nedeniyle sigortalı erkeğe emzirme ödeneği verilebilmesi için doğumdan önceki bir yıl içinde en az 120 gün,

kısa vadeli sigorta kolları primi bildirilmiş olması gerekmektedir.

Sigortalının iş kazası geçirmesi ya da meslek hastalığına tutulması durumunda prim ödeme gün sayısı şartı aranmamaktadır. Sigortalının işe başladığı gün iş kazası geçirmesi halinde bile, Kanunda tanımlanan yardımlardan faydalanabilecektir.

##### Geçici iş göremezlik ödeneğinde günlük kazanç nasıl hesaplanmaktadır?

İş kazası, meslek hastalığı, hastalık ve analık hallerinde verilecek ödeneklerin hesabına esas tutulacak günlük kazanç; iş kazasının veya doğumun olduğu tarihten, meslek hastalığı veya hastalık halinde ise iş göremezliğin başladığı tarihten önceki oniki aydaki; 80 inci maddeye göre hesaplanacak prime esas kazançlar toplamının, bu kazançlara esas prim ödeme gün sayısına bölünmesi suretiyle hesaplanır. Ancak, önceki oniki ay içerisinde 180 günden az kısa vadeli sigorta primi bildirilmiş olanların geçici iş göremezlik ödeneğine esas tutulacak günlük kazanç tutarı, iş göremezliğin başladığı tarihteki günlük prime esas kazanç alt sınırının iki katını geçemez.

##### Analık hali nedir?

Sigortalı kadının, gebeliğinin başladığı tarihten itibaren doğumdan sonraki ilk sekiz haftalık, çoğul gebelik halinde ise ilk on haftalık süreye kadar olan gebelik ve analık hali ile ilgili rahatsızlık ve engellilik halleridir.

Analık sigortasından sigortalı kadına veya sigortalı olmayan karısının doğum yapması nedeniyle sigortalı erkeğe emzirme ödeneği ödenmektedir.

Kadının kendisi sigortalı ise, analık hali kapsamında hem geçici iş göremezlik ödeneğine hem de emzirme yardımına müstahak olacaktır. Dolayısıyla; geçici iş göremezlik ödeneği açısından analık hali, sadece sigortalı kadının kendisi için söz konusudur.

##### Analık halinde hangi sürelerde hangi haklardan faydalanılabilir?

Analık sigortası kapsamından sigortalıya geçici iş göremezlik ödeneği ödenebilmesi için;

*İstirahatın başladığı tarihte sigortalı olması ve sigortalılık niteliğinin sona ermemesi,

*Doğumdan önceki 1 yıl içinde en az 90 gün kısa vadeli sigorta primi bildirilmiş olması,

*İstirahatli olduğu süre içinde işyerinde çalışmamış olması,

Doğum olayının (canlı ya da ölü) gerçekleşmiş olması,

gerekmektedir.

Geçici iş göremezlik ödeneği hekimin vereceği istirahate bağlı olarak doğumdan önceki ve sonraki 8 haftalık sürede, çoğul gebelik halinde doğumdan önceki 8 haftalık süreye 2 haftalık süre ilave edilerek çalışmadığı her gün için ödenecektir. Sigortalı kadının isteği ve hekimin onayı ile doğuma 3 hafta kalıncaya kadar çalışması halinde, çalışılan süreler doğum sonrası istirahat süresine ilave edilir. Bu sürelerin eklenebilmesi için yetkilendirilen sağlık hizmet sunucularınca sigortalı kadının doğumdan önceki 3 haftaya kadar çalışmasının uygun olduğuna dair sağlık raporu düzenlenmesi gerekmektedir.

Doğum öncesi ve sonrası olmak üzere toplam 16 haftalık (112 günlük) süre İş Kanunu’na paralel olarak 5510 sayılı Kanunda tanımlanmıştır. İş Kanunu’nda “Kadın işçilerin doğumdan önce sekiz ve doğumdan sonra sekiz hafta olmak üzere toplam on altı haftalık süre için çalıştırılmamaları esastır” hükmü yer almaktadır. Ayrıca kadın sigortalının erken doğum yapması halinde ise doğumdan önce kullanamadığı çalıştırılmayacak süreler, doğum sonrası sürelere eklenmek suretiyle kullandırılır.

Analık sigortasından sağlanan bir diğer yardım emzirme ödeneğidir. Sigortalı kadına veya Medeni Kanun’a göre evli olmak şartıyla sigortalı olmayan eşinin doğum yapması nedeniyle sigortalı erkeğe verilen emzirme ödeneği her yıl güncellenmektedir.

##### Analık halinde geçici iş göremezlik ödenekleri nasıl ödenmektedir?

Sağlık hizmet sunucularınca elektronik ortamda düzenlemekte olan doğum öncesi ve doğum sonrası analık raporları, yine elektronik ortamda Kurum veri tabanına ve işverenin “çalışılmadığına dair bildirim” ekranına düşmekte ve ödeme işlemleri, sigortalının işyerinin bağlı bulunduğu sosyal güvenlik il/merkez müdürlüklerince yapılmaktadır. Sigortalının erken ya da beklenenden geç doğum yapması halinde, doğum öncesi ve doğum sonrası geçici iş göremezlik ödeneği ödenecek olan süreler sistem tarafından hesaplanmakta ve tekil gebelikte 112 gün, çoğul gebelikte 126 gün olmak üzere, anlaşmalı bankaya sigortalının T.C kimlik numarasına tanımlanarak gönderilmektedir.

Ancak,

*Gebelik istirahatinin başladığına dair rapor almaksızın istirahate ayrılan sigortalıya doğumun gerçekleştiği tarihe kadar olan süreye ait,

*İstirahat raporu almasına rağmen hekimden çalışabileceğine dair rapor olmaksızın işyerinde çalışan sigortalıya çalıştığı süreye ait,

geçici iş göremezlik ödeneği ödenmeyecektir.

Geç doğum olması halinde ise geçen süre için sistem tarafından otomatik olarak “hastalık” raporu düzenlenmekte, bu süreye ait geçici iş göremezlik ödeneği sigortalıya ayrıca ödenmektedir.

##### e-Ödenek projesi nedir ve neyi amaçlamaktadır?

Sigortalının yaşamış olduğu gelir kaybının telafi edilmesi temel prensibine dayanan geçici iş göremezlik ödeneğinin sigortalılara mümkün olan en kısa zamanda ödenmesi amacıyla hazırlanan E-Ödenek Programı, özel veya resmi sağlık hizmet sunucularınca düzenlenen geçici iş göremezlik belgeleri ile sağlık kurulu raporlarının işverenlere ve Kuruma elektronik ortamda gönderilmesi ile iş göremezlik ödeneğinin hesaplanması ve sigortalı adına anlaşmalı bankaya aktarılması süreçlerini düzenleyen, Sosyal Güvenlik Kurumunun öz kaynaklarıyla geliştirilip tamamlanan yazılım programıdır.

Söz konusu proje ile emek ve zamandan tasarruf edilmiş ve bürokrasi azaltılmıştır.

##### Tek hekim ve sağlık kurulu raporları nasıl düzenlenmekte ve bu raporlara ait ödenekler nasıl ödenmektedir?

Geçici iş göremezlik ödeneğinin ödenebilmesi için sigortalının sağlık ve tedavi durumunu belirtir raporların özel veya resmi sağlık tesislerince e-Ödenek Programı üzerinden elektronik ortamda düzenlenmesi gerekmektedir. Bu raporlara ait ödemelerin yapılabilmesi sosyal güvenlik mevzuat hükümleri çerçevesinde belirtilen şartlara tabidir.

Ayaktan tedavilerde tek hekim raporu ile bir defada en çok 10 gün istirahat verilebilir. İstirahat sonrasında kontrol muayenesi raporda belirtilmiş ise toplam süre yirmi günü geçmemek kaydı ile istirahat süresi on gün daha uzatılabilir. Eğer tek hekim sigortalının istirahatinin devam etmesi gerektiğine karar verirse, sigortalı için düzenlenecek olan yeni rapor, sağlık kurulu tarafından düzenlenmelidir.

Bir takvim yılı içinde tek hekim tarafından ayaktan tedavilerde verilecek istirahat sürelerinin toplamı 40 (kırk) günü geçemez. Bu süreyi geçen istirahat raporları sağlık kurulunca verilir. Ancak, tek hekimin sigortalı için yatarak tedavi öngörmesi halinde bu süreler 40 günün hesabına dahil edilmez.

##### Uzun süreli istirahatlerde geçici iş göremezlik ödenekleri nasıl ödenmektedir?

Uzun süreli istirahat, genel olarak sigortalının iş kazası, meslek hastalığı, hastalık hali sebebiyle sağlık hizmet sunucuları tarafından 10 günden fazla süre için düzenlenen sağlık kurulu raporlarını ifade etmektedir.

Sağlık kurulunun ilk vereceği istirahat süresi sigortalının tedavi altına alındığı tarihten başlamak üzere altı ayı geçemez. Tedaviye devam edilmesi halinde malullük halinin önlenebileceği veya önemli oranda azaltılabileceği sağlık kurulu raporu ile tespit edilirse bu süre uzatılmaktadır.

Sigortalı ödeneğini alabilmek için, kendisi için uygun görülen istirahat süresinin bitimini beklemek zorunda değildir. Kaldı ki, uzun süreli istirahat süresinin bitimini beklemek sigortalının geçimini sağlayacak gelirinden uzun bir süre mahrum kalması ile sonuçlanabilir. Dolayısıyla sigortalının işverenin çalışılmadığına dair bildirimde bulunması ve sigortalının Kuruma başvurusu halinde, on ya da daha uzun süreli dilimler halinde ödemesi yapılabilmektedir.

##### İş kazası ve meslek hastalığı ne demektir?

İş kazası;

*Sigortalının işyerinde bulunduğu sırada,

*İşveren tarafından yürütülmekte olan iş nedeniyle, sigortalı kendi adına ve hesabına bağımsız çalışıyorsa yürütmekte olduğu iş nedeniyle,

*Bir işverene bağlı olarak çalışan sigortalının, görevli olarak işyeri dışında başka bir yere gönderilmesi nedeniyle, asıl işini yapmaksızın geçen zamanlarda,

*Bu Kanunun 4’üncü maddesinin birinci fıkrasının (a) bendi kapsamındaki emziren kadın sigortalının, iş mevzuatı gereğince çocuğuna süt vermek için ayrılan zamanlarda,

*Sigortalıların, işverence sağlanan bir taşıtla işin yapıldığı yere gidiş, gelişi sırasında,

meydana gelen ve sigortalıyı hemen veya sonradan bedenen ya da ruhen engelli hale getiren olaydır.

Meslek hastalığı ise, sigortalının çalıştığı veya yaptığı işin niteliğinden dolayı tekrarlanan bir sebeple veya işin yürütüm şartları yüzünden uğradığı geçici veya sürekli hastalık, bedensel veya ruhsal engellilik halleridir.

##### Hangi haller SGK açısından iş kazası olarak nitelendirilir?

Bir olayın iş kazası sayılabilmesi için, kazayı geçiren kişinin sigortalı olması, sigortalının işyerinde veya işyerinden sayılan yerlerde bulunması, olayın işveren tarafından yürütülmekte olan iş nedeniyle meydana gelmesi, kaza ile sonuç arasında uygun bir illiyet bağının bulunması, kaza sonucu sigortalının bedenen ya da ruhen engelli hale gelmesi gerekmektedir.

İş kazası sayılma hal ve durumlarını kısaca açıklamak gerekirse;

İşyeri, işyerinde üretilen mal veya verilen hizmet ile nitelik yönünden bağlılığı bulunan ve aynı yönetim altında örgütlenen işyerine bağlı yerler, dinlenme, çocuk emzirme, yemek, uyku, yıkanma, muayene ve bakım, beden veya meslek eğitimi yerleri, avlu ve büro gibi diğer eklentiler ile araçlar da işyerinden sayılmıştır. Sigortalının işyerinde bulunduğu sırada meydana gelen kazanın yapılan işle ilgili olup olmadığına ve mesai saatlerinde olup olmamasına bakılmaksızın iş kazası sayılması gerekmektedir.

Ayrıca olayın, yürütülmekte olan iş nedeniyle meydana gelmesi veyahut bir işverene bağlı olarak çalışan sigortalının, görevli olarak işyeri dışında başka bir yere gönderilmesi nedeniyle asıl işini yapmaksızın geçen zamanlarda meydana gelmesi hali de iş kazası sayılmaktadır.

Örneğin, işin niteliği gereği işverenin işçisini işyeri dışında görevlendirmesi halinde de Kanun, sigortalıyı karşılaşabileceği kaza risklerine karşı teminat altına almaktadır. Tarlada çalışan sigortalının traktörün devrilmesi sonucu yaralanması ya da işverene ait traktör ile tarlaya giderken yolda traktör ile kaza geçirmesi, beyaz eşya tamir bakım servis işyerinde çalışan sigortalının buzdolabı tamiri için gittiği binada dengesini kaybederek düşmesi sonucunda yaralanması gibi olaylar, işlerin yürütümü sırasında meydana geldiğinden iş kazası sayılması gerekmektedir.

İş kazası, işin yürütümü sırasında meydana gelen olayı ifade etmekte ise de yapılan işle ilgisi olmayan bazı hal ve durumlarda meydana gelen olayları da kapsamaktadır.

##### İş kazasının bildirimi kaç gün içinde ve nasıl yapılmalıdır?

İş kazasının, sigortalıların işvereni tarafından, o yer yetkili kolluk kuvvetlerine derhal Sosyal Güvenlik Kurumuna ise en geç kazadan sonraki üç iş günü içerisinde bildirilmesi gerekmektedir.

Sigortalıların, işverenin kontrolü dışındaki yerlerde iş kazası geçirmeleri veya iş kazası ile ilgili bilgi almasına engel olacak durumların varlığı halinde ise iş kazasının bildirim süresi iş kazasının öğrenildiği tarihten itibaren başlar.

##### Hangi hastalıklar SGK tarafından meslek hastalığı olarak kabul edilmektedir?

Bir hastalık veya engellilik halinin meslek hastalığı sayılabilmesi için sigortalı olunması, hastalık veya engelliliğin yürütülen işin sonucu olarak ortaya çıkması, sigortalının hastalanması, bedence veya ruhça bir engele uğraması, hastalığın mevzuatta yer alması ve mevzuatta belirtilen süre içinde meydana çıkması ile hastalığın hekim raporu ile tespit edilmesi unsurlarının bir arada gerçekleşmesi gerekmektedir.

İş kazasının mesleki nitelikte bulunmayan olayları da kapsamasına karşılık, meslek hastalığı tamamen yürütülen işle ilgili olayları kapsamaktadır. İş kazası ani bir hareket sonucu gerçekleşirken, meslek hastalığı ise zamanla oluşmaktadır.

Kömür madenlerinde çalışan sigortalıların tutuldukları “Pnömokonyoz” ve “Antrekozis” , mermer ocakları veya kot taşlama işyerlerinde çalışanların tutuldukları “Silikozis”, tütün işletmelerinde çalışan sigortalıların yakalandıkları “Tabakozis” gibi hastalıklar, işin niteliğine göre tekrarlanan bir sebeple meydana gelen tipik meslek hastalıklarından olduğu gibi, sıtma ile mücadele işlerinde çalışan sigortalıların bataklıkların kurutulması işinde çalıştıkları sırada yakalandıkları “Sıtma” hastalığı veya hayvanlarla ilgili işte çalışanların yakalandıkları “Şarbon” hastalığı da, işin yürütüm şartları yüzünden meydana gelen, meslek hastalıklarından sayılmaktadır.

##### Meslek hastalığının tespiti ve bildirimi kaç gün içinde ve nasıl yapılmaktadır?

Sigortalının çalıştığı işten dolayı meslek hastalığına tutulduğunun;

*Kurumca yetkilendirilen sağlık hizmet sunucuları tarafından usulüne uygun olarak düzenlenen sağlık kurulu raporu ve dayanağı tıbbî belgelerin incelenmesi,

*Kurumca gerekli görüldüğü hallerde, işyerindeki çalışma şartlarını ve buna bağlı tıbbî sonuçlarını ortaya koyan denetim raporları ve gerekli diğer belgelerin incelenmesi sonucu Kurum Sağlık Kurulu tarafından tespit edilmesi zorunludur.

Sigortalıların meslek hastalığına yakalanmaları halinde, işverenleri tarafından bu durumun öğrenildiği günden başlayarak en geç üç iş günü içinde sosyal güvenlik il müdürlüğü/sosyal güvenlik merkezlerine bildirilmesi gerekmektedir. Kendi nam ve hesabına çalışan sigortalıların ise kendileri tarafından, meslek hastalığına tutulduğunu öğrendiği günden başlayarak üç iş günü içinde Kuruma bildirmeleri gerekmektedir.

Bildirim, iş kazasında olduğu gibi İş Kazası ve Meslek Hastalığı Bildirim Formu ile elektronik ortamda yapılmaktadır. Bildirim, elektronik ortamda (e-Bildirim programı üzerinden) yapılabileceği gibi doğrudan ya da posta yolu ile Kurumun merkez ve taşradaki birimlerine de yapılabilir.

##### İşyerinde geçirilen ve dıştan gelen bir etken olmaksızın meydana gelen kalp krizleri iş kazası sayılabilir mi?

5510 sayılı Kanunun 13 üncü maddesi hükmüne göre, sigortalının anılan maddede sayılan hal ve durumlardan birinde meydana gelen ve herhangi bir olay sonucu bedence veya ruhça arızaya uğraması hali iş kazası sayılmaktadır.

Ancak, burada göz önünde bulundurulması gereken husus, öncelikle bir olayın var olması ve bu olay ile sonuç arasında bir ilişki bulunması, diğer bir deyimle neden ile sonuç arasında bir bağlantının olmasıdır.

Sigortalı işyerinde ve işini yaparken veya iş yapmadan geçirdiği sürelerde işverenin emrinde iken dış etkenlerden kaynaklanan bir neden sonucu kalp krizi geçirirse, kalp krizinin sonucu (ölüm veya rahatsızlıklar) işyeri dışında gerçekleşse bile bunun bir iş kazası sayılması gerekmektedir.

##### İş kazası ve meslek hastalığı sigortasından sağlanan yardımlardan kimler yararlanabilir?

Kanunun 4 üncü maddesinin birinci fıkrasının (a) bendinde sayılan hizmet akdi ile bir veya birden fazla işveren tarafından çalıştırılan sigortalılar yani SSK’lılar, 4 üncü maddesinin birinci fıkrasının (b) bendinde sayılan hizmet akdine bağlı olmaksızın kendi adına ve hesabına bağımsız çalışan sigortalılar yani BAĞ-KUR’lular, 5 inci maddesinin (a), (b), (c), (e) ve (g) bendinde sayılan sigortalılar ile Ek 5 ve Ek 9 uncu maddesinde belirtilen şartlarda ev hizmetlerinde çalışan sigortalılar ve intörn öğrenciler iş kazası ve meslek hastalığı sigortasından sağlanan yardımlardan yararlanabilmektedir.

##### 5510 sayılı Kanunun 4 üncü maddesinin birinci fıkrasının (b) bendi hükmü gereğince sigortalı sayılan kişinin yani BAĞ-KUR’lunun işyerinde geçirdiği kaza iş kazası sayılır mı?

5510 sayılı Kanunun 13 üncü maddesinin birinci fıkrasının (a) bendi gereğince iş yerinde meydana gelen ve hastalık sigortası kapsamı dışında kalan olayların iş kazası sayılması gerekmektedir.

##### İş kazası sigorta kolundan sağlanan yardımlar için ne kadar prim ödeme gün sayısı şartı aranır?

İş kazası geçiren sigortalıların iş kazası sigortası kolundan sağlanan yardımlardan yararlanması için herhangi bir prim ödeme gün sayısı aranmamaktadır.

##### İşe başladığı gün iş kazası geçiren sigortalıya istirahatli bırakıldığı günler için geçici iş göremezlik ödeneği ödenebilir mi?

Geçirilen kazanın Kurumumuzca iş kazası olarak kabul edilmesi halinde, istirahatli kaldığı günler için sigortalının Kurumumuzdan geçici iş göremezlik ödeneği alması mümkündür.

##### Meslek hastalığının geç bildirilmesi halinde ne gibi yaptırımları vardır?

Meslek hastalığının 5510 sayılı Kanunun 4 üncü maddesinin birinci fıkrasının;

*(a) bendi ile 5 inci madde kapsamında bulunan sigortalılar bakımından, sigortalının meslek hastalığına tutulduğunu öğrenen veya bu durum kendisine bildirilen işveren tarafından,

*(b) bendi kapsamındaki sigortalı bakımından ise kendisi tarafından,

bu durumun öğrenildiği günden başlayarak üç işgünü içinde, iş kazası ve meslek hastalığı bildirim formu ile elektronik ortamda veya kağıt ortamında Kuruma bildirilmesi zorunludur. Bu yükümlülüğü yerine getirmeyen veya yazılı olarak bildirilen hususları kasten eksik ya da yanlış bildiren işverenden veya 4 üncü maddenin birinci fıkrasının (b) bendi kapsamındaki sigortalıdan yani BAĞ-KUR’ludan, Kurumca bu durum için yapılmış bulunan masraflar ile ödenmişse geçici iş göremezlik ödenekleri geri alınır. Ayrıca; meslek hastalığının bildirilmemesi veya geç bildirilmesi halinde 6331 sayılı Kanun uyarınca idari para cezası uygulanması gerekmektedir.

##### İş kazasının işverenin kontrolü dışındaki yerlerde meydana gelmesi halinde iş kazası bildirim süresi ne zaman başlar?

5510 sayılı Kanuna göre iş kazasının işveren tarafından öğrenildiği tarihten itibaren 3 işgünü içinde bildirmesi gerekir. Ancak 6331 sayılı Kanunda böyle bir hüküm olmadığından 3 iş gününden sonraki bildirimlerde idari para cezası uygulanmaktadır.

##### Kuruma bildirilen iş kazası olayının iş kazası sayılıp sayılmayacağı hakkında bir karara varılabilmesi için gerektiğinde soruşturma ne şekilde yapılır?

Kurumun denetim ve kontrol ile yetkilendirilen memurları tarafından veya Bakanlık İş Müfettişleri vasıtasıyla soruşturma yapılabilir.

##### İş kazası ve meslek hastalığı sigortasından sağlanan haklar nelerdir?

*Geçici iş göremezlik ödeneği ödenmesi,

*Sigortalıya sürekli iş göremezlik geliri bağlanması,

*Ölen sigortalının hak sahiplerine gelir bağlanması,

*Gelir bağlanmış olanın kız çocuklarına evlenme ödeneği verilmesi,

*Ölen sigortalı için cenaze ödeneği ödenmesi.

##### Bir inşaat işyerinde çalışan sigortalının yatakhanede yattığı sırada, yatakhanede bulunan sobanın devrilmesi sonucu çıkan yangında vücudunun yanması suretiyle geçirdiği kaza iş kazası sayılır mı?

Olayın işyerine ait yatakhanede meydana gelmesi nedeniyle ve yatakhane işyerinden sayıldığından 5510 sayılı Kanunun 13 üncü maddesinin (a) fıkrası hükmüne göre iş kazası sayılması gerekmektedir.

##### Bir fabrikada çalışan sigortalının ücretli izinli bulunduğu sırada, arkadaşlarını ziyaret maksadıyla geldiği işyerinde merdivenlerden kayarak düşmesi sonucu bacağının kırılması olayı iş kazası sayılır mı?

Sigortalının izinli olduğu süre zarfında işyeri ile olan hukuki münasebeti, yani hizmet akdi devam ettiğinden, dolayısıyla sigortalılık vasfını kaybetmediğinden, 5510 sayılı Kanunun 13 üncü maddesinin birinci fıkrasının (a) bendi hükmüne göre iş kazası sayılması gerekir.

##### Oto tamircisi işyerinde çalışan sigortalının, yolda arızalanan bir aracı tamir etmek için işveren tarafından görevlendirilmesi üzerine, yolda bozulan aracı tamir ettiği sırada yoldan geçen bir aracın çarpması sonucu uğradığı kaza olayı, iş kazası sayılır mı?

Kaza işin yürütümü sırasında meydana geldiğinden 5510 sayılı Kanunun 13 üncü maddesinin (b) fıkrası hükmüne göre iş kazası sayılması gerekmektedir.

##### İşyerinde şoför olarak çalışan sigortalının, işyerine ait araçla işverenin talimatı üzerine onun yazlık evine şahsi eşyalarını götürdüğü sırada geçirdiği trafik kazası iş kazası sayılır mı?

İş kazası, sigortalının işveren tarafından görev ile başka bir yere gönderilmesi nedeniyle asıl işini yapmaksızın geçen zamanlarda meydana geldiğinden 5510 sayılı Kanunun 13 üncü maddesinin birinci fıkrasının (c) bendi hükmüne göre iş kazası sayılması gerekmektedir.

##### Emziren kadın sigortalının çocuğunu emzirmek için ayrılan zamanda evine gidip gelirken yolda silahlı saldırı sonucu yaralanması olayı iş kazası sayılır mı?

İş kazası, emziren kadın sigortalının iş mevzuatı gereğince çocuğuna süt vermek için ayrılan zamanlarda meydana geldiğinden 5510 sayılı Kanunun 13 üncü maddesinin birinci fıkrasının (d) bendi hükmüne göre iş kazası sayılması gerekmektedir.

##### İşyerine gitmek üzere evinden ayrılarak belediyeye ait toplu taşıma aracına binmek üzere durakta bekleyen sigortalının motosikletli bir sürücünün çarpması sonucu yaralanması olayı iş kazası sayılır mı?

Sigortalının işverence sağlanan bir taşıtla işin yapıldığı yere gidiş geliş sırasında meydana gelen ve sigortalıyı hemen veya sonradan bedenen ya da ruhen engelli hale getiren olay iş kazası olarak tanımlanmıştır. Söz konusu hüküm, işverence sağlanan bir taşıtla gidip gelme esasına dayandığından belediye otobüsüne binerken meydana gelen kazanın 5510 sayılı Kanunun 13 üncü maddesinin birinci fıkrasının (e) bendi hükmüne göre iş kazası sayılması mümkün değildir.

##### 5510 sayılı Kanunun 4 üncü maddesinin birinci fıkrasının (b) bendi kapsamındaki sigortalının (BAĞ-KUR’lu), kendisine ait tamirci dükkanında çalışmakta iken, krikonun kayması sonucu ayağının aracın altında kalarak yaralanması olayı iş kazası sayılır mı?

5510 sayılı Kanunun 13 üncü maddesinin birinci fıkrasının (a) bendi hükmüne göre iş kazası sayılması gerekmektedir.

##### 5510 sayılı Kanunun 4 üncü maddesinin birinci fıkrasının (b) bendi kapsamındaki sigortalının (BAĞ-KUR) iş kazası geçirmesi halinde nasıl bildirimde bulunulacaktır?

4/1(b) kapsamındaki sigortalının iş kazası geçirmesi halinde kendisi tarafından bir ayı geçmemek şartıyla, rahatsızlığının bildirim yapmaya engel olmadığı günden sonraki üç iş günü içinde, elektronik ortamda veya kâğıt ortamında dosyasının bulunduğu Sosyal Güvenlik İl/Sosyal Güvenlik Merkez Müdürlüğüne bildirimde bulunulması gerekir.

##### 4/1(b) kapsamındaki sigortalılardan (BAĞ-KUR), hangilerine emzirme ödeneği verilir?

Sigortalı kadına veya sigortalı olmayan karısının doğum yapması nedeniyle sigortalı erkeğe, kendi çalışmalarından dolayı gelir veya aylık alan kadına ya da gelir veya aylık alan erkeğin sigortalı olmayan eşine, her çocuk için yaşaması şartıyla emzirme ödeneği verilir.

##### Emzirme ödeneğinden nasıl yararlanılır?

Emzirme ödeneğinden yararlanabilmek için 120 gün kısa vadeli sigorta primi ödenmiş olması ve 4/1(b) (BAĞ-KUR) kapsamındaki sigortalıların prim ödeme gün şartının yanında prim ve prime esas herhangi bir borcunun bulunmaması gerekmektedir.

##### 4/1(b) kapsamındaki sigortalılardan (BAĞ-KUR) kimler analık sigortasından yararlanabilir?

Kanunun 4 üncü maddesinin birinci fıkrasının (b) bendinin (1), (2) ve (4) numaralı alt bentlerinde sayılan sigortalı kadın analık sigortasından yararlanır.

##### 4/1(b) kapsamındaki şirket ortağı olan sigortalı kadın analık sigortasından yararlanabilir mi? Emzirme ödeneği alabilir mi?

4/1(b) kapsamında şirket ortağı olan sigortalı kadına analık sigortasından geçici iş göremezlik ödeneği ödenmez. Ancak emzirme ödeneği ödenir.

##### Analık sigortasından geçici iş göremezlik ödeneği alabilmek için şartlar nelerdir?

Analık sigortasından yararlanmak için sigortalılığın devam etmesi, bir yıl içinde en az 90 gün kısa vadeli sigorta primi ödenmiş olması, istirahatli olunan dönemde çalışılmaması ve kendi nam ve hesabına çalışan sigortalılar için prime ilişkin borcun bulunmaması gerekmektedir.

##### 4/1(b) kapsamındaki sigortalılar (BAĞ-KUR) hastalık halinde iş göremezlik ödeneğinden yararlanabilir mi?

4/1(b) kapsamında kendi nam ve hesabına çalışan sigortalılara hastalıkları halinde iş göremezlik ödeneği ödenmez.

##### 4/1(b) kapsamında kendi nam ve hesabına çalışan sigortalının iş kazası veya meslek hastalığı sonucu iş göremezlik ödeneği alması için aranan şartlar nelerdir?

İş kazası geçiren veya meslek hastalığına tutulan 4/1(b) sigortalılarının geçici iş göremezlik ödeneği alabilmesi için yatarak tedavi süresince veya yatarak tedavi sonrası bu tedavinin gereği olarak ayaktan istirahat raporu almaları, prim ve prime ilişkin her türlü borçlarını ödemiş olmaları gerekmektedir.

##### Geçici iş göremezlik ödeneği ne kadar ödenmektedir?

İş kazası, meslek hastalığı ya da analık hallerinde sigortalılara ödenecek geçici iş göremezlik ödeneği, sigortalıların beyan edeceği veya sigortalı adına beyan edilecek günlük kazancın ayakta tedavilerde 2/3’ü, yatarak tedavilerde ise ½’si ödenir.

##### İsteğe bağlı sigortalıların iş kazası geçirmeleri halinde iş göremezlik ödeneği almaları mümkün müdür?

İsteğe bağlı sigortalılar kısa vadeli sigorta primi ödemediklerinden kısa vadeli sigorta kolları kapsamında sayılmazlar. Bu nedenle söz konusu sigortalılara geçici iş göremezlik ödeneği ödenmemektedir.

##### 4/1(b) kapsamında kendi nam ve hesabına çalışan sigortalıların iş kazası bildirimini yasal süresi geçtikten sonra bildirmeleri halinde geçici iş göremezlik ödeneği ödenir mi?

4/1(b) kapsamındaki sigortalıların iş kazasını geç bildirmesi halinde, geçici iş göremezlik ödeneği bildirim tarihinden itibaren ödenir.

##### 4/1(b) kapsamında kendi nam ve hesabına çalışan sigortalıların borcunun bulunması halinde geçici iş göremezlik ödeneği ödenir mi?

5510 sayılı Kanunun 18 inci maddesinde 4/1(b) kapsamındaki sigortalıların geçici iş göremezlik ödeneği alabilmesi için prim ve prime ilişkin her türlü borçlarının ödenmiş olması şartı bulunduğundan, borcu bulunan bu sigortalılara geçici iş göremezlik ödeneği ödenmez. Ancak, borçlu olan 4/1(b) kapsamındaki sigortalıların borcunu ödemesi ve beş yıllık zamanaşımı süresini de geçirmemesi halinde geçmişte hak ettiği geçici iş göremezlik ödeneği taraflarına ödenmektedir.

##### Sigortalının iş kazası geçirmesinde kusuru bulunan hak sahiplerine Kurumca bağlanacak gelir ve verilecek ödenekler için hak sahiplerine rücu edilir mi?

5510 sayılı Kanunun 21 inci maddesi gereğince kusuru bulunan hak sahiplerine bağlanacak gelir ve verilecek ödenekler rücu edilmez.

##### Sigortalının kendisinden kaynaklanan sebeplerle tedavi süresinin uzaması, iş göremezliğinin artması halinde ne gibi işlem yapılır?

Sigortalının kendisinden kaynaklanan sebeplerle veya hekim tavsiyesine uymaması sebebiyle tedavi süresinin uzaması, iş göremezlik oranının artması halinde, geçici iş göremezlik ödeneği Kurumca dörtte birine kadar eksiltilerek ödenir.

##### Sigortalının iş kazası, üçüncü bir kişinin kusuru yüzünden meydana gelmiş ise, ne gibi bir işlem yapılır?

Sigortalıya veya hak sahiplerine yapılan ve ileride yapılması gereken ödemeler ile bağlanan gelirin başladığı tarihteki ilk peşin sermaye değerinin yarısı, kusurlu görülen üçüncü kişiye rücu edilir.

##### İş kazasının geç bildirilmesi halinde ne gibi işlem yapılmaktadır?

4/1(a) kapsamında bir veya birden fazla işveren tarafından çalıştırılan sigortalının yani SSK’lının geçirdiği iş kazasının işvereni tarafından Kanunda belirtilen süreler içerisinde Kuruma bildirilmemesi halinde, Kuruma bildirim yapılıncaya kadar sigortalıya ödenen geçici iş göremezlik ödenekleri Kurumca işvereninden tahsil edilir.

Kanunun 4 üncü maddesinin birinci fıkrasının (b) bendi kapsamında kendi nam ve hesabına çalışan sigortalılara ise bildirim tarihine kadar geçici iş göremezlik ödeneği ödenmez. Ayrıca iş kazasını bildirmeyen veya geç bildiren işverene 6331 sayılı Kanun gereği idari para cezası uygulanmaktadır.

##### İş kazası, meslek hastalığı, hastalık ve analık sigortasında hangi süreler dikkate alınmaz?

*Sigortalının hükümlülükle sonuçlanmayan tutuklulukta geçen süreleri,

*Sigortalının ödenek ödenen iş göremezlik süreleri,

*Grev ve lokavtta geçen süreleri,

*Askerlikte geçen hizmet süreler,

son bir yılın hesabında dikkate alınmaz.

##### Grevde bulunan sigortalının grevden önce hak ettiği ücretini almak için işyerinde bulunduğu sırada greve katılmayan diğer işçiler tarafından dövülmesi olayı bir iş kazası sayılır mı?

Bu olaya maruz kalan sigortalının sigortalılık niteliği yitirilmemiş ise olay iş kazasıdır.

##### Oto tamirhanesinde çalışan sigortalının öğle yemeği için işyeri dışına çıktığı sırada yolda gördüğü arızalanmış bir aracı tamir ederken krikonun kayması sonucu bacağının kırılması olayı iş kazası olarak değerlendirilebilir mi?

5510 sayılı Kanunun 13 üncü maddesinin birinci fıkrasının (c) bendine göre; bir işverene bağlı olarak çalışan sigortalının, görevli olarak işyeri dışında başka bir yere gönderilmesi nedeniyle asıl işini yapmaksızın geçen zamanlarda meydana gelen kazalar iş kazası sayılmaktadır.

Ancak burada işveren tarafından herhangi bir görevlendirme söz konusu olmadığından anılan Kanunun 13 üncü maddesinin birinci fıkrasının (c) bendine göre iş kazası sayılması mümkün değildir.

##### İşyerinin bulunduğu ilden başka bir ile işverenin talimatı üzerine mal almak için giden sigortalının kalmakta olduğu otelde yangın çıkması sonucu vefat etmesi olayı iş kazası olarak değerlendirilebilir mi?

5510 sayılı Kanunun 4 üncü maddesinin birinci fıkrasının (a) bendi kapsamında çalışan sigortalının görevli olarak işyeri dışında başka bir yere gönderilmesi nedeniyle asıl işini yapmaksızın geçen zamanlarda meydana gelen kazalar iş kazası olarak kabul edilmektedir.

##### Meslek hastalığına yakalanan sigortalıya Kurumca yapılacak yardımlar nelerdir?

Hastalığın “meslek hastalığı” olduğu Kurumca tespit edildiği takdirde sigortalıya;

*İstirahatli olduğu sürelerde geçici iş göremezlik ödeneği ödenir.
*Sürekli iş göremezlik ödeneği bağlanır.
*Sigortalının ölümü halinde hak sahiplerine gelir bağlanır.
*Kız çocuklarına evlenme ödeneği verilir.
*Cenaze yardımı yapılır.

##### Sigortalının işten ayrıldıktan sonra meydana gelen meslek hastalığı ile ilgili olarak Kanunla sağlanan haklardan yararlanabilmesi için hangi şartlar aranmaktadır?

Sigortalının eski işinden fiilen ayrılmasıyla hastalığın meydana çıkması arasında bu hastalık için Kurum tarafından çıkarılan Yönetmelikte belirtilen sürelerden daha uzun bir zamanın geçmemiş olması şarttır.

##### İş kazası, meslek hastalığı, hastalık ve analık hallerinden birkaçı birleşirse, geçici iş göremezlik ödeneğinin hangisi verilir?

Sigortalıya geçici iş göremezlik ödeneğinden en yüksek olanı ödenir.

##### Kuruma bildirilen iş kazası iddiasının soruşturulması kimler tarafından yapılır?

Kuruma bildirilen olayın iş kazası sayılıp sayılmayacağı hakkında bir karara varılabilmesi için gerektiğinde Kurumun denetim ve kontrol ile yetkilendirilen memurları tarafından veya Bakanlık İş Müfettişleri tarafından soruşturma yapılır. Bakanlık İş Müfettişlerinin rapor ve tutanaklarında gerekli bilgilerin yer alması veya yargı kararının bulunması halinde tekrar inceleme talep edilmez.

##### İş kazası geçiren sigortalının prim ödeme gün sayısının yeterli olmaması halinde sağlık yardımlarından faydalanır mı?

İş kazası sigorta kolunda hastalık sigortasında olduğu gibi herhangi bir prim ödeme gün sayısı aranmamakta, iş kazası geçiren sigortalı işvereni tarafından derhal en yakın sağlık kuruluşuna götürülerek tedavisinin yaptırılması gerekmektedir.

##### 5510 sayılı Kanunun 4 üncü maddesinin birinci fıkrasının (a) bendi kapsamında bir veya birden fazla işveren tarafından çalıştırılan kadın sigortalıların, aynı Kanunun 13 üncü maddesi uyarınca çocuğuna süt vermek için ayrılan sürede karşılaştığı olaylar iş kazası sayıldığı halde, Kanunun 4 üncü maddesinin birinci fıkrasının (b) bendi kapsamındaki kendi adına ve hesabına bağımsız çalışan kadın sigortalıların süt izni sırasında meydana gelen olay neden iş kazası sayılmamaktadır?

5510 sayılı Kanunun 4 üncü maddesinin birinci fıkrasının (a) bendi kapsamında olup, emziren kadın sigortalıya 4857 sayılı İş Kanunun 74 üncü maddesinin son fıkrası hükmü gereğince 1 yaşından küçük çocuklarını emzirmeleri için günde toplam bir buçuk saat süt izni verilmesi öngörüldüğü halde, Kanunun 4 üncü maddesinin birinci fıkrasının (b) bendi kapsamındaki sigortalılar yönünden böyle bir düzenleme bulunmamaktadır.

##### Analık sigortası kapsamında geçici iş göremezlik ödeneğinden yararlanma şartları nelerdir ?

*Doğumdan önceki bir yıl içinde en az doksan gün kısa vadeli sigorta primi bildirilmiş olması,

*Bu süre içinde iş yerinde çalışmamış olması,

*Doğum olayının gerçekleşmiş olması,

*4/1(b) kapsamında kendi nam ve hesabına çalışan sigortalıların analıkları halinde genel sağlık sigortası dahil prim ve prime ilişkin her türlü borçlarının ödenmiş olması.

##### İstirahat raporları hangi sağlık kuruluşlarından alınabilir?

İstirahat raporlarının Sağlık Bakanlığı tarafından yetkilendirilen resmi ve anlaşmalı ya da anlaşmasız özel sağlık kuruluşları tarafından düzenlenmesi gerekmektedir.

Ülkemizin taraf olduğu sosyal güvenlik sözleşmeleri hükümleri çerçevesinde akit ülke sigorta kurumu mevzuatına göre düzenlenen ve sözleşmenin uygulanmasına ilişkin formülerlerle Kuruma bildirilen istirahat raporları da aynen kabul edilmektedir.

Ülkemiz ile sosyal güvenlik sözleşmesi bulunmayan ülkelerdeki tedaviler sonucu verilen istirahat raporları ise, ülkemiz dış temsilciliklerince onanması halinde geçerli sayılmaktadır.

##### İş kazası geçiren sigortalıya yapılan sağlık yardımları nelerdir?

İş kazası geçiren sigortalının prim ödeme gün sayısına bakılmaksızın derhal tedaviye alınmasına müteakip belirli süreye bağlı olmaksızın tedavisi devam eder. Daha sonra bu iş kazasına bağlı arızanın nüksetmesi halinde yeniden sağlık yardımı yapılır.

##### İş kazası geçiren sigortalı yurtdışında tedaviye gönderilir mi?

Yurt içinde tedavisi mümkün olmadığı durumlarda yurtdışına tedaviye gönderilir.

##### Tek hekim tarafından bir defada en fazla kaç güne kadar rapor verilebilmektedir?

Sigortalılara tek hekim tarafından bir defada en fazla 10 güne kadar rapor verilebilmektedir. İstirahat sonrasında kontrol muayenesi raporda belirtilmiş ise, hekim, bunu bir defa daha tekrarlayabilmekte ve yine en fazla 10 güne kadar olmak kaydı ile toplamda en çok 20 gün istirahat verebilmektedir.

##### İkinci rapordan sonraki rapor kim tarafından verilebilmektedir?

İkinci rapordan sonraki raporlar ancak sağlık kurulu tarafından verilebilmektedir.

##### Bir sigortalıya bir takvim yılı içerisinde tek hekim tarafından en fazla kaç gün rapor verilebilmektedir?

Bir sigortalıya bir takvim yılı içerisinde tek hekim (aynı veya farklı hekimler) tarafından en fazla 40 gün rapor verilebilmekte; 40 günü aşan raporlar ise sağlık kurulu tarafından verilmektedir.

##### 5510 sayılı Kanuna göre işyerinden ne anlaşılması gerekmektedir?

İşyeri kavramı aynı Kanunun 11 inci maddesinde; “sigortalı sayılanların maddî olan ve olmayan unsurlar ile birlikte işlerini yaptıkları yerler” olarak tanımlanmıştır.

Ayrıca, aynı maddede işyerinde üretilen mal veya verilen hizmet ile nitelik yönünden bağlılığı bulunan ve aynı yönetim altında örgütlenen işyerine bağlı yerler, dinlenme, çocuk emzirme, yemek, uyku, yıkanma, muayene ve bakım, beden veya meslek eğitimi yerleri, avlu ve büro gibi diğer eklentiler ile araçların da işyerinden sayılacağı belirtilmiştir.

##### İşyeri sınırları içinde yer alan lojmanda meydana gelen bir kaza iş kazası sayılır mı?

İşyeri sınırları içinde bulunan lojmanlar, nitelik yönünden işyerine bağlılığı bulunmadığından Kanunda sayılan alanlar kapsamında değerlendirilmemektedir. Bu nedenle lojmanda meydana gelecek bir olay iş kazası olarak değerlendirilmeyecektir.

##### Kanunun 5 inci maddesinin birinci fıkrasının (b) bendinde sayılan mesleki ve teknik ortaöğretim sırasında alan eğitimi gören öğrencilerin öğrenim gördükleri okulda kazaya uğramaları durumunda iş kazası hükümleri uygulanır mı?

Kanunun 5 inci maddesinin birinci fıkrasının (b) bendinde sayılanlardan mesleki ve teknik ortaöğretim sırasında alan eğitimi gören öğrenciler için işyeri; eğitim gördükleri atölye, laboratuvar ve benzeri yerlerdir. Bu nedenle atölye ya da laboratuvar dışında meydana gelen olaylar Kanunun 13 üncü maddesinin birinci fıkrasının (a) bendi kapsamına girmediğinden iş kazası sayılmayacaktır.

##### Elektrik ustasının tamir için gittiği evden işyerine dönerken geçirdiği kaza iş kazası sayılır mı?

Sigortalının işveren tarafından görev ile başka bir yere gönderilmesi nedeniyle asıl işini yapmaksızın geçen zamanlarda meydana gelen kazaların da iş kazası sayılması gerekmektedir.

Bu hüküm, görev ile başka bir yere gönderilen 4/1-(a) sigortalısının, asıl görevini yürüttüğü süreler dışında da sigorta kapsamında olduğunu ifade etmektedir.

##### Sigortalının işveren tarafından benzini sağlanan şahsi aracı ile işe gidip giderken kaza geçirmesi halinde iş kazası hükümleri uygulanır mı?

Sigortalıların işverence sağlanan bir taşıtla işin yapıldığı yere gidiş-gelişi sırasında meydana gelen kazalar iş kazasıdır.

Bu durum için kriter, kazanın işverence sağlanan (işverene ait veya işverence kiralanan) bir taşıtta meydana gelmesidir. Kazanın, sigortalıların işin yapıldığı yere getirilip götürülmeleri sırasında meydana gelmesi, sigortalıların evlerinden işin yapıldığı yere, işin bitiminde de işin yapıldığı yerden de evlerine getirilip götürülmeleri sırasında meydana gelmesi halinde iş kazası sayılması gerekmektedir. Ancak sigortalının şahsi aracıyla (yakıtın işveren tarafından karşılanması durumunda dahi) işyerine gidiş gelişi sırasında meydana gelen kazalar hakkında iş kazası hükümleri uygulanmayacaktır.

##### 5510 sayılı Kanunun 5 inci maddesinin birinci fıkrasının (b) bendi kapsamında bulunan çırak ve stajyer öğrenciler ile aynı maddenin (e) bendi kapsamındaki İş-Kur kursiyerlerinin staj/kurs gördükleri sırada iş kazası geçirmeleri veya meslek hastalığına tutulmaları halinde iş kazası ve meslek hastalığı kim tarafından bildirilecektir?

*5/1-(b) kapsamında olan sigortalılar için staj gördükleri işyeri işverenleri tarafından,

*5/1-(e) kapsamında ise çalıştığı işyeri işverenleri tarafından,

bildirim yapılacak ve yükümlülüğün süresinde yerine getirilmemesi durumunda idari para cezaları kurs, staj gördükleri veya çalıştıkları işyeri işverenlerine uygulanacaktır.

Bununla birlikte söz konusu kapsamda sayılanların istirahat raporu almış olması durumunda çalışılmadığına dair bildirim işlemlerinin primlerin bildirildiği okul veya İş-Kur tarafından yapılması gerekmektedir.

##### İdari izin ve mali tatil sürelerinde iş kazası bildirim süreleri uzar mı?

Bildirim süreleri iş günü olarak belirlendiğinden cumartesi, pazar ile resmi tatil günleri hesaba katılmamakta, bu günlere rastlayan kazaların anılan günleri takip eden günden itibaren 3 iş günü içinde bildirilmesi gerekmektedir.

İdari izinler resmi tatiller kapsamında olmadığından kısa vadeli sigorta kolları mevzuatı kapsamında sayılan süreleri uzatmayacaktır. Örneğin iş kazası bildiriminin son gününün idari izne rastlaması, bildirim süresini idari iznin bitiminden sonraki ilk iş gününe uzatmayacaktır. İdari izinde bildirim yükümlülüğü devam etmekte olup, Kanunda belirlenen sürede bildirimin yapılması gerekmektedir.

Bununla birlikte, 15/03/2008 tarihli ve 5604 sayılı Mali Tatil İhdas Edilmesi Hakkında Kanunun 1 inci maddesinin birinci fıkrasına göre, her yıl temmuz ayının birinden yirmisine kadar (yirmisi dahil) malî tatil uygulanır.

İş kazası ve meslek hastalığı bildirimleri anılan Kanunda sayılan ertelenen süreler dışında tutulduğundan, iş kazası veya meslek hastalığı bildiriminin son gününün mali tatile denk gelmesi durumunda, Kanunda belirlenen süreler uzamayacaktır.

##### Alt işverene bağlı çalışan bir sigortalının iş kazası geçirmesi durumunda iş kazası bildirimi kim tarafından yapılacaktır?

5510 sayılı Kanunun 12 nci maddesine göre, sigortalılar, üçüncü bir kişinin aracılığı ile işe girmiş ve bunlarla sözleşme yapmış olsalar dahi, asıl işveren, bu Kanunun işverene yüklediği yükümlülüklerden dolayı alt işveren ile birlikte sorumludur.

Alt işverenin sigortalısının iş kazası geçirmesi halinde ise asıl işveren ve alt işveren birlikte sorumlu olacağından iş kazası bildiriminin alt işveren veya asıl işveren tarafından yapılmış olması yeterli kabul edilecektir. İş kazasının bildirilmemesi halinde ise asıl işveren ve alt işverene birlikte yaptırımlar uygulanacaktır.

##### Sağlık Hizmet Sunucularınca iş kazası meslek hastalığı bildirimleri nasıl yapılmaktadır?

6331 sayılı Kanun gereği, sağlık hizmet sunucuları kendilerine intikal eden iş kazası vakalarını intikal tarihinden itibaren 10 gün içinde Sosyal Güvenlik Kurumuna bildireceklerdir.

Sağlık hizmet sunucularının 2016/21 sayılı Genelge ekinde yer alan formu göndermesi, MEDULA uygulamasında iş kazası provizyonu seçimi, iş kazası vaka türünde istirahat raporu düzenlemesi, MEDULA kaydında iş kazası ifadesine yer vermesi veya iş kazası tanımına uyacak şekilde tanı alanında açıklama yapması durumunda söz konusu bildirim yapılmış sayılacaktır.

##### 6331 sayılı Kanuna göre iş kazasını bildirmemenin yaptırımı nedir?

İş kazasının bildirilmemesi halinde 6331 sayılı Kanunun 26 ncı maddesine göre işveren ve/veya sağlık hizmet sunucusuna işyeri tehlike sınıfı ve çalışan sayısına göre belirlenecek tutarda idari para cezası uygulanmaktadır.

İş kazası bildirimlerine ilişkin idari para cezası uygulanması aşamasında aynı vakadan dolayı iş kazasına uğrayan birden fazla sigortalı olması durumunda, her bir sigortalı için yapılması gereken bildirim yükümlülüğünü yerine getirmeyen işverene, sigortalı başına idari para cezası uygulanmayacak, iş kazası vakası bazında değerlendirilerek tek ceza uygulanacaktır.

##### Hastalık sigortasından sağlanan haklar nelerdir?

5510 sayılı Kanunun 16 ncı maddesine göre, hastalık sigortasından sigortalıya hastalık haline bağlı olarak üçüncü günden başlamak üzere, günlük geçici iş göremezlik ödeneği verilmektedir.

##### Evlat edinme halinde kısa vadeli sigorta kollarından sağlanan haklar nelerdir?

Evlat edinme durumunda analık sigortasından geçici iş göremezlik ve emzirme ödeneği ödenmez.

##### Sürekli iş göremezlik geliri alan sigortalıların iş kazası nedeniyle istirahat raporu alması durumunda geçici iş göremezlik ödeneği ödenir mi?

Kanunun 19 uncu maddesine göre,

*Sürekli iş göremezlik geliri bağlanmış sigortalılardan,

*Aynı engellilik veya meslek hastalığı nedeniyle istirahat raporu alanlara,

*Yazılı istek tarihinden itibaren

18 inci maddeye göre hesaplanacak bir günlük geçici iş göremezlik ödeneği ile aylık sürekli iş göremezlik gelirinin otuzda biri arasındaki fark, her gün için geçici iş göremezlik ödeneği olarak verilir.

Bu madde daha önce geçirilen iş kazası nedeniyle kişinin tekrar istirahatli bırakılması (aynı iş kazası nedeniyle meydana gelen rahatsızlığı nüks etmesi) durumunda ödenek alma durumunu açıklamaktadır. Buna göre, daha önce geçirilen bir iş kazası sonucu sigortalıya gelir bağlanması ve sonrasında söz konusu iş kazası nedeniyle kişinin tekrar istirahat raporu alması durumunda sürekli iş göremezlik gelirinin otuzda biri ile bir günlük geçici iş göremezlik ödeneği arasındaki fark kendisine ödenecektir.

Söz konusu durumda ödeneğin ödenmesi için yazılı istek şartı arandığından sigortalıların vakit geçirmeksizin dilekçeyle talepte bulunmaları gerekmektedir.

##### Geçici iş göremezlik ve emzirme ödeneği hakkı kaç yıl içinde talep edilmezse düşer?

Zamanaşımı ve hakkın düşmesi Kanunun 97 nci maddesinde açıklanmıştır. Buna göre geçici iş göremezlik ödeneği ve emzirme ödeneği hakkı, hakkın doğduğu tarihten itibaren beş yıl içinde istenmezse düşmektedir.

Hakkın doğduğu tarih emzirme ödeneğinde doğum tarihidir. Geçici iş göremezlik ödeneğinde ise istirahatin sona erdiği tarihtir.

İstirahat raporlarında istirahatin sona erdiği tarihten, emzirme raporlarında doğum tarihinden itibaren 5 yıl içinde ödenek istenmezse hak düşecektir. İstirahat ve emzirme raporuna personel tarafından işlem yapıldıktan sonra ilgili tarafından bankadan tahsil edilmeyen ve emanete aktarılan tutarların da istirahatin veya doğumun bittiği tarihten itibaren 5 yıl içinde istenmesi gerekmektedir. Bu süre zarfında talep edilmeyen ödenekler ödenmeyecektir.

##### Hangi hallerde istirahatli olan sigortalılar için çalışılmadığına dair bildirim yapılma zorunluluğu bulunmamaktadır?

*Müstahak olmadığı (ilgili vaka türünden ödemeye hak kazanmama, gün sayısının olmaması vs.) tespit edilen kişiler,

*Hastalık vaka türünde ve sıra numarası 1 olan, bir veya iki günlük raporlar (Ancak rapor sıra numarasının 2 veya daha büyük olması durumunda rapor süresi 2 gün de olsa bildirim aranacaktır.),

*Yatarak istirahat süresi,

*İşten çıkıştan sonraki süreler için (Başka işe giriş yoksa ancak işten çıkışın verildiği tarih için ise bildirim aranacaktır.).

##### İntörn statüsündeki öğrenciler hakkında kısa vadeli vade sigorta hükümlerinden hangisi uygulanmaktadır?

Kanunun Ek 29 uncu maddesine göre intörn statüsündeki öğrenciler hakkında iş kazası ve meslek hastalığı sigortası ile hastalık sigortası hükümleri uygulanmaktadır. Söz konusu kişilere analık ve genel sağlık sigortası hükümleri uygulanmamaktadır.

##### İstirahat raporu devam ederken askere alınan sigortalıya geçici iş göremezlik ödeneği ödenecek midir?

Askere alınma tarihinden önce alınmış bir istirahat raporunun varlığı ve rapor devam ederken askere alınan bir sigortalı olması durumunda söz konusu rapor için askerlik başlangıç tarihine kadar ödeme yapılır, askerlikte bulunulan süre için ödeme yapılmaz.

#### GENEL SAĞLIK SİGORTASI İLE SAĞLIK AKTİVASYON VE PROVİZYON

##### Kimler Genel sağlık sigortalısı sayılmaktadır?

Kanunun 60 ıncı maddesinin ilgili fıkralarında belirtilen kişiler ve 60 ıncı maddede atıf yapılan ilgili fıkraları kapsamında sayılanlar genel sağlık sigortalısı sayılmaktadır.

##### Kimler genel sağlık sigortalısının bakmakla yükümlü olduğu kişi sayılmaktadır?

Genel sağlık sigortalısının bakmakla yükümlü olduğu kişiler 5510 sayılı Kanunda belirtilmiştir. Sigortalı sayılmayan veya isteğe bağlı sigortalı olmayan, kendi sigortalılığı nedeniyle gelir veya aylık bağlanmamış olan;

*Eşi,

*18 yaşını, lise ve dengi öğrenim görmesi halinde veya 5/6/1986 tarihli ve 3308 sayılı Meslekî Eğitim Kanununda belirtilen aday çıraklık ve çıraklık eğitimi ile işletmelerde meslekî eğitim görmesi hâlinde 20 yaşını, Yüksek Öğrenim görmesi halinde 25 yaşını doldurmamış ve evli olmayan çocukları ile yaşına bakılmaksızın çalışma gücünü en az % 60 oranında yitirdiği kurum sağlık kurulu tarafından tespit edilen evli olmayan çocukları,

*Her türlü kazanç ve irattan elde ettiği gelirler toplamı yürürlükte bulunan asgari ücretin net tutarından daha az olan ve diğer çocuklarından sağlık yardımı almayan ana ve babası,

genel sağlık sigortalısının bakmakla yükümlü olduğu kişi olarak kabul edilir.

##### Kimler genel sağlık sigortası kapsamı dışındadır?

*Ceza infaz kurumları ile tutukevleri bünyesinde bulunan tutuklu ve hükümlüler,

*Oturma izni almış yabancı ülke vatandaşlarından yabancı bir ülke mevzuatı kapsamında sigortalı olmayan kişilerden, Türkiye’de bir yıldan kısa süreyle yerleşik olanlar,

*Yurtdışı borçlanması yaparak aylık bağlanan kişilerden Türkiye’de ikamet etmeyenler,

*Banka sandıklarına tabi çalışanlar ve gelir-aylık alanlar ile bunların bakmakla yükümlü oldukları kişiler,

*TBMM üyeleri, aylık alanlar ve bakmakla yükümlü olduğu kişiler,

*Anayasa Mahkemesi, Yargıtay, Danıştay, Sayıştay, Genelkurmay Başkanlığı, Kara Kuvvetleri Deniz, Hava Jandarma Genel Komutanlığı Sahil Güvenlik, HSYK aylık alanlar ve bakmakla yükümlü olduğu kişiler,

genel sağlık sigortalısı sayılmazlar.

##### Kimlerin bakmakla yükümlü olduğu kişisi yoktur?

*Meslekî Eğitim Kanununda belirtilen aday çıraklık ve çıraklık eğitimi ile işletmelerde meslekî eğitim görenlerin, meslekî ve teknik ortaöğretim ile yükseköğrenimleri sırasında staja tabi tutulan öğrencilerin,

*Yeşil kartlıların,

*Uluslararası koruma başvurusu veya statüsü sahibi ve vatansız olarak tanınan kişilerin,

*Sosyal Hizmetler ve Çocuk Esirgeme Kurumu kapsamındakilerin,

*Ülkemizde öğrenim gören Yabancı uyruklu öğrencilerin,

*Stajyer avukatların,

*Ek-13 Türk soylular,

*Hak sahibi olarak gelir/aylık alanlar,

*18 yaşından küçük olup 2022 sayılı Kanuna göre aylık alan kişilerin,

*Yedek subay öğrencileri ve adayları, askeri öğrenci adayları ile Jandarma ve Sahil Güvenlik Akademisi öğrenci adaylarının,

bakmakla yükümlü olduğu kişisi bulunmamaktadır.

##### Genel sağlık sigortasından yararlanma şartları nelerdir?

Genel sağlık sigortalısı ve bakmakla yükümlü olduğu kişilerin, sağlık hizmeti sunucusuna başvurduğu tarihten önceki son bir yıl içinde toplam 30 gün genel sağlık sigortası prim ödeme gün sayısının olması gerekir.

Bununla beraber; kendi nam ve hesabına bağımsız çalışanlar yani Bağ-Kur’lular, Ek-5, Ek-6, Ek-9 (Ev işlerinde 10 günden fazla) ve gelir testi sonucu prim ödeme yükümlüsü olan genel sağlık sigortalıları ile bunların bakmakla yükümlü olduğu kişileri 30 gün prim ödeme şartıyla birlikte, sağlık hizmeti sunucusuna başvurduğu tarihte, tecil ve taksitlendirmeleri devam edenler hariç, 60 günden fazla prim ve prime ilişkin her türlü borcunun bulunmaması şarttır.

60/1-b (İsteğe Bağlı Sigortalılar), 60/1-d (Yabancı Uyruklu Genel Sağlık Sigortalısı), 60/7f (Yabancı Uyruklu Öğrenciler), 4/1-c (İsteğe Bağlı İştirakçiler), 2925 SK Sigortalıları, Ek-13 kapsamındaki genel sağlık sigortalıları ile bunların bakmakla yükümlü olduğu kişileri sağlık hizmet sunucusuna müracaatında prim ve prime ilişkin her türlü borcunun bulunmaması şarttır.

Genel sağlık sigortalısının bakmakla yükümlü olduğu kişi kapsamından çıkıp genel sağlık sigortalısı olan kişiler ile bir kapsamdan diğer kapsama geçiş yapanların sağlık hizmetlerinden yararlanabilmesi için ise 30 gün genel sağlık sigortası prim ödeme gün sayısı aranmaz. Bu kişiler işe girdikleri andan itibaren sağlık hizmetinden faydalanabilirler.

##### Genel sağlık sigortası aktivasyon işlemi nasıl oluşturulur?

Genel sağlık sigortası aktivasyon işlemi; genel sağlık sigortalısı ve bakmakla yükümlü oldukları kişilerin, genel sağlık sigortası hak ve hizmetlerinden yararlandırılması amacıyla söz konusu kişilere ait bilgilerin Kurum kayıtlarıyla elektronik ortamda eşleştirilerek aktif hale getirilmesini ifade etmektedir.

Yeni doğan çocukların, yeni işe girenlerin, 5510 sayılı Kanuna göre m 60 ıncı maddesi ve ilgili fıkralar kapsamında genel sağlık sigortalılığı başlayanların, yeni emekli olanların, yeni evlenenlerin, boşananların, işten çıkanların, ölenlerin bilgileri Kurumun tescil, hizmet, tahsis (emeklilik), borç, prim ödeme ve nüfus kayıtlarından elektronik ortamda tespit ve kontroller edilerek genel sağlık sigortalılarının Kurum ünitelerine gelmelerine gerek kalmaksızın hastanelerde ve eczanelerde sağlık hizmetlerinden yararlanması için aktivasyon işlemleri elektronik tetikleme yöntemiyle otomatik olarak oluşturuluyor, evlenme, boşanma, iş değişikliğine göre sağlık kapsamını değiştiren, işten çıkma, emekli aylığının durdurulması veya ölüm v.b. nedenlerle sağlık hak sahipliğinin aktivasyon işlemlerinin otomatik olarak durdurulmasını sağlayan program tarafından yürütülmektedir.

##### Bakmakla yükümlü kişilerin sağlık hak sahipliklerinin oluşturulması için ne gibi bir işlem yapılması gerekmektedir?

Sigortalıların işyerlerince yapılan işe giriş, tescil ve prim bilgileri otomatik olarak Kurumumuz kayıtlarına intikal etmekte ve 30 gün genel sağlık sigortası prim ödeme gün sayısı şartının tamamlanmasıyla birlikte sağlık hak sahiplikleri Sağlık Provizyon Aktivasyon Sistemi tarafından otomatik olarak başlatılmaktadır.

Sigortalıların 18 yaş altı çocuk ve eş bilgileri de nüfus veri tabanından elektronik ortamda alındığından bunların aktivasyonu da otomatik olarak sağlanabilmektedir. Öte yandan; lise veya üniversitede okuyan çocukların da öğrencilik belgesi elektronik ortamda alınmakta ve sağlık aktivasyonları otomatik olarak açılmaktadır. Ancak, sigortalıların okumayan kız çocukları ile anne ve babası için Kurum ünitelerimize yazılı olarak başvurulması gerekmektedir.

##### Ebeveynlerden ikisinin de genel sağlık sigortalısı olması halinde çocuklar kimden faydalanacaktır?

Ebeveynlerden yalnız birisinin sigortalı olması halinde çocuklar sigortalı olan ebeveyn üzerinden herhangi bir işleme gerek kalmadan otomatik olarak sağlık hizmetlerinden faydalandırılır. Ancak ebeveynlerin ikisinin de genel sağlık sigortalısı olması halinde çocuklar baba üzerinden faydalandırılır. Ebeveynlerin çocukları için yazılı müracaatlarının olması durumunda tercihlerine göre birisi üzerinden bakmakla yükümlü olunan kişi olarak sağlık aktivasyonu oluşturulmaktadır.

##### Anne ve babası boşanmış çocukların sağlık hak sahipliği hangi ebeveyni üzerinden sağlanır?

Anne ve babası boşanmış çocukların, genel sağlık sigortası kapsamındaki hakları, mahkeme kararı ile velayet hakkı verilmiş olan genel sağlık sigortalısı ana ya da baba üzerinden sağlanır. Ancak, velayeti bulunan anne ya da babanın genel sağlık sigortalığının bulunmaması veya yazılı olarak talep etmeleri halinde velayeti bulunmayan anne ya da babanın üzerinden de aktivasyonları yapılabilmektedir.

##### Evlat edinilen çocuğun evlat edinen kişi üzerinden sağlık hak sahipliği var mıdır?

Sigortalı tarafından mahkeme kararıyla evlat edinilen ve evlat edinen sigortalının nüfus kayıtlarına işlenen çocuklar, genel sağlık sigortalısının bakmakla yükümlü olduğu kişi olarak sağlık hizmetlerinden faydalandırılır.

Evlat edinilen çocuk evlat edinen genel sağlık sigortalısının bakmakla yükümlü olduğu kişi olarak sağlık hizmetlerinden faydalanabilirken, evlat edinen kişi evlat edindiği çocuğu üzerinden sağlık yardımlarından yararlanamaz.

Aynı zamanda evlat edinilen çocuk, talebi halinde öz anne ve babasından genel sağlık sigortalısının bakmakla yükümlü olduğu kişi olarak sağlık hizmetlerinden faydalanabilir. Evlatlık verilen çocuğun öz anne ve babası, talepleri halinde bu çocukları üzerinden sağlık yardımlarından faydalandırılabilir.

##### Yabancı uyruklu kişiler genel sağlık sigortalısının bakmakla yükümlüsü sayılabilir mi?

Göç idaresi genel müdürlüğünden yabancı uyruklu kimlik numarası almış eş ve çocuklar (18 yaş üstü çocuklar için öğrenci belgesi) ile yabancı uyruklu kimlik numarası ve ikamet izni almış anne/babalar genel sağlık sigortalısının bakmakla yükümlüsü sayılabilmektedir.

##### Türkiye’de ikamet eden genel sağlık sigortalısının Türkiye’de ikamet tezkeresi almış olan yabancı uyruklu ana ve babası bakmakla yükümlü sıfatıyla sağlık hizmetlerinden faydalanabilir mi?

Türkiyede ikamet eden gerek yabancı uyruklu, gerek Türk Vatandaşı olan genel sağlık sigortalıları bakmakla yükümlü olunan kişi sıfatıyla yabancı uyruklu anne babalarını, aldıkları oturma izni (ikamet tezkeresi) süresince, sağlık hizmetlerinden faydalandırabilmektedir.

Oturma izni (ikamet tezkeresi) belgesi, geçici vatandaşlık numarası ve vatandaşı olduğu ülkede sosyal güvencesi olmadığına dair beyan ve taahhüt belgesiyle en yakın sosyal güvenlik il müdürlüğü veya sosyal güvenlik merkezine başvuru yapılması halinde sağlık aktivasyon işlemi yapılmaktadır.

##### Yüksek lisans ve doktora eğitimi yükseköğrenim sayılır mı? Sayılması durumunda bu öğrenimi görenler kaç yaşına kadar sağlıktan faydalanabilirler?

Yüksek lisans ve doktora eğitimleri Yükseköğretim Kanunu’nda yükseköğrenimden sayılmaktadır. Bu nedenle ikinci bir üniversite okuyanlar, yüksek lisans ve doktora yapanlar 25 yaşına kadar bakmakla yükümlü olunan kişi sıfatıyla anne veya babaları üzerinden sağlık hizmetlerinden faydalanabilirler. Ancak 25 yaşından sonra lisans, yüksek lisans veya doktora yapsalar bile bakmakla yükümlü olarak anne ya da babaları üzerinden sağlıktan faydalanmaları mümkün değildir.

##### Hangi durumlarda öğrenciler bakmakla yükümlü sayılmazlar?

Gerek lise ve dengi gerekse yüksek öğrenim öğrencilerinin bakmakla yükümlü sıfatıyla sağlık hizmetlerinden yararlanmaları için öğrencilik durumlarının aktif öğrenci olması ve öğrencilik haklarından yararlanıyor olması gerekmektedir.

Herhangi bir nedenle kaydını donduran öğrenciler, dondurulan dönemde bakmakla yükümlü olunan kişi olarak sağlık hizmetlerinden faydalandırılmayacaktır.

##### Yurt dışında öğrenim görüyorum. Türkiye’ de anne/babam üzerinden sağlık hizmetlerinden faydalanabilir miyim?

Yurt dışında öğrenim görenler de Türkiye’ de öğrenim görenler gibi anne/babalarının bakmakla yükümlüsü olabilmektedirler. Bunun için öğrenci belgenizin onaylı Türkçe tercümesi ve eğitim gördüğünüz okulun Türkiye’deki lise, ön lisans, lisans veya yüksek lisans seviyesinde olduğunu gösteren, YÖK veya Millî Eğitim Bakanlığı, Eğitim Ataşeliği veya Ülkemizin Dış temsilciliklerinden alınacak belge ile herhangi bir sosyal güvenlik merkezine başvurmanız gerekmektedir.

##### Malul olan kimselerin sağlık hak sahipliği nasıl oluşturulmaktadır?

Genel sağlık sigortalısının; Malul çocukları için sağlık hizmet sunucuları tarafından usulüne uygun düzenlenen ve Kurum Sağlık Kurulunca onaylanan maluliyet raporlarında kayıtlı kontrol muayene tarihi ile sınırlı sureye kadar, sürekli maluliyet kararı verilen çocuklar için durumlarında değişiklik (işe girme, evlenme v.b) oluncaya kadar sağlık hizmetlerimden bakmakla yükümlü olunan kişi olarak yararlandırılır.

##### Genel sağlık sigortalısının bakmakla yükümlü olduğu kişilerin sağlık yardımları hangi durumlarda ve ne zaman sona ermektedir?

*Genel sağlık sigortalısının veya bakmakla yükümlü olunan kişilerin öldüğü,

*Bakmakla yükümlü olunan kimsenin adresinin yurtdışına taşındığı,

*Hükümlü ve tutuklu olanların, tutukluluğu veya hükümlülüğünün başladığı,

tarihten itibaren genel sağlık sigortalısının bakmakla yükümlü olduğu kişi olarak sağlık hizmetlerinden yararlanma hakkı sona ermektedir.

18 yaşından büyük lise ve dengi öğrenim görülmesi sebebiyle bakmakla yükümlü olunan kişi sıfatıyla sağlık hizmetinden yararlandırılan çocuklar, 20 yaşını dolduracakları tarihi aşmamak kaydıyla bu öğrenimlerini bitirilmelerini izleyen tarihten itibaren 2 yıl süreyle daha aynı kapsamda sağlık hizmetlerinden yararlanmaya devam edeceklerdir. Yüksek öğrenim öğrencileri 25 yaşını dolduracakları tarihi aşmamak kaydıyla bu öğrenimlerini bitirilmelerini izleyen tarihten itibaren 2 yıl süreyle aynı kapsamda sağlık hizmetlerinden yararlanmaya devam edeceklerdir.

### GENEL SAĞLIK SİGORTASI

#### ACİL SAĞLIK HİZMETLERİ

##### Acil olarak hastaneye başvurduğumuzda ücret alınır mı?

Acil polikliniğine başvuru sonrasında hekim tarafından yapılan değerlendirme ile acil hal kabul edilen kişilere sunulan acil sağlık hizmetlerinden hiçbir şekilde ücret alınamaz. Acil hal; ani gelişen hastalık, kaza, yaralanma ve benzeri durumlarda olayın meydana gelmesini takip eden ilk 24 saat içinde tıbbi müdahale gerektiren durumlar ile ivedilikle tıbbi müdahale yapılmadığı veya başka bir sağlık kuruluşuna nakli halinde hayatın ve/veya sağlık bütünlüğünün kaybedilme riskinin doğacağı kabul edilen durumları kapsamaktadır. Bu nedenle sağlanan sağlık hizmetleri acil sağlık hizmeti olarak kabul edilir. Değerlendirme sonrası acil hal kabul edilmeyenlerden ilave ücret alınmaktadır.

##### SGK lı olmamıza rağmen hastanelere başvurduğumuzda ilave ücret alınmaktadır. İlave ücret nasıl uygulanmaktadır?

5510 sayılı Sosyal Sigortalar ve Genel Sağlık Sigortası Kanununun 73 üncü maddesine göre Kurumuzla sözleşmeli olarak hizmet veren vakıf üniversiteleri ile özel sağlık hizmet sunucuları tarafından ilave ücret alınmaktadır. Bu hastaneleri tercih eden genel sağlık sigortası (GSS) kapsamında olan kişilerden Sağlık Uygulama Tebliğinde (SUT) ve eklerinde yer alan Kuruma fatura edilen işlem bedellerinin iki katına kadar ilave ücret alınabilir. Özel sağlık hizmeti sunucuları ilave ücret oranlarını gösteren tabelayı vatandaşların görebileceği bir yere asmak ve kişileri ilave ücret konusunda bilgilendirmek zorundadır. Sağlık hizmetleri öncesinde, alacağı ilave ücrete ilişkin olarak hasta veya hasta yakınının yazılı onayını almak zorundadır. Bu yazılı onay alınmadan, işlemler sonrasında herhangi bir gerekçe ileri sürerek ilave ücret talebinde bulunulamaz.

##### Emeklilere sunulan acil sağlık hizmetlerinden ilave ücret alınır mı?

Sağlık Uygulama Tebliği gereğince acil hal nedeni ile sunulan acil sağlık hizmetleri için, emekliler de dahil olmak üzere hiçbir genel sağlık sigortalısı ve bakmakla yükümlüsü olanlarından ilave ücret alınamaz.

##### Kanser hastaları acil servise başvurduklarında ilave ücret alınır mı?

Kanser hastaları acil servise Sağlık Uygulama Tebliğinde tanımlanan acil hal nedeni ile başvurması halinde sunulan acil sağlık hizmetleri için hiçbir ilave ücret alınamaz. Ayrıca kanser hastaları için yapılan radyoterapi, kemoterapi, radyo izotop tedavileri ile İlave Ücret Alınmayacak İşlemler Listesinde (EK-2/G) yer alan işlemler ve bu işlemlere ilişkin sunulan sağlık hizmetlerinden de hiçbir ilave ücret alınamaz.

##### SGK lılar her hastaneye başvurabilir mi?

Kurumumuz ile sağlık hizmeti sunucuları arasında sözleşme imzalanmaktadır. Bu şekilde sağlanan sağlık hizmetlerinin geri ödemesi yapılmaktadır. Genel sağlık sigortası (GSS) kapsamında yer alan kişilerin sözleşmeli sağlık hizmeti sunucularına başvurmaları gerekir. Sözleşmesiz sağlık hizmeti sunucularına ise ancak Kurum mevzuatımızda yer alan acil haller nedeni ile başvurabilir. Hasta müracaatının söz konusu durum nedeniyle yapıldığının Kurum inceleme birimlerince kabul edilmesi gerekmektedir.

##### Acil servislere başvurularda katılım payı alınır mı?

Katılım payı, 5510 sayılı Sosyal Sigortalar ve Genel Sağlık Sigortası Kanununun 68 inci maddesine göre uygulanmakta olup sağlık hizmetlerinden yararlanabilmek için, genel sağlık sigortası (GSS) kapsamında olan kişiler tarafından ödenecek tutar olarak tanımlanmaktadır. Sağlık Uygulama Tebliği gereğince acil hal nedeni ile sunulan acil sağlık hizmetleri için, hiçbir genel sağlık sigortalısından katılım payı alınamaz.

##### Acil servise başvurularda kimlik göstermek zorunlu mudur?

Sağlık hizmeti sunucularına müracaat aşamasında nüfus cüzdanı, sürücü belgesi, evlenme cüzdanı, pasaport veya var ise Kurum sağlık kartı belgelerinden biri ile kimlik tespiti ve biyometrik yöntemlerle kimlik doğrulaması yapılması zorunludur. Ancak acil hallerde ise kimlik tespiti acil halin sona ermesinden sonra yapılır.

##### Enjeksiyon yaptırmak için acil servise, hastanelere başvurularda ücret alınır mı?

Bir sağlık hizmeti sunucusundan hizmet alarak reçeteleri düzenlenmiş hastalara yapılan enjeksiyon işlemleri için sadece enjeksiyonun bedeli Kurumumuzca tanımlı kod üzerinden karşılanmaktadır. Kuruma fatura edilen bu işlem bedelinin iki katına kadar ilave ücret alınabilir. Enjeksiyon yaptırmak acil hal kapsamına girmemektedir.

##### Yeşil kartlı hastalar acil hallerde ve diyaliz tedavisi için özel hastanelere, özel diyaliz merkezlerine başvurabilir mi?

5510 sayılı Kanunun 60 ıncı maddesinin birinci fıkrasının (c) bendinin (1) ve (3) numaralı alt bentlerinde tanımlı olan kişiler özel sevk kurallarına tabidir. Yeşil kartlılar bu kapsamda yer almakta olup acil haller nedeniyle özel sağlık hizmeti sunucularına doğrudan müracaat yapabilir. Hasta müracaatının söz konusu durum nedeniyle yapıldığının Kurum inceleme birimlerince kabul edilmesi gerekmektedir. Programlı diyaliz tedavisi için özel sağlık hizmeti sunucusuna başvuramaz.

#### İLAVE ÜCRET

##### Muayene için ödediğim ücret haricinde hastaneden istirahat raporu için bir daha para isteme hakları var mıdır?

5510 sayılı Sosyal Sigortalar ve Genel Sağlık Sigortası Kanununun 73 üncü maddesine göre Kurumuzla sözleşmeli olarak hizmet veren vakıf üniversiteleri ile özel sağlık hizmet sunucuları tarafından ilave ücret alınmaktadır. Bu hastaneleri tercih eden genel sağlık sigortası (GSS) kapsamında olan kişilerden Sağlık Uygulama Tebliğinde (SUT) ve eklerinde yer alan Kuruma fatura edilen işlem bedellerinin iki katına kadar ilave ücret alınabilir. Özel sağlık hizmeti sunucuları ilave ücret oranlarını gösteren tabelayı vatandaşların görebileceği bir yere asmak ve kişileri ilave ücret konusunda bilgilendirmek zorundadır. Sağlık hizmetleri öncesinde, alacağı ilave ücrete ilişkin olarak hasta veya hasta yakınının yazılı onayını almak zorundadır. Bu yazılı onay alınmadan, işlemler sonrasında herhangi bir gerekçe ileri sürerek ilave ücret talebinde bulunulamaz. Ayrıca istirahat raporu için ilave ücret alınamaz.

##### SGK ile anlaşmalı özel hastanede kızımı ameliyat ettirdim. SGK bu tedaviyi karşılıyor mu?

Kurumumuz ile sağlık hizmeti sunucuları arasında sözleşme/protokol imzalanmaktadır. Bu hastanelerden sağlanan sağlık hizmetlerinin geri ödemesi yapılmaktadır. Genel sağlık sigortası (GSS) kapsamında yer alan kişilerin sözleşmeli/protokollü sağlık hizmeti sunucularına başvurmaları gerekir. Sözleşmesiz sağlık hizmeti sunucularına ise ancak Kurum mevzuatımızda yer alan acil haller nedeni ile başvurabilir. Başvurduğunuz özel hastanenin Kurumumuz ile sözleşmeli/protokollü olması gerekmektedir. Özel sağlık hizmet sunucularınca 5510 sayılı Sosyal Sigortalar ve Genel Sağlık Sigortası Kanununun 73 üncü maddesine göre ilave ücret alınmaktadır. Özel hastaneyi tercih etmenizden dolayı yapılacak ameliyatın Sağlık Uygulama Tebliğinde (SUT) ve eklerinde yer alan Kuruma fatura edilen işlem bedelinin iki katına kadar ilave ücret alınabilir.

##### Kemik iliği nakli için Kurum ile anlaşmalı özel hastaneler ilave ücret alabilir mi?

Genel sağlık sigortası (GSS) kapsamında yer alan kişilerin Kurumumuz ile sözleşmeli/protokollü Sağlık Bakanlığınca kemik iliği nakli merkezi ruhsatı olan sağlık hizmeti sunucularına başvurmaları halinde organ, doku ve kök hücre nakillerine ilişkin sağlık hizmetleri, ilave ücret alınamayacak hizmetler arasında sayıldığından bu tedavilerden hiçbir ilave ücret alınamaz.

##### Kanser hastası SGK ile anlaşmalı özel hastanede tedavi gördüğünde ilave ücret alınır mı?

Genel sağlık sigortası (GSS) kapsamında yer alan kişilerin Kurumumuz ile sözleşmeli/protokollü sağlık hizmeti sunucularına başvurmaları halinde kanser hastaları için yapılan radyoterapi, kemoterapi, radyo izotop tedavileri ile İlave Ücret Alınmayacak İşlemler Listesinde (EK-2/G) yer alan işlemler ve bu işlemlere ilişkin sunulan sağlık hizmetleri, ilave ücret alınamayacak hizmetler arasında sayıldığından bu tedavilerden hiçbir ilave ücret alınamaz.

##### Özel hastanelerde yoğun bakımda yatan hastalar için ilave ücret alınıyor mu?

Genel sağlık sigortası (GSS) kapsamında yer alan kişilerden yoğun bakım hizmetlerinden hiçbir ilave ücret alınamaz.

##### Özel hastanelerde yatak ücreti adı altında ücret alınabilir mi?

Sözleşmeli/protokollü sağlık hizmeti sunucuları, 2 yataklı odalarda sundukları otelcilik hizmetleri için Sağlık Uygulama Tebliğinde (SUT) yer alan “Standart yatak tarifesi” işlem bedelinin 1,5 katını; tek yataklı odalarda ise 3 katını geçmemek üzere kişilerden ilave ücret alabilir.

##### Özel hastanede by-pass ameliyatı için ilave ücret alınabilir mi? Restoran, kafeterya, otopark ücreti olarak ilave ücret alınabilir mi?

Özel sağlık hizmet sunucularında kardiyovasküler cerrahi işlemler için (İstisnai sağlık hizmetlerinde belirtilen işlemler hariç) ilave ücret alınmamaktadır.

Sağlık hizmeti sunucularınca, restoran, kafeterya, otopark hizmetleri için alınan ücretler ilave ücret olarak değerlendirilmez.

##### Özel hastanenin acil servisinden yoğun bakıma yatırılan hastalar için ilave ücret alınır mı?

Sağlık Uygulama Tebliği gereğince acil hal nedeni ile sunulan acil sağlık hizmetleri ve yoğun bakım hizmetleri için hiçbir genel sağlık sigortalısından ilave ücret alınamaz. Acil hal; ani gelişen hastalık, kaza, yaralanma ve benzeri durumlarda olayın meydana gelmesini takip eden ilk 24 saat içinde tıbbi müdahale gerektiren durumlar ile ivedilikle tıbbi müdahale yapılmadığı veya başka bir sağlık kuruluşuna nakli halinde hayatın ve/veya sağlık bütünlüğünün kaybedilme riskinin doğacağı kabul edilen durumlar ile pandemi süresince pandemi olgularına yönelik tanı ve tedavileri kapsamaktadır. Bu nedenle sağlanan sağlık hizmetleri acil sağlık hizmeti olarak kabul edilir.

##### SGKlı olarak özel hastaneye muayene için başvurduğumuzda tahlil ve tetkikler için ilave ücret alınabilir mi?

Özel hastaneleri tercih eden genel sağlık sigortası (GSS) kapsamında olan kişilerden Sağlık Uygulama Tebliğinde (SUT) ve eklerinde yer alan Kuruma fatura edilen işlem bedellerinin iki katına kadar ilave ücret alınabilir. Ayaktan muayene ücretleri Ayaktan Başvurularda Ödeme Listesinde yer almaktadır. Listede yer alan, başvurulan branşa ait ücretin iki katına kadar ilave ücret alınabilir. İstenilen tetkik ve tahliller Ayaktan Başvurularda İlave Olarak Faturalandırılacak İşlemler Listesinde yer alması halinde bu test ve tahlillerden de iki katına kadar ilave ücret alınabilir.

##### Özel hastanede yeni doğan bebeklere yapılan işlemlerden, küvöze alınması uygulamasından ücret alınır mı?

Sağlık hizmet sunucuları yeni doğana verilen sağlık hizmetleri ile bu işlemlere ilişkin sunulan sağlık hizmetlerinden hiçbir ilave ücret alamazlar. Küvöze alınma işleminde de ilave ücret alınamaz.

##### Devlet üniversite hastanesi diş bölümünde protez yaptırdım. Bu tedavi için öğretim üyesi fark ücreti adı altında bir ilave ücret alınabilir mi?

Yükseköğretim kurumlarına ait sağlık hizmeti sunucularında bizzat öğretim üyeleri tarafından mesai saatleri dışında verilen sağlık hizmetleri için ilave ücret alınır. Sağlık Uygulama Tebliğinde yer alan bedeller üzerinden poliklinik muayenelerinde en fazla iki katı, diğer hizmetlerde en fazla bir katı kadar ilave ücret alınabilir. Ancak bu ücretler bir defada asgari ücretin iki katını geçemez. Sağlık Bakanlığı ve bağlı kuruluşlarında çalışan öğretim üyeleri tarafından ilave ücret alınamaz.

##### Vakıf üniversite hastanesi diş bölümünde protez yaptırdım. Bu tedavi için öğretim üyesi fark ücreti adı altında bir ilave ücret alınabilir mi?

Vakıf üniversitesi hastanesini tercih etmenizden dolayı yapılacak işlem için Sağlık Uygulama Tebliğinde (SUT) ve eklerinde yer alan Kuruma fatura edilen işlem bedelinin iki katına kadar ilave ücret alınabilir.

Yükseköğretim kurumlarına ait sağlık hizmeti sunucularında bizzat öğretim üyeleri tarafından mesai saatleri dışında verilen sağlık hizmetleri için ilave ücret alınır. Sağlık Uygulama Tebliğinde yer alan bedeller üzerinden poliklinik muayenelerinde en fazla iki katı, diğer hizmetlerde en fazla bir katı kadar ilave ücret alınabilir. Ancak bu ücretler bir defada asgari ücretin iki katını geçemez.

##### Özel hastanelere başvurduğumda ödediğim ilave ücretleri SGKdan alabilir miyim?

Özel hastanelere müracaat eden GSS li hastalara sunulan sağlık hizmetlerinin öncesinde, alınacak ilave ücrete ilişkin olarak hasta veya hasta yakınının yazılı onayının alınması gerekir. Bu yazılı onay alınmadan, işlemler sonrasında herhangi bir gerekçe ileri sürerek ilave ücret talebinde bulunulamaz. Özel hastaneleri tercih ederek müracaat eden genel sağlık sigortalıları veya bakmakla yükümlü olunan kişiler ödedikleri ilave ücreti Kurumumuzdan talep edemezler.

##### Özel hastanelerde alınan ücretleri, uygulanan fiyatları nasıl öğrenebiliriz?

Sağlık Uygulama Tebliğinde (SUT) ve eklerinde yer alan Kuruma fatura edilen işlem bedellerinin iki katına kadar ilave ücret alınabilir. Kurumla sözleşmeli özel sağlık hizmeti sunucuları ilave ücret oranlarını gösteren tabelayı vatandaşların görebileceği bir yere asmak ve kişileri bilgilendirmek zorundadır.

##### Karaciğer nakli SGK tarafından karşılanır mı? İlave ücret alınır mı?

Kurumumuz ile sözleşmeli/protokollü Sağlık Bakanlığınca organ nakli merkezi ruhsatı olan sağlık hizmeti sunucularında yapıldığında karşılanmaktadır. Organ, doku ve kök hücre nakillerine ilişkin sağlık hizmetleri, ilave ücret alınamayacak hizmetler arasında sayıldığından bu tedavilerden hiçbir ilave ücret alınamaz.

##### Hastanelerde tek kişilik odalardan ilave ücret alınabilir mi?

Kurumumuz ile sözleşmeli/protokollü sağlık hizmeti sunucuları tarafından tek kişilik odalarda sundukları otelcilik hizmetleri için Sağlık Uygulama Tebliğinde (SUT) yer alan “Standart yatak tarifesi” işlem bedelinin 3 katını geçmemek üzere kişilerden ilave ücret alabilir.

##### İlave ücret alınmayacak kişiler kimlerdir?

1. 1005 sayılı İstiklal Madalyası Verilmiş Bulunanlara Vatani Hizmet Tertibinden Şeref Aylığı Bağlanması Hakkında Kanun hükümlerine göre şeref aylığı alan kişiler ile bakmakla yükümlü olduğu kişilerden,

2. 2330 sayılı Nakdi Tazminat ve Aylık Bağlanması Hakkında Kanun hükümlerine göre aylık alan kişiler ile bakmakla yükümlü olduğu kişilerden,

3. Harp malûllüğü aylığı alanlar ile 3713 sayılı Terörle Mücadele Kanunu kapsamında aylık alanlar ile bakmakla yükümlü olduğu kişilerden,

4. Tedavileri sonuçlanıncaya veya maluliyetleri kesinleşinceye kadar; 3713 sayılı Terörle Mücadele Kanununun 21 inci maddesinde sayılan olaylara maruz kalmaları nedeniyle yaralananlar,

5. 5510 sayılı Kanunun 60 ıncı maddesinin onikinci fıkrasında belirtilen kişilerden (er-erbaş, yedek subay öğrencileri ),

6. 5510 sayılı Kanunun 60 ıncı maddesinin onüçüncü ve ondördüncü fıkraları kapsamında genel sağlık sigortalısı sayılanlar sayılan kişiler ve bakmakla yükümlü olduğu kişilerden (Uluslararası askeri eğitim işbirliği kapsamında Türkiyede eğitim ve öğretim gören yabancı uyruklu personel).

##### İlave ücret uygulaması ile ilgili itirazlarımızı nasıl yapacağız, nereye başvurabiliriz?

Kişiler fazladan alındığını düşündüğü ilave ücretler için fatura, bilgi, belgeler ile bağlı bulunduğunuz Sosyal Güvenlik İl Müdürlüğüne başvurabilir.

#### KATILIM PAYI

##### Katılım payı nedir? Nasıl belirlenmektedir?

Katılım payı; sağlık hizmetlerinden yararlanabilmek için genel sağlık sigortalısı veya bakmakla yükümlü olduğu kişiler tarafından ödenecek tutarı ifade etmekte olup, 5510 sayılı Kanunun 68 inci maddesi gereği Kurumumuzca belirlenmektedir.

##### Katılım payı hangi sağlık hizmetlerinden alınmaktadır?

Katılım payı,

1. Ayakta tedavide hekim ve diş hekimi muayenesinden,
2. Vücut dışı protez ve ortezlerden,
3. Ayakta tedavide sağlanan ilaçlardan
4. Yardımcı üreme yöntemi tedavisinden alınmaktadır.

##### Muayene katılım payı nedir? Tutarı ne kadardır?

Birinci basamak sağlık hizmeti sunucularında yapılan hekim ve diş hekimi muayenesinden katılım payı alınmamaktadır. Diğer sağlık hizmeti sunucularında yapılan hekim ve diş hekimi muayenesi nedeniyle uygulanacak katılım payı tutarları şöyledir:

- İkinci basamak resmi sağlık hizmeti sunucularında ………………………….......50 TL
- Sağlık Bakanlığına bağlı eğitim ve araştırma hastaneleri ile bu hastanelere bağlı semt polikliniklerinde ..……………………..………………………………………………..90 TL
- Sağlık Bakanlığınca üçüncü basamak hastane olarak basamaklandırılan Sağlık Bakanlığına bağlı hastanelerde ………………………………………..…………………..90 TL
- Diş hekimliği fakülteleri bulunan Devlet üniversite hastaneleri …………….……90 TL
- Tıp fakülteleri bulunan Devlet üniversiteleri sağlık uygulama ve araştırma merkezlerinde ……………………………………………………………………………...…..90 TL
- Diş hekimliği fakülteleri bulunan vakıf üniversite hastaneleri …………………..100 TL
- Tıp fakülteleri bulunan vakıf üniversiteleri sağlık uygulama ve araştırma merkezlerinde ……………………………………………………………….……….….…...100 TL
- İkinci ve üçüncü basamak özel sağlık hizmeti sunucularında ……………..…..100 TL
- Sağlık Bakanlığı tarafından sözleşme imzalanmış, görevlendirilmiş veya yetkilendirilmiş aile hekimlerinden, sağlık hizmeti sunucularına sevk edilerek yapılan hekim ve diş hekimi muayenesi nedeniyle uygulanacak katılım payı %50 oranında azaltılarak tahsil edilir.

##### İlaç katılım payı nedir? Tutarı ne kadardır?

Ayakta tedavide sağlanan ilaçlar için SGK’dan gelir ve aylık alanlar ile bakmakla yükümlü oldukları kişilerden ilaç bedelinin %10u, çalışanlardan ise %20si oranında katılım payı alınmaktadır.

Ayrıca her bir reçete için;

1. 3 kutuya kadar (üç kutu dâhil) temin edilen ilaçlar için 3,76 TL,
2. 3 kutuya ilave temin edilen her bir kutu ilaç için 1,25 TL reçete katılım payı tahsil edilmektedir.

##### Tıbbi cihaz katılım payı nedir? Tutarı ne kadardır?

Görmeye yardımcı tıbbi cihazlar, ağız protezleri ve hayati öneme sahip olmayan diğer protez ve ortezlerden tıbbi cihaz katılım payı alınmaktadır. SGKdan gelir ve emekli aylığı alan bireyler ve aileleri tıbbi cihaz bedellerinin % 10u, çalışanlar ise % 20’si oranında katılım payı öder.

##### Fazladan ya da haksız alındığı düşünülen katılım payları için ne yapılmalıdır?

Vatandaşlar turkiye.gov.tr adresinden katılım payı takipleri yaparak ([https://www.turkiye.gov.tr/muayene-katilim-payi-sorgulama](https://www.turkiye.gov.tr/muayene-katilim-payi-sorgulama)) fazladan veya haksız alındığı düşünülen katılım payları için Sosyal Güvenlik İl Müdürlüklerine/Merkezlerine konunun incelenmesi için başvurulması gerekmektedir.

##### Muayene katılım payı alınmayacak kişiler hangileridir?

- 1005 sayılı İstiklal Madalyası Verilmiş Bulunanlara Vatani Hizmet Tertibinden Şeref Aylığı Bağlanması Hakkında Kanun hükümlerine göre şeref aylığı alan kişiler ile bunların eşlerinden, SUT’un 1.8.1, 1.8.2, 1.8.3 ve 1.8.4 maddelerinde tanımlanan katılım payları alınmaz.
- 3292 sayılı Vatani Hizmet Tertibi Aylıklarının Bağlanması Hakkında Kanun hükümlerine göre aylık alan kişilerden SUT’un 1.8.1, 1.8.2 ve 1.8.3 maddelerinde tanımlanan katılım payları alınmaz.
- 2330 sayılı Nakdi Tazminat ve Aylık Bağlanması Hakkında Kanun hükümlerine göre aylık alan kişiler ile bunların bakmakla yükümlü olduğu kişilerden SUT’un 1.8.1, 1.8.2, 1.8.3 ve 1.8.4 maddelerinde tanımlanan katılım payları alınmaz.
- 2828 sayılı Kanunu hükümlerine göre korunma, bakım ve rehabilitasyon hizmetlerinden ücretsiz faydalanan kişilerden SUT’un 1.8.1, 1.8.2 ve 1.8.3 maddelerinde tanımlanan katılım payları alınmaz.
- Harp malûllüğü aylığı alanlar ile 3713 sayılı Terörle Mücadele Kanunu kapsamında aylık alanlardan ve bunların bakmakla yükümlü olduğu kişilerden SUT’un 1.8.1, 1.8.2, 1.8.3 ve 1.8.4 maddelerinde tanımlanan katılım payları alınmaz.
- Vazife malûllerinden SUT’un 1.8.1, 1.8.2, 1.8.3 ve 1.8.4 maddelerinde tanımlanan katılım payları alınmaz.
- Polis akademisi ile fakülte ve yüksekokullarda, Emniyet Genel Müdürlüğü hesabına okuyan veya kendi hesabına okumakta iken Emniyet Genel Müdürlüğü hesabına okumaya devam eden öğrencilerden []()[]()SUT’un 1.8.1, 1.8.2 ve 1.8.3 maddelerinde tanımlanan katılım payları alınmaz.
- Harp okulları ile fakülte ve yüksekokullarda, Türk Silahlı Kuvvetleri hesabına okuyan veya kendi hesabına okumakta iken askerî öğrenci olanlar ile astsubay meslek yüksekokulları ve astsubay naspedilmek üzere temel askerlik eğitimine tâbi tutulan adaylardan SUT’un 1.8.1, 1.8.2 ve 1.8.3 maddelerinde tanımlanan katılım payları alınmaz.
- 05.2011, 23.10.2011 ve 9.11.211 tarihlerinde meydana gelen depremler sonucunda yaralanan veya sakat kalanlara verilecek protez, ortez, araç ve gereç bedelleri için SUT’un 1.8.3 maddesinde tanımlanan katılım payları alınmaz.
- 3713 sayılı Kanunun 21 inci maddesinde sayılan olaylara maruz kalmaları nedeniyle yaralananların tedavileri sonuçlanıncaya veya maluliyetleri kesinleşinceye kadar sağlanacak sağlık hizmetlerinde, bu kişilerden SUT’un 1.8.1, 1.8.2, 1.8.3 ve 1.8.4 maddelerinde tanımlanan katılım payları alınmaz.
- 5510 sayılı Kanunun 60 ıncı maddesinin;

1. a) Onikinci fıkrası kapsamında genel sağlık sigortalısı sayılanlardan SUT’un 1.8.1, 1.8.2 ve 1.8.3 maddelerinde tanımlanan katılım payları alınmaz.
2. b) Onüçüncü ve ondördüncü fıkraları kapsamında genel sağlık sigortalısı sayılanlar ve bunların bakmakla yükümlü olduğu kişilerden, SUT’un 1.8.1, 1.8.2, 1.8.3 ve 1.8.4 maddelerinde tanımlanan katılım payları alınmaz.

Sağlık raporu ile belgelendirilmesi şartıyla; Kurumca belirlenen “Ayakta Tedavide Hekim ve Diş Hekimi Muayenesi Katılım Payı Alınmayacak Kronik Hastalıklar Listesi(EK-1/A)” nde yer alan kronik hastalıklara yönelik sunulan sağlık hizmetlerinden katılım payı alınmaz.

##### Muayene katılım payı alınmayacak haller ve sağlık hizmetleri nelerdir?

- İş kazasına uğrayan veya meslek hastalığına yakalanan sigortalılardan, bu durumları nedeniyle sağlanan sağlık hizmetlerinden,
- Askerî tatbikat ve manevralarda sağlanan sağlık hizmetlerinden,
- 5510 sayılı Kanunun 75 inci maddesinde yer alan afet ve savaş hali nedeniyle sağlanan sağlık hizmetlerinden,
- 5510 sayılı Kanunun 94 üncü maddesinde tanımlanan kontrol muayenelerinden,
- “Yeşil alan muayenesi” adı altında Kuruma fatura edilebilen sağlık hizmetleri hariç olmak üzere acil servislerde verilen sağlık hizmetlerinden, • Diyaliz merkezleri ve Sağlık Bakanlığından ruhsatlı diğer özelleşmiş tedavi merkezleri, Halk Sağlığı Genel Müdürlüğü Mikrobiyoloji Referans laboratuvarları tarafından sunulan sağlık hizmetlerinden,
- Kurumca finansmanı sağlanan kişiye yönelik koruyucu sağlık hizmetlerinden,
- Sağlık raporu ile belgelendirilmesi şartıyla; Kurumca belirlenen “Ayakta Tedavide Hekim ve Diş Hekimi Muayenesi Katılım Payı Alınmayacak Kronik Hastalıklar Listesi” nde yer alan kronik hastalıklara yönelik sunulan sağlık hizmetlerinden,
- Tetkik ve tahliller ile diğer tanı yöntemlerinde kullanılan ilaçlardan, yatarak tedavilerde kullanılan ilaçlardan, sağlık raporu ile belgelendirilmek şartıyla Hasta Katılım Payından Muaf İlaçlar Listesi (EK-4/D)yer alan ilaçlardan.

##### Yatarak tedavi gören hastalarda katılım payı uygulaması nasıl işlemektedir?

Yatarak tedavi gören hastalarda katılım payı alınmamaktadır.

##### Muayene katılım payı tahsili nasıl yapılmaktadır?

Sağlık Bakanlığı’na bağlı hastanelerde ve üniversite hastanelerinde yapılan muayeneler sonucu oluşan katılım payı tutarları;

Emekli aylığı alan kişilerin maaşlarından, çalışanlar ve diğer kişiler için oluşan katılım payı tutarları ise eczaneler tarafından kişilerin reçete ile eczaneye ilk müracaatında kendilerinden, Özel hastanelerde yapılan muayeneler sonucu oluşan katılım payı tutarları emekli aylığı alan kişilerin maaşlarından, çalışanlar ve diğer kişiler için oluşan katılım payı tutarları ise hastane tarafından kişilerden alınmaktadır.

##### Yeşil kartlı hastaların alım gücü yoksa katılım payı ödememek için ne yapması gerekir ?

Yeşil kartlılar ödemiş oldukları katılım paylarını talepleri halinde, 3294 sayılı Sosyal Yardımlaşma ve Dayanışmayı Teşvik Kanunu hükümlerine göre Sosyal Yardımlaşma ve Dayanışma Vakıflarınca kendilerine geri ödenmektedir.

##### Askerlik görevini yapanlar katılım payı öder mi?

Askerlik hizmetlerini er ve erbaş olarak yapmakta olanlardan katılım payı alınmaz.

##### Diş protez bedellerinden katılım payı alınıyor mu?

Kurumdan gelir ve aylık alanlar (emekli) ile bakmakla yükümlü oldukları kişiler için %10, diğer kişiler için %20 oranında katılım payı alınır.

##### Vazife malülü ve bakmakla yükümlüsünden katılım payı alınıyor mu?

5510 sayılı kanun gereği vazife malülü kişinin kendisinden muayene katılım payı alınmaz Ancak bakmakla yükümlü olduğu kişilerden muayene katılım payı alınmaktadır.

#### DİŞ TEDAVİLERİ

##### Ağız protezleri için katılım payı alınmakta mıdır?

Kurumdan gelir ve aylık alanlar (emekli) ile bakmakla yükümlü oldukları kişiler için %10, diğer kişiler için %20 oranında katılım payı alınır.

##### Gaziler için ağız protezleri katılım payı alınmakta mıdır?

1005 sayılı Kanuna göre şeref aylığı alan kişiler ile eşlerinden, 2330 sayılı Nakdi Tazminat ve Aylık Bağlanması Hakkında Kanun hükümlerine göre aylık alan kişiler, harp malûllüğü aylığı alanlar ile 3713 sayılı Kanuna göre aylık alanlar ve bunların bakmakla yükümlü olduğu kişilerden, 3292 sayılı Vatani Hizmet Tertibi Aylıklarının Bağlanması Hakkında Kanun hükümlerine göre aylık alan kişilerden, vazife malûllerinden, 3713 sayılı Kanunun 21 inci maddesinde sayılan olaylara maruz kalmaları nedeniyle yaralananların tedavileri sonuçlanıncaya veya maluliyetleri kesinleşinceye kadar sağlanacak sağlık hizmetlerinde protez katılım payı alınmamaktadır.

##### Ağız protezleri Kurum tarafından karşılanmakta mıdır? Yenilenme süresi nedir?

Genel sağlık sigortalısı ve bakmakla yükümlüsü oldukları kişilerin protezleri 4 yılda bir Kurumumuzca ödenmektedir. Ancak, trafik kazası veya iş kazası sonucu oluşan ağız ve çene travmalarında bu süre dikkate alınmaz. Ayrıca kötü huylu ve iyi huylu tümörler nedeniyle çenesinin bir bölümünü veya tamamını kaybetmiş hastalarda veya kanser nedeniyle aşırı kilo kaybının olduğu vakalarda üç diş hekiminin oluşturduğu sağlık kurulu raporuna istinaden 4 yıllık süre aranmaz.

##### Engelli kişilerin diş tedavileri özel kliniklerde yapıldığı takdirde Kurum tarafından karşılanmakta mıdır?

%40 ve üzerinde engelli kişilerin veya hafif düzeyde ve üstü özel gereksinimi var olan çocukların özel sağlık hizmeti sunucuları ile Kurumla sözleşmesi olmayan resmi sağlık hizmeti sunucularında yapılacak diş tedavileri için engellilik veya özel gereksinim durumu belgelenmesi ve sağlık raporu alınması halinde Kurumca karşılanmaktadır. Bu hastalar için; Sağlık Bakanlığına bağlı ağız ve diş sağlığı merkezleri, ağız ve diş sağlığı hastaneleri, ağız ve diş sağlığı eğitim ve araştırma hastaneleri veya üniversitelerin diş hekimliği fakültelerince muayene yapan hekim tarafından sağlık kurulu raporu düzenlenmesi gerekir. Yapılan tedaviler Sağlık Uygulama Tebliğinde (SUT eki EK-2/Ç Listesi) yer alan bedeller üzerinden karşılanmaktadır.

##### 18 yaş üzeri hastaların ortodontik diş tedavileri Kurum tarafından karşılanmakta mıdır?

18 yaşını doldurmuş kişilerin ortodontik diş tedavileri Kurumumuzca ödenmemektedir. Ancak tedaviye 18 yaşından önce başlanmış ve devam ediyor olması halinde Kurumumuzca karşılanmaktadır.

##### Ortodontik diş tedavileri özel kliniklerde yapıldığı takdirde Kurum tarafından karşılanmakta mıdır?

18 yaş altı kişilerin ortodontik diş tedavileri sevk kuralları doğrultusunda; özel sağlık hizmeti sunucuları ile Kurumla sözleşmesi olmayan resmi sağlık hizmeti sunucularınca yapıldığında Sağlık Uygulama Tebliğinde (SUT eki EK-2/Ç Listesi) yer alan bedeller üzerinden karşılanmaktadır. Bu hizmeti alabilmek için; Sağlık Bakanlığına bağlı ağız ve diş sağlığı merkezleri (ADSM), ağız ve diş sağlığı hastaneleri, ağız ve diş sağlığı eğitim ve araştırma hastaneleri veya üniversitelerin diş hekimliği fakültelerince ortodontik tedavinin estetik amaçlı olmadığı ve maloklüzyon tipinin belirtildiği üç diş hekimi tarafından sağlık kurulu raporu hazırlanır. Sağlık kurulu raporunun düzenlendiği tarihten itibaren 6 ay içinde tedaviye başlanılması gerekmektedir.

##### Özel diş kliniklerinde yapılan diş tedavileri Kurum tarafından karşılanmakta mıdır?

%40 ve üzerinde engelli kişiler ve 18 yaş altı ortodontik diş tedavileri hariç olmak üzere özel sağlık hizmeti sunucuları ile Kurumla sözleşmesi olmayan resmi sağlık hizmeti sunucularındaki diş ünitelerinde yapılan ağız ve diş sağlığına ilişkin tedavileri Kurumca ödenmez.

##### Kemik içi implant bedelleri Kurum tarafından karşılanmakta mıdır?

Kemik içi implantların bedelleri aşağıda tanımlanan durumlarda ve raporlanması halinde Sağlık Uygulama Tebliğinde belirtilen bedeller üzerinden Kurumuzca ödenmektedir.

1. Maksillofasiyal travma, kist ve tümörlere bağlı olarak gelişen, maksiler ve mandibuler kemikte aşırı doku kaybının olduğu vakalarda,
2.  Alt ve üst çenede tek taraflı serbest sonlu dişsizlik vakalarında,
3. Konjenital diş eksikliği vakalarında,
4. Dudak damak yarığı vb. doğumsal anomalilere bağlı, diş ve ilgili kemik doku defektlerinin olduğu vakalarda, hastaların bilinen rutin protetik diş tedavi yöntemleri ile tedavi edilemeyeceğinin implant uygulamasının zorunlu olduğunun, üniversite diş hekimliği fakültelerinden cerrahi, protez ve periodontoloji anabilim dallarından en az birer öğretim üyesinin katılımlarıyla oluşacak sağlık kurulu raporunda radyograların varlığında ve kaç adet implant uygulanacağının belirtilmesi şartıyla; her bir çene için en fazla 4 adet implant olmak üzere toplam 8 adet implant Kurumumuzca karşılanmaktadır.

##### SGKlı olarak diş tedavileri için özel diş kliniklerine başvurulabilir miyiz?

%40 ve üzerinde engelli kişiler ile 18 yaşını doldurmamış kişilerin ortodontik diş tedavileri hariç olmak üzere genel sağlık sigortası kapsamında olan kişiler özel sağlık hizmeti sunucuları ile Kurumumuzla sözleşmeli olmayan sağlık hizmeti sunucularında yapılacak diş tedavileri karşılanmamaktadır.

#### TÜP BEBEK

##### Tüp bebek tedavisi yaptırmak istiyorum Bu tedavi SGK tarafından hangi şartlarda karşılanmaktadır?

5510 sayılı Kanun gereği Evli olmakla birlikte çocuk sahibi olmayan genel sağlık sigortalısının tüp bebek tedavisi, mevzuatta yer alan şartların birlikte gerçekleşmesi hâlinde en fazla üç deneme ile sınırlı olmak üzere Kurumca karşılanmaktadır.

Kadının 23 yaşından büyük, 40 yaşından küçük olması, üçüncü basamak sağlık hizmeti sunucularından sağlık kurulu raporu alınması, uygulamanın yapıldığı tıbbi merkezin Kurum ile sözleşme yapmış olması, eşlerden birinin en az beş yıldır genel sağlık sigortalısı veya bakmakla yükümlü olunan kişi olup, 900 gün genel sağlık sigortası prim gün sayısının olması gerekmektedir.

##### Tüp bebek tedavisinden katılım payı alınmakta mıdır?

Bir hastalığın tedavisinin başka tıbbi bir yöntemle mümkün olmaması nedeniyle yapılacak yardımcı üreme yöntemi tedavisi dışındaki yardımcı yardımcı üreme yöntemi tedavilerinde birinci denemede %30, ikinci denemede %25, üçüncü denemede %20 oranında olmak üzere bu tedaviler için belirlenen bedeller üzerinden katılım payı alınır. (2) Yardımcı üreme yöntemi katılım payları, tedavinin sağlandığı sağlık hizmeti sunucusunca kişilerden tahsil edilir.

##### Tüp bebek tedavisinde katılım payı alınmayacak hasta grubu var mıdır?

*1005 sayılı İstiklal Madalyası Verilmiş Bulunanlara Vatani Hizmet Tertibinden Şeref Aylığı Bağlanması Hakkında Kanun hükümlerine göre şeref aylığı alan kişiler ile bunların eşlerinden,

*2330 sayılı Nakdi Tazminat ve Aylık Bağlanması Hakkında Kanun hükümlerine göre aylık alan kişiler ile bunların bakmakla yükümlü olduğu kişilerden,

*Harp malûllüğü aylığı alanlar ile 3713 sayılı Terörle Mücadele Kanunu kapsamında aylık alanlardan ve bunların bakmakla yükümlü olduğu kişilerden,

*Vazife malûllerinden,

*3713 sayılı Kanunun 21 inci maddesinde sayılan olaylara maruz kalmaları nedeniyle yaralananların tedavileri sonuçlanıncaya veya maluliyetleri kesinleşinceye kadar sağlanacak sağlık hizmetlerinde, bu kişilerden,

##### Emekli Sandığı çalışanıyım. Oğlum (KML) kronik lösemi hastasıdır. Tedavisi için ilik nakli gerekli olduğundan tüp bebek tedavisine başvurmak istiyoruz. SGK bunu karşılıyor mu?

Hasta çocuk sahibi olup, tedavisinin başka tıbbî bir yöntemle mümkün olmaması ve tıbben zorunlu görülmesi halinde bu çocuğun tedavisi amaçlı preimplantasyon genetik tarama yapılarak uygun kök hücre vericisi kardeş doğmasına yönelik olarak, bünyesinde kemik iliği transplantasyon merkezi bulunan Sağlık Bakanlığına bağlı eğitim ve araştırma hastaneler, Tıp Fakülteleri Bulunan Devlet Üniversiteleri Sağlık Uygulama ve Araştırma Merkezleri, Tıp Fakülteleri Bulunan Vakıf Üniversiteleri Sağlık Uygulama ve Araştırma Merkezleri sağlık kurulları tarafından hasta çocuk adına düzenlenen bu durumların belirtildiği genetik uzmanının yer aldığı sağlık kurulu raporuna dayanılarak yapılan IVF tedavilerine ilişkin giderler Kurumca karşılanmaktadır. Hasta çocuğunuzun tedavisi için bu şartlarda tüp bebek tedavisi karşılanmaktadır.

##### Tüp bebek tedavisi için müracaat ettik. Aşılama için ayrı, tüp bebek için ayrı hakkımız var mı?

Intra Uterin Inseminasyon (aşılama) en az 2 deneme yapıldıktan sonra (IVF) Tüp bebek tedavisi ne geçilebilir. Tüp bebek tedavisi ise 3 kezle sınırlı olup birbirlerinden ayrı tedavilerdir. Bu tedaviler birbirlerinin deneme sayısından bağımsızdırlar.

##### 39 yaşında evlendim. 41 yaşından gün alıyorum. Tüp bebek tedavisi yaptırabilir miyim?

5510 sayılı Kanun göre tüp bebek tedavisinde Kadının 23 yaşından büyük, 40 yaşından küçük olması gerekmektedir. IVF tedavisine başlanan kadının IVF uygulama tarihinde (embriyo transferinin yapıldığı tarih) 41 yaşından gün almış olması durumunda, IVF tedavisine ait bedeller Kurumca karşılanmaz. Ancak kadının 41 yaşından gün aldığı tarihten önce düzenlenmiş geçerli sağlık raporunun bulunması ve rapor tarihinden itibaren 30 gün içinde embriyo transferinin gerçekleştirilmiş olması durumunda, IVF tedavisine ilişkin sağlık hizmetleri Kurumca karşılanır.

##### Tüp bebek tedavisinde kaç deneme hakkı vardır?

5510 sayılı Kanun ve SUT gereği Kurumumuzca tüp bebek tedavisinde en fazla 3 deneme karşılanmaktadır.

##### Azoospermi hastalığı olan kişilerde tüp bebek tedavisi için üç yıl şartı var mıdır?

Erkeğin azoospermisi olması durumunda son üç yıl içinde diğer tedavi yöntemlerinden sonuç alınamamış olduğunun belgelenmesi şartı aranmaz.

##### Evlatlık çocuğumuz var. Tüp bebek tedavisinden yararlanabilir miyiz?

Evli olmakla birlikte daha önceki evliliklerinden çocuk sahibi olup olmadığına bakılmaksızın evlat edinilmiş çocukları hariç mevcut evliliğinde çocuk sahibi olmayan genel sağlık sigortalısı diğer kriterleri taşıması halinde tüp bebek tedavisinden yararlanabilir. Evlat edinilmiş çocuk sahibi olmak tüp bebek tedavisine engel değildir.

##### Tüp bebek tedavisi yaptırmak istiyorum. Kurumla anlaşması olmayan özel hastanede yaptırabilir miyim? Faturalarımı SGK götürerek ücretimi alabilir miyim?

Kurumla sözleşmeli olmayan bir sağlık kurumunda tüp bebek tedavisi yaptırılırsa Kurumca herhangi bir ödeme yapılmaz.

##### Tüp bebek tedavi uygulamasında eşler için bir yaş sınırı bulunmakta mıdır?

Tüp bebek tedavisinde; kadının 23 yaşından büyük, 40 yaşından küçük olması gerekmekte olup erkek için yaş sınırı bulunmamaktadır.

##### Tüp bebek tedavisi için sağlık raporunu nerden alabilirim?

IVF tedavisi için gerekli sağlık kurulu raporu; üçüncü basamak sağlık hizmeti sunucularında, iki kadın hastalıkları ve doğum uzman hekimi ve bir üroloji uzman hekiminin katılımı ile düzenlenecektir.

#### FİZİK TEDAVİ

##### Evde fizik tedavi ve rehabilitasyon uygulaması almak mümkün müdür?

Sağlık Bakanlığına bağlı sağlık hizmeti sunucuları bünyesinde evde sağlık hizmeti verilmekte olup belirlenmiş fizik tedavi ve rehabilitasyon uygulamaları, evde sağlık hizmetleri kapsamında Kurumumuzca karşılanmaktadır. Özel sağlık hizmeti sunucularınca verilen evde bakım hizmetinin bedeli Kurumumuzca karşılanmamaktadır.

##### Tekrar fizik tedavisi almak için gittiğimde 1 yıl geçmeden aynı bölgeden fizik tedavisi alınamaz denildi. Konu hakkında bilgi almak istiyorum.

Sağlık Uygulama Tebliğine göre SUT eki EK-2/D-2 Listesinde (*) işaretli tanılar hariç olmak üzere bir hasta için son bir yıl içinde bir bölge için en fazla 30 seans fizik tedavi ve rehabilitasyon tedavisi Kurumuzca karşılanmaktadır. Bir yıl içinde, aynı bölge için 30 seans olan fizik tedavi hakkınız için en fazla iki sağlık raporu düzenlenerek tedaviyi iki ayrı zamanda alma hakkınız bulunmaktadır.

##### Belimden fizik tedavi aldıktan sonra bacak ve koldan hemen fizik tedavisi alabilir miyim? Fizik tedavi uygulamaları için ilave ücret öder miyim?

Sağlık Uygulama Tebliğine göre SUT eki EK-2/D-2 Fizik Tedavi ve Rehabilitasyon Tanı Listesinde (*) işaretli tanılar hariç olmak üzere bir hasta için son bir yıl içinde en fazla bir bölge için en fazla 30 seans, iki farklı vücut bölgesinden toplam 60 seans fizik tedavi ve rehabilitasyon tedavisi Kurumca karşılanmaktadır. Bel bölgenizden fizik tedavi alma hakkınız 1 yıl içerisinde 30 seans olup farklı bir bölge olma şartı ile en fazla bir bölgenizden daha 30 seans fizik tedavi uygulaması alabilirsiniz.

İlave ücret 5510 sayılı Kanunun 73 üncü maddesine dayanılarak Kurumla sözleşmeli vakıf üniversiteleri ile özel sağlık hizmeti sunucuları (SHS) tarafından Kurumca belirlenen oranı geçmemek kaydıyla kişilerden alınan ücrettir. Bu hastaneleri tercih eden genel sağlık sigortası (GSS) kapsamında olan kişilerden Sağlık Uygulama Tebliğinde (SUT) ve eklerinde yer alan Kuruma fatura edilen işlem bedellerinin iki katına kadar ilave ücret alınabilmektedir.

##### Sigorta emeklileri ve Emekli Sandığı emeklileri için fizik tedavi hizmetleri 1 yıl içerisinde 30 seans yapılması doğru mudur? Konu hakkında bilgi almak istiyorum.

Fizik tedavi uygulamaları emekliler de dahil olmak üzere genel sağlık sigortalısı ve bakmakla yükümlüsü olan kişilerin tamamını kapsayacak şekilde Sağlık Uygulama Tebliğine göre Kurumumuzca karşılanmaktadır. SUT eki EK-2/D-2 Listesinde (*) işaretli tanılarda 30 seansın üzerinde fizik tedavi ve uygulamaları Kurumumuzca karşılanmaktadır.

##### %90 özürlü kişinin, evde fizik tedavi hizmeti almasını Kurum karşılıyor mu? Özel hastanelerin verdiği karşılanıyor mu?

Sağlık Bakanlığına bağlı sağlık hizmeti sunucuları bünyesinde; “Sağlık Bakanlığınca Sunulan Evde Sağlık Hizmetlerinin Uygulama Usul ve Esasları Hakkında Yönerge” doğrultusunda evde sağlık hizmeti verilmekte olup belirlenmiş fizik tedavi ve rehabilitasyon uygulamaları, evde sağlık hizmetleri kapsamında Kurumumuzca karşılanmaktadır. Özel sağlık hizmeti sunucularınca verilen evde bakım hizmetinin bedeli Kurumumuzca karşılanmamaktadır.

##### Bir bölgeye fizik tedavisi yapıldıktan sonra ikinci bölgeye fizik tedavi yapılabilmesi için 6 ay beklemek zorunluluğu şeklinde uygulama var mıdır?

Sağlık Uygulama Tebliğine göre SUT eki EK-2/D-2 Listesinde (*) işaretli tanılar hariç olmak üzere bir hasta için son bir yıl içinde en fazla bir bölge için en fazla 30 seans, iki farklı vücut bölgesinden toplam 60 seans fizik tedavi ve rehabilitasyon tedavisi Kurumumuzca karşılanmaktadır. SUTa göre iki ayrı bölgeye yapılan fizik tedavi uygulamalarında 6 ay beklemek zorunluluğu şeklinde uygulama bulunmamaktadır.

##### Kemik yoğunluğu ölçümü ve fizik tedavi hizmetleri SGK tarafından karşılanıyor mu?

Hekim tarafından uygun görülmesi halinde kemik yoğunluğunu ölçen kemik danstiometri hizmeti Kurumumuzca karşılanmaktadır.

Fizik tedavi ve rahabilitasyon uygulamları ise SUTda tanımlanan sağlık raporlarının (uzman hekim/sağlık kurulu) düzenlenmesi halinde SUT eki EK-2/D-2 Listesinde yer alan tanılarda Kurumumuzca karşılanmaktadır.

##### Fizik tedavi ve rehabilitasyon hizmeti almak için tüm hastanelere başvurabilir miyim?

Kurumumuz ile sağlık hizmeti sunucuları arasında sözleşme/protokol imzalanmaktadır. Bu şekilde sağlanan sağlık hizmetlerinin geri ödemesi yapılmaktadır. Genel sağlık sigortası (GSS) kapsamında yer alan kişilerin sözleşmeli/protokollü sağlık hizmeti sunucularına başvurmaları gerekir. Sözleşmesiz sağlık hizmeti sunucularına ise ancak Kurum mevzuatımızda yer alan acil haller nedeni ile başvurabilir.

##### 11 günlük fizik tedavi süresinde 5 gününde tedavisi kesildiğinde geri kalan süreyi devam ettirebilir miyim? Farklı hastaneye aynı tedavi için müracaat edebilir miyim?

Kurumla sözleşmeli/protokollü sağlık hizmeti sunucularında sağlık raporunda belirtilen fizik tedavi ve rehabilitasyon uygulamasına, tedaviye başlanıldıktan sonra 5 iş gününden fazla ara verilmesi halinde ara verildikten sonra yeni bir sağlık raporu düzenlenmesi gerekmektedir. SUT eki EK-2/D-2 Listesinde G80 ve (*) işaretli tanılarda ise sağlık raporunda belirtilen fizik tedavi ve rehabilitasyon uygulamasına ara verilmesi halinde ara verildikten sonra yeni bir sağlık raporu düzenlenmesine gerek olmayıp aynı sağlık raporu ile tedaviye devam edilebilir.

##### Anlaşmalı olan özel hastanede fizik tedavisi olunduğunda tedavi ücreti istenmesi yasal mı? Bilgi almak istiyorum.

İlave ücret 5510 sayılı Kanunun 73 üncü maddesine dayanılarak Kurumla sözleşmeli vakıf üniversiteleri ile özel özel sağlık hizmeti sunucuları tarafından Kurumca belirlenen oranı geçmemek kaydıyla kişilerden alınan ücrettir. Bu hastaneleri tercih eden genel sağlık sigortası (GSS) kapsamında olan kişilerden Sağlık Uygulama Tebliğinde (SUT) ve eklerinde yer alan Kuruma fatura edilen işlem bedellerinin iki katına kadar ilave ücret alınabilmektedir.

Fazla ya da haksız alındığını düşündüğünüz ilave ücretler için elinizdeki fatura, bilgi ve belgelerle bağlı bulunduğunuz İl Müdürlüğüne başvurabilirsiniz.

##### Yatarak tedavilerde farklı bölgelerde aynı anda fizik tedavi alınabilir mi? Aynı anda hem boyun hem bel bölgesini tedavisi yapılabilir mi?

Yatarak fizik tedavi ve rehabilitasyon uygulamalarında; SUT eki EK-2/D-2 Listesinde (*) işaretli tanılarda ve G80 kodlu tanılarda bölge kontrolü yapılmadığından tedaviler tüm vücut olarak karşılanmaktadır. Diğer tanılarda ise; aynı bölge için bir seans olmak üzere en fazla iki bölgeden yapılan fizik tedavi ve rehabilitasyon uygulamaları Kurumumuzca karşılanmaktadır.

Ancak özel sağlık hizmeti sunucularında yatarak tedavilerde; SUT eki EK-2/D-2 Listesinde (D) grubu hariç diğer tanılarda yapılan tedaviler Kurumumuzca karşılanmaktadır.

##### Felç geçirmiş hastalar fizik tedavi ve rehabilitasyon uygulamalarını nasıl alabilirler?

Felç geçirmiş hastalar SUT eki EK-2/D-2 Listesinde (*) işaretli tanılar arasında yer almaktadır. SUT’ta tanımlanan sağlık raporu ile bir yıl içerisinde uygulanan fizik tedavi ve rehabilitasyon uygulamaları Kurumumuzca karşılanmaktadır. Devam eden yıllarda; her yıl için SUT’da belirtilen sağlık raporuna istinaden 0-30 ve 31-60 seans uygulanan fizik tedavi ve rehabilitasyon uygulamaları Kurumla protokollü/sözleşmeli özel ve resmi sağlık hizmeti sunucularında Kurumumuzca karşılanmaktadır. 61 seans sonrası tedaviler ise; 3. basamak sağlık hizmeti sunucusunda ve Sağlık Bakanlığı’na bağlı sağlık hizmeti sunucularınca verilmesi halinde (Sağlık Bakanlığı sağlık hizmeti sunucularınca sağlık kurulu raporu düzenlenmesi kaydıyla) Kurumumuzca karşılanır.

##### Serebral Palsili hastaların fizik tedavi ve rehabilitasyon uygulamaları nasıl karşılanır?

SUT eki EK-2/D-2 Listesinde yer alan G80 (serebral palsi) tanısında SUTta belirtilen raporlar ile her yıl için en fazla 90 seans fizik tedavi ve rehabilitasyon uygulamaları Kurumumuzla sözleşmeli/protokollü özel ve resmi sağlık hizmeti sunucularında karşılanmaktadır. Ancak 16 yaşından büyük olan hastalarda 31-60 seans ve 61-90 seansa kadar olan fizik tedavi ve rehabilitasyon uygulamaları sadece resmi sağlık hizmeti sunucularında uygulandığında Kurumumuzca karşılanmakta olup özel sağlık hizmeti sunucularında karşılanmamaktadır. 61 seans üzeri tedavilerin Sağlık Bakanlığı sağlık hizmeti sunucularınca sağlık kurulu raporunun düzenlenmesi ve tedavinin Sağlık Bakanlığı’na bağlı sağlık hizmeti sunucularınca verilmesi halinde de Kurumumuzca karşılanmaktadır.

##### Serebral Palsili hastaların 90 seanstan fazla fizik tedavi ve rehabilitasyon alması mümkün müdür?

Serebral palsi tanısında cerrahi girişim veya botulismus toksini uygulandığı takdirde fizik tedavi ve rehabilitasyon uygulamaları üçüncü basamak sağlık kurumu sağlık kurulunca düzenlenen raporları ile Kurumumuz ile sözleşmeli tüm sağlık hizmeti sunucuları özel sağlık hizmeti sunucuları da dahil olmak üzere, her yıl en fazla iki kez ilave 30ar seans olarak Kurumumuzca karşılanmaktadır.

#### GÜNDELİK VE YOL GİDERLERİ

##### Belli bir program çerçevesinde tedavi gören (kemoterapi, radyoterapi, diyaliz vb) hastaların her defasında sevk alması gerekli midir?

Belli bir program çerçevesinde tedavi gören (kemoterapi, radyoterapi, diyaliz vb) genel sağlık sigortalısı ve bakmakla yükümlü olduğu kişilerin ilk sevk belgesine istinaden tedavilerinin devamı niteliğindeki diğer müracaatları nedeniyle oluşan yol gideri, gündelik ve refakatçi giderlerinin ödenmesinde, her gidişleri için sevk belgesi aranmaz. Ödeme işlemleri, ilk sevk belgesine istinaden diğer müracaatlara ilişkin tedavi gördüğü tarihleri belirtir müracaat edilen sağlık hizmeti sunucusunca düzenlenecek belge doğrultusunda yürütülür.

##### Genel sağlık sigortasından yararlandırılan kişilerin cenazesinin nakline ilişkin giderler kurumca karşılanır mı?

Yerleşim yeri dışındaki sağlık hizmeti sunucusuna sevk edilen, ancak yapılan tedavilere rağmen vefat eden genel sağlık sigortasından yararlandırılan kişilerin cenazesinin nakline ilişkin giderler Kurumumuzca karşılanır. Kamu personelinin vefatı halinde ise cenaze giderleri Kurumlarınca karşılanır.

##### Gündelik ücret hangi şartlarda ödenir?

Genel sağlık sigortalısı ve bakmakla yükümlü olduğu kişiler ile refakatçisine, yerleşim yeri dışındaki sağlık hizmeti sunucusuna sevklerinde,

1. Ayakta tedavilerde, sevk edildikleri sağlık hizmeti sunucusuna müracaat tarihi ile tedavinin sona erdiği tarihler arasında, istirahat raporu verilen süreler dışında kalan günler için gündelik ödenir.

Ayaktan tedavinin başvuru tarihinden itibaren 10 günü aşması halinde, gerekçesinin sevk belgesinde belirtilmesi durumunda 10 günü aşan süreler için de gündelik ödenir.

2. Yatarak tedavilerde, kişilerin yemek ve yatak giderleri Kurumca karşılandığından ayrıca gündelik ödenmez. Gidiş ve dönüş tarihleri için gündelik ödenir.

##### Ödenen gündelik ücret nasıl hesaplanır?

Gündelikler; il dâhilindeki sevklerde (ilçe-merkez arası) 100, iller arası sevklerde ise 200 gösterge rakamının devlet memurları aylıklarına uygulanan katsayı ile çarpımı sonucu bulunacak tutar üzerinden ödenir. Gündelik giderlerinin ödenmesinde uygulanacak gösterge rakamlarının ödemeye esas ücrete çevrilmesinde; gösterge rakamlarının devlet memurları aylıklarına uygulanan katsayı ile çarpılması sonucu bulunacak tutar, yuvarlama işlemi yapılmaksızın virgülden sonraki basamaklar alınmayarak uygulanır.

##### Kaplıca tedavilerinde yol gideri ve gündelikler hangi şartlarda ödenmektedir?

Kaplıca tedavisine gerek görülenler, Sağlık Bakanlığınca İşletme İzni Verilen Kaplıca Tesislerine müracaat edebilirler. Kaplıca tedavilerine ilişkin yol giderleri ve gündelikler sağlık kurulu raporuna dayanılarak karşılanacak olup ayrıca sevk formu aranmayacaktır. Ödeme işlemleri, tedavinin sağlanabildiği en yakın kaplıca tesisinin bulunduğu yerleşim yeri esas alınarak yapılmaktadır. Raporda refakatin tıbben gerekli olduğunun belirtilmesi ve tedavinin yapıldığı tesis tarafından refakatçi kalındığının belgelenmesi halinde refakatçinin yol giderleri ve gündelikleri Kurumca karşılanır.

##### Kaplıca tedavilerinde ne kadar yol ücreti ödenmektedir?

Kaplıca tedavilerinde yol gideri yalnızca mutat taşıt bedeli üzerinden Kurumumuzca karşılanmaktadır.

##### Kaplıca tedavilerinde sağlık kurulu raporlarının geçerlilik süresi ne kadardır?

Sağlık kurulu raporunun düzenlendiği tarihten itibaren 6 (altı) ay geçerlidir.

##### Kaplıca tedavilerinde müracaat süresi ne kadardır?

Kaplıca tedavisine gerek görülenler sağlık raporunun düzenlendiği gün dahil (5) beş iş günü içerisinde tesise müracaat etmeleri gerekmektedir. Bu süre içinde müracaat edemeyenlerin ise raporun geçerli olduğu 6(altı) aylık süre içerisinde bir sağlık hizmeti sunucusu tarafından sevk belgesi düzenlenerek sevk edilmeleri gerekmektedir.

##### Kaplıca tedavilerinde hangi giderler karşılanmaktadır?

Kaplıca tedavilerinde yol, gündelik ve refakatçi giderleri ile her gün için bir adet olmak üzere SUT’ta yer alan banyo-kaplıca bedeli karşılanmaktadır.

##### Genel sağlık sigortalıları tedavi için yerleşim yeri dışına ambulans veya uçak ile gidebilir mi? Bu şekilde gidiş- dönüş yol giderinin ödenebilmesi için neler gereklidir?

Genel sağlık sigortalısı ve bakmakla yükümlü olduğu kişilerin mutat taşıt dışı araç ile (ambulans, ticari taksi, tarifeli uçak vs.) nakile ilişkin gidiş- dönüş yol giderinin ödenebilmesi için sevk yapan hastane tarafından, hastalığın ne olduğu, mutat taşıt aracı ile seyahat edememe gerekçeleri ve taşıt tipinin belirtildiği sağlık kurulu raporu düzenlenmesi ve Kurumca kabul edilmesi gerekmektedir. Dönüş için yol gideri ödenmesinde, sağlık kurulu raporunu tedavinin yapıldığı hastane tarafından düzenlenmesi gereklidir.

##### Mutat taşıt dışı araçla bilet/fatura gerekli midir?

Mutat taşıt dışı araçlar (tarifeli uçak, taksi vb.) ile nakile ilişkin yol gideri ödemelerinde bilet/ fatura ibrazı şarttır. Bilet/ fatura ibraz edilmemesi halinde söz konusu yol gideri mutat taşıt bedeli üzerinden ödenir.

##### Yerleşim dışına yapılan sevklerde mutat taşıt dışı araç (taksi,ambulans,uçak vs) ile nakile ilişkin yol gideri ödenebilir mi?

Hastalığın ne olduğu, mutat taşıt araç ile seyahat edememe gerekçeleri ve taşıt tipinin belirtildiği sağlık kurulu raporu düzenlenmesi ve Kurumca kabul edilmesi gerekmektedir.

##### Hastalıkları nedeniyle bulundukları yerden başka bir yere sevk edilen kimselerin özel araçları ile gitmeleri halinde yol gideri ödenir mi?

Kişilerin özel araçları ile sağlık hizmeti sunucusuna gidiş ve dönüşlerinde mutat taşıt ücreti ödenir.

##### Hastalıkları nedeniyle bulundukları yerden başka bir yere sevk edilen kişilerin ticari taksi ile gitmeleri halinde yol gideri ödenir mi?

Ticari taksi mutat taşıt dışı araç olarak kabul edilmektedir. Sevk edildiği yer yerleşim yeri dışı olmalıdır. Sağlık kurulu raporu bulunması şartı ile ticari taksi için ödenecek ücret, ilgili yerleşim yerleri arası için geçerli mutat taşıt ücreti bedelinin 5 (beş) katını geçemez.

##### Hastalıkları nedeniyle bulundukları yerden başka bir yere sevk edilen kişilerin ambulans ile gitmeleri halinde yol gideri ödenir mi?

Ambulans mutat taşıt dışı araç olarak kabul edilmektedir. Sevk edildiği yer yerleşim yeri dışı olmalıdır. Sağlık kurulu raporunda belirtilmesi şartı ile Kara ambulansı ve hasta nakil aracı ücreti, 07/12/2006 tarih, 26369 sayılı Resmi Gazetede yayımlanan “Ambulanslar ve Acil Sağlık Araçları İle Ambulans Hizmetleri Yönetmeliği”nin 28 inci maddesi gereği belirlenen asgari fiyatlar esas alınarak ödenir. Ancak özel kara ambulans firmalarının Sağlık Bakanlığı onayı ile yürürlüğe giren Ambulans Ücret Tarifesinden daha düşük bedelle hasta nakil beyanlarının olması durumunda, kamu ve Kurum yararı doğrultusunda belirlenen ücret tarifesinden daha düşük fatura edilmesi halinde fatura bedeli üzerinden ödeme yapılır.

##### Hastalıkları nedeniyle bulundukları yerden başka bir yere sevk edilen kişilerin uçak ile gitmeleri halinde yol gideri ödenir mi?

Sağlık kurulu raporlarında yerleşim yeri dışına uçak ile sevk edilen hastaların ibraz ettikleri bilet/fatura karşılığında VIP, Business Class vb talep edilse dahi ekonomik sınıf bedeli üzerinden ödenmektedir.

##### Yerleşim yeri içinde sağlık durumu nedeniyle ticari taksi, ambulansla sevkleri tıbben zorunlu olan hastalarının ambulans bedeli kurumca karşılanır mı?

Yerleşim yeri içindeki nakiller için yol ve gündelik gideri ödenmesi mümkün bulunmamaktadır.

##### Seyahat amaçlı bulunduğum ilde rahatsızlanmam nedeniyle tedavi oldum. İkametime sevk ve sağlık kurulu raporu düzenlenerek mutat dışı araçla gönderildim. Bu giderlerimi alabilir miyim?

Sevk yapılmaksızın yerleşim yeri dışındaki bir sağlık hizmeti sunucusundan sağlık hizmeti alınması hâlinde yol gideri ve gündelik ödenmez.

##### Hasta sevklerinde refakatçi ücreti ödenir mi?

Sevki düzenleyen sağlık hizmeti sunucusunca refakatin tıbben gerekli olduğunun, sevk ile müracaat edilen sağlık hizmeti sunucusunca refakatçi eşliğinde gelindiğinin/kalındığının sevk belgesinde belirtilmesi halinde bir kişiyle sınırlı olmak üzere refakatçi giderleri Kurumca karşılanır.

(%40 ve üzeri engelli kişilerde, organ, doku, kök hücre nakli, uzuv replantasyonu tedavilerinde ve 18 yaşını doldurmamış çocuklar için bir kişi ile sınırlı olmak üzere refakatçi giderlerinin ödenmesinde bu koşullar aranmaz.)

##### Sigortalı tarafından çocuklarına yapılan refakat durumunda refakatçi ücreti her çocuk için ayrı ayrı ödenir mi?

Aynı aileden olan iki ayrı hastanın yerleşim yeri dışındaki aynı il ve/veya aynı sağlık tesisine ayrı ayrı refakatli sevki lüzum görülmesi gibi durumlarda her iki hastaya aynı kişinin refakat ettiğinin belirlenmesi halinde tek refakatçi ücreti ödenecektir. İki ayrı hastaya tek kişinin refakat etmesi halinin beyan veya belge ile Kurumca tespit edilmiş olması gerekmektedir. Sevk edilen iki ayrı hastaya iki ayrı kişinin refakat ettiğinin tespiti halinde ise her iki refakatçiye ilişkin giderler karşılanacaktır.

##### Sevkin yapıldığı tarihten itibaren kaç gün içinde sevkin yapıldığı sağlık hizmeti sunucusuna müracaat edilmeli?

Sevkin yapıldığı tarihten (sevk yapılan gün dahil) itibaren 5 (beş) işgünü içinde sevkin yapıldığı sağlık hizmeti sunucuna müracaat etmiş olmaları gerekmektedir.

##### Yol gideri ve gündeliklerin ödenebilmesi için sevklerin hangi basamak sağlık hizmet sunucusu tarafından yapılması gerekir?

Sevkin, Kurumca belirlenen istisnalar hariç olmak üzere, sözleşmeli ikinci veya üçüncü basamak sağlık hizmeti sunucusunca yapılmış olması gerekir.

##### Sevk edilen yer üzerinden yol gideri ödenebilmesi için kurumca belirlenen istisnalar nelerdir?

1. Üçüncü basamak sağlık hizmeti sunucularınca yapılan sevkler,
2. Organ, doku ve kök hücre nakli tedavisi ve/veya kontrolü (donör dahil) için yapılan sevkler,
3. Kanser tedavisi ve/veya kontrolü için yapılan sevkler,
4. Uzuv replantasyonu veya kontrolü için yapılan sevkler,
5. SUT’un 1.7 numaralı maddesinde tanımlanan acil hal nedeniyle yapılan sevkler,
6. Meslek hastalığı tedavisi ve/veya kontrolü nedeniyle meslek hastalığı hastanesine yapılan sevkler.

##### Acil hal nedeniyle sağlık kurulu raporu düzenlenmeksizin sevk yapılması halinde yol gideri ödenir mi?

Acil hal nedeniyle sağlık kurulu raporu düzenlenmeksizin sevk edilen kişinin kara ambulansı ve hasta nakil aracı da dahil olmak üzere mutat taşıt dışı araç ile nakline ilişkin yol gideri, acil hal nedeniyle naklin gerektiğinin tıbbi gerekçeleriyle birlikte ilgili hekim tarafından imzalanmış belge ile belgelenmesi ve Kurumca kabul edilmesi halinde karşılanır.

##### Aile hekimlikleri ve Toplum Sağlığı Merkezi hekimleri tarafından yapılan sevkler hangi koşullarda geçerlidir?

Belirli aralıklarla kontrolü uygun görülen; organ, doku ve kök hücre nakli uygulanan, kanser tedavisi gören, uzuv replantasyonu yapılan veya meslek hastalıkları hastanesinde meslek hastalığı nedeniyle tedavi olan hastaların kontrol amaçlı sevkleri, kontrole çağrıldığını gösteren belgeye istinaden birinci basamak sağlık hizmeti sunucuları dâhil tüm sağlık hizmeti sunucularınca yapılabilecektir.

##### Tedavi sonrasında kontrole çağrılması durumunda yol gideri karşılanır mı?

Organ, doku ve kök hücre nakli, kanser tedavisi, uzuv replantasyonu, meslek hastalıkları hastanesinde meslek hastalığı nedeniyle yapılan tedaviler dışında kalan tedavilerin/hastalıkların kontrol çağrılarına ilişkin giderler Kurumca karşılanmaz.

##### İlçemizde hastane yok aile hekiminden sevk alabilir miyim?

İkinci veya üçüncü basamak hastane bulunmayan ilçelerde, aile hekimleri tarafından yapılan sevklere ilişkin yol gideri, en yakın ikinci basamak hastanenin bulunduğu yerleşim yeri esas alınarak karşılanır.

##### Sevk belgesinde belirtilen branşa müracaat etmek şart mıdır?

Yol, gündelik, refakatçi giderlerinin ödenebilmesi için; sevk edilen şehirde bulunan hastanenin sevk edilen branşına 5 iş günü içerisinde başvurulması gerekmektedir. Sevk edilen branşın uygun görüp aynı hastane veya aynı ilde başka bir branşa tedavinin devamı niteliğinde sevk etmesi durumunda da yol, gündelik, refakat giderleri karşılanmaktadır.

#### SAĞLIK RAPORU

##### Sağlık raporu almak istenildiğinde Sosyal Güvenlik Kurumunca bedeli karşılanmakta mıdır?

Sevk belgesi düzenlenmek suretiyle maluliyet, meslek hastalığı ve kontrol muayeneleri vb nedenlerle sağlık hizmeti sunucusuna sevk edilen kişiler için düzenlenen sağlık raporları ile ilaç ve tıbbi malzeme temini de dâhil olmak üzere tedavi amacıyla düzenlenen sağlık raporları Kurumumuzca karşılanmaktadır.

##### Hangi hallerde alınan sağlık raporu bedelleri Sosyal Güvenlik Kurumu tarafından karşılanmaz?

Engellilik raporu, ehliyet raporu, vasi tayini raporu ,portör muayeneleri ve işlemleri, tarama amaçlı muayene ve işlemler vb özel amaçla kullanılacak durum belirtir rapor bedelleri ile bu durumların tespitine yönelik yapılan işlem bedelleri Kurumca karşılanmamaktadır.

##### Engelli raporu için hastaneye başvurulduğunda Sosyal Güvenlik Kurumu tarafından karşılanmakta mıdır?

Engellilik raporu, ehliyet raporu, vasi tayini raporu, portör muayeneleri ve işlemleri, tarama amaçlı muayene ve işlemler vb özel amaçla kullanılacak durum belirtir rapor bedelleri ile bu durumların tespitine yönelik yapılan işlem bedelleri Kurumca karşılanmamaktadır.

##### Meslek hastalığı tespiti amacıyla hastaneye başvuru yapıldığında sağlık raporu için ücret ödenir mi?

Kurum birimlerince sevk belgesi düzenlenmek suretiyle maluliyet, meslek hastalığı ve kontrol muayeneleri vb nedenlerle sağlık hizmeti sunucusuna sevk edilen kişiler için düzenlenen sağlık raporları Kurumumuzca karşılandığından ücret alınmaması gerekmektedir.

##### Devlet memuru ataması sonrası işe başlamak için sağlık raporu SGK tarafından karşılanıyor mu?

İşe başlamak için istenen rapor özel amaçla kullanılacak durum bildirir rapor olduğundan Kurumumuzca karşılanmamaktadır.

##### Evlilik muayenesi ve vasi tayini için Devlet Hastanesine başvuru halinde ücret talep edilir mi?

Özel amaçla kullanılacak raporlar ve bunlarla ilgili muayene bedelleri Kurumumuzca karşılanmadığından kişiden ücret talep edilir.

##### İlaç ve tıbbi malzeme almak için istenilen sağlık raporlarına ücret ödenir mi?

Söz konusu raporlar tedavi amacıyla düzenlenen sağlık raporları olduğundan Kurumumuzca karşılanmaktadır. Bu amaçlı raporlar için kişilerden ücret talep edilemez.

#### YEŞİL KARTLILARIN SAĞLIK YARDIMINDAN YARARLANMALARI

##### Yeşil kartlı hastalar özel hastanelerde sağlık hizmetlerinden faydalanabilir mi?

5510 sayılı Kanunun 60 ıncı maddesinin birinci fıkrasının (c) bendinin (1) ve (3) numaralı alt bentlerinde tanımlı olan kişiler özel sevk kurallarına tabidir. Yeşil kartlılar bu kapsamda yer almakta olup acil haller, hiperbarik oksijen tedavisi ve trafik kazası nedeniyle özel sağlık hizmeti sunucularına doğrudan müracaat yapabilir. Hasta acil hal müracaatının Kurum inceleme birimlerince kabul edilmesi gerekmektedir. Ayrıca yoğun bakım, radyoterapi tedavisi için mevzuata uygun sevk edilmeleri halinde özel sağlık hizmeti sunucularında sağlık hizmetlerinden yararlanmaktadırlar.

##### Yeşil kartlıyım çocuğumu acil durumlarda özel hastaneye götürebilir miyim?

Yeşil kartlı hastalar, 5510 sayılı Kanunun 70 inci maddesi gereği özel sevk kurallarına tabidir. Ancak acil hal durumlarında özel sağlık hizmeti sunucularına doğrudan başvurabilmektedir. Acil hal tanımı ise; ani gelişen hastalık, kaza, yaralanma ve benzeri durumlarda olayın meydana gelmesini takip eden ilk 24 saat içinde tıbbi müdahale gerektiren durumlar ile ivedilikle tıbbi müdahale yapılmadığı veya başka bir sağlık kuruluşuna nakli halinde hayatın ve/veya sağlık bütünlüğünün kaybedilme riskinin doğacağı kabul edilen durumlardır. Bu şartları sağlayan yeşil kartlı hastalar özel hastaneye başvurabilir. Hasta acil hal müracaatının Kurum inceleme birimlerince kabul edilmesi gerekmektedir.

##### Yeşil kartlı hastalar tedavileri için üniversite hastanelerine başvurabilir mi?

Yeşil kartlı hastalar, 5510 sayılı Kanunun 70 inci maddesi gereği özel sevk kurallarına tabidir. Yeşil kartlı hastalar Sağlık Bakanlığına bağlı üniversite hastanelerine ve Kurumumuz ile götürü bedel üzerinden sağlık hizmeti alım sözleşmesi imzalayan üniversite hastanelerine doğrudan müracaat edebilmektedirler. Vakıf üniversitelerine yapılacak müracaatları özel sevk kurallarına tabidir.

##### Yeşil kartlı hastaların ödedikleri katılım payı ücretleri geri alınabilir mi?

Yeşil kartlılar ödemiş oldukları katılım paylarını talepleri halinde, 3294 sayılı Sosyal Yardımlaşma ve Dayanışmayı Teşvik Kanunu hükümlerine göre Sosyal Yardımlaşma ve Dayanışma Vakıflarınca kendilerine geri ödenmektedir.

#### YURT DIŞI TEDAVİ GİDERLERİ

##### Yurt dışında sürekli görevliyim. Yapmış olduğum sağlık giderleri için kurumunuzca yapılacak ödemeler için hangi belgeler istenilmektedir?

Ödeme için istenilen belgeler,

1. Yurt dışında görevli olduğunuza dair onay
2. Mahalli konsolosluktan tasdikli rapor, fatura ve diğer belgelerin aslına uygunluğu onaylanmış suretleri istenilmektedir.

##### Yurt dışında sürekli görevle gönderilen devlet memuruyum. Eşim yanımda olup, rahatsızlanmıştır. Ameliyat ve tedavi masrafları SGK tarafından karşılanıyor mu?

Sürekli görevle yurt dışına gönderilenler ile birlikte yurt dışında bulunduğu bakmakla yükümlü olduğu kişilere, acil hal olup olmadığına bakılmaksızın, sağlık hizmetleri bedelleri, yurtiçinde sözleşmeli sağlık hizmeti sunucularına tedavinin yapıldığı tarihte ödenen en yüksek tutarı aşmamak kaydıyla Kurumca karşılanmaktadır.

Sağlık hizmeti giderleri, öncelikle işverenler tarafından ödenir ve yurt dışında görevli olunduğuna dair belge ile birlikte mahalli konsolosluktan tasdikli rapor ve sair belgelere (fatura vb.) dayanılarak Kurumdan talep edilir. Kurumca ödemeler, ödeme tarihindeki Türkiye Cumhuriyeti Merkez Bankası döviz satış kuru esas alınarak Türk Lirası üzerinden yapılır. Tedavi giderinin Kurumun ödediği tutarları aşması halinde aşan kısım, işverenlerce karşılanır.

##### Yurt dışında 5 ay süreyle görevlendirildim. Eşim benimle beraber 2 aydır yanımda bulunmaktadır. Hastalanması halinde tedavi giderleri ne şekilde karşılanacaktır?

Geçici görevle (6 aydan kısa süreyle) yurt dışına görevlendirilen kişilerin sadece acil hallerde kendilerinin sağlık giderleri karşılanmakta olup, bakmakla yükümlü olunan kişilerin sağlık giderleri ise karşılanmamaktadır.

##### Yurt dışında sürekli görevli olarak bulunmakta iken vefat edenin cenaze giderleri SGK tarafından ödenir mi?

Yurt dışında geçici veya sürekli görevle gönderilen kişilerin vefatları halinde cenaze giderleri Kurumumuzca ödenmemektedir. Bu konudaki talebin ilgilinin çalıştığı Kurumuna yapılması gerekmektedir.

##### Yurt dışında geçici görevli bulunduğu sırada hastamız beyin kanaması geçirmiştir. Acilen ülkemize ambulans uçakla Türkiye’ye getirilmesi gerekmektedir. Ambulans gideri ödenir mi?

Kurumumuzca yurt dışında geçici veya sürekli görevle gönderilen kişiler için yol gideri ödenmemektedir. Bu konudaki talebin ilgilinin çalıştığı Kurumuna yapılması gerekmektedir.

##### Ülkemizde yapılmayan tetkiklerin yurt dışında yaptırılması için ne yapılması gerekir?

1. SUT eki “Yurtdışı Tetkike İlişkin Sağlık Kurulu Raporu” (EK-2/E-2) formatına uygun olarak tetkike ilişkin rapor düzenlenmesi gerekir.
2. Düzenlenen raporda yer alan tetkikin ülkemizde yapılamadığının Sağlık Bakanlığınca onaylanması gerekir.
3. Sonrasında tetkikin yurt dışında yapılması onayı Kurumumuzca da uygun görülmesi durumunda tetkik bedeli, tetkiki yapan yurt dışı sağlık hizmet sunucusunca düzenlenen faturada belirtilen tutar üzerinden tarafınıza ödeme yapılacaktır.

##### Yurt dışına turistik amaçlı giden 5510 sayılı Kanunun 4/c kapsamındaki sigortalılarının hastalanmaları halinde tedavi giderleri ne şekilde karşılanmakta olup, ikili sosyal güvenlik sözleşme hükümlerinden yararlanma imkanları var mıdır?

Turistik amaçlı yurt dışında bulunan 4/C sigortalısı veya bakmakla yükümlü olduğu aile bireylerinin hastalanmaları halinde kendileri tarafından karşılanan tedavi giderleri Kurumumuzca karşılanmamaktadır. Ancak; Almanya, Belçika, Karadağ ve KKTC ile ülkemiz arasında imzalanan sosyal güvenlik sözleşmelerinin ilgili hükümleri gereğince bu ülkelere turistik amaçla giden 4/C sigortalıları ile bakmakla yükümlü olduğu aile bireylerinin bu ülkelere gitmeden önce kayıtlı oldukları SGİM/SGM'lere müracaat ederek gerekli sağlık yardım formüllerini almaları ve bunu gtitikleri ülkelerin ilgili kurumuna kayıt ve tescil ettirmeleri şartıyla, durumlarının acil tedaviyi gerektirmesi halinde gittikleri bu ülkede aldıkları sağlık yardımlarının bedeli Kurumumuzca karşılanmaktadır. Bu şekilde sunulan sağlık hizmetlerinin bedeli, sözleşmeli ülke kurumu tarafından Kurumumuza fatura edilmekte ve gerekli incelemelerin yapılmasına mukabil sağlık hizmetini sunan ülke kurumuna Kurumumuzca ödeme yapılmaktadır.

##### Acilen yurt dışında kemik iliğinden kök hücre nakli olması gereken hastanın masrafları Kurumca karşılanır mı?

Tedavinin yurt içinde yapılamadığına dair usulüne uygun yurtdışı tedavi için gerekli sağlık kurulu raporu düzenlenmiş olması ve sağlık kurulu raporunun Ankara Şehir Hastanesi, İstanbul Şişli Hamidiye Etfal Eğitim ve Araştırma Hastanesi ve İzmir Yenişehir Eğitim ve Araştırma Hastanesinden herhangi biri tarafınca teyit edilmesi ve sonrasında Sağlık Bakanlığınca onaylanmış olması halinde Kurumumuz (GSSGM) onayı ile yurt dışı tedavi giderleri karşılanmaktadır. Bu prosedür yerine getirilmez ise tedavi giderleri karşılanmamaktadır.

#### TIBBİ CİHAZ

##### İşitsel implant pilleri ve yedek parçalarından katılım payı alınıyor mu?

İşitsel implant pilleri ve yedek parçaları tıbbi sarf malzemeler listesinde yer aldığından katılım payı alınmamaktadır.

##### İşitme cihazı karşılanıyor mu? Nereden temin edebilirim?

Dijital Programlanabilir İşitme Cihazı bedelleri Sağlık Uygulama Tebliği hükümleri doğrultusunda karşılanmakta olup, bahse konu tıbbi malzemenin Kurumumuzla sözleşmeli satış merkezlerinden temin edilmesi gerekmektedir.

##### Ayakta dik durma cihazının ödenip ödenmediği konusunda bilgi verir misiniz?

AYAKTA DİK POZİSYONLAMA CİHAZI (STAND UP WHEELCHAİR) (MANUEL KALKIŞ MANUEL SÜRÜŞ) isimli tıbbi malzeme Sağlık Uygulama Tebliği hükümleri doğrultusunda karşılanmakta olup, bahse konu tıbbi malzemenin Kurumumuzla sözleşmeli satış merkezlerinden temin edilmesi gerekmektedir.

##### Ostomi ürünleri karşılanıyor mu?

Torba, Adaptör, Pasta ve Stoma Cap isimli tıbbi sarf malzeme bedelleri, tedavi protokolü gereğince ilgili uzman hekimlerce reçetede belirtilen adetler esas alınarak en fazla 2 aylık miktarda reçete edilmesi halinde Sağlık Uygulama Tebliği eki Ek-3/C-4 listesinde yer alan fiyatlar dikkate alınarak Kurumumuzca karşılanmaktadır.

##### Yetişkin hasta alt bezi veya çocuk alt bezinde ödemelerinde uygulama nasıldır?

Başvurular, Kurumumuz mevzuatında belirtilen ödeme kural/kriterlerine uygun olarak ikinci ya da üçüncü basamak resmi sağlık hizmet sunucularınca düzenlenen hasta alt bezi teminine ilişkin uzman hekim raporu (e-rapor) ile ikamet edilen ilde bulunan Sosyal Güvenlik İl Müdürlüklerine (il müdürlüklerimizde matbu dilekçe bulunmaktadır.) dilekçe ile yapabileceği gibi, internet üzerinden https://gss.sgk.gov.tr/SahisOdemeOnlineBasvuru/ adresine girilerek online olarak da yapılabilecektir. Başvuruları uygun bulanan hak sahiplerine, sağlık raporunda öngörülen günlük kullanım adeti doğrultusunda 18 (on sekiz) yaş üstü hastalar için A10049 SUT kodlu “Hasta Alt Bezi/Külotlu Hasta Alt Bezi”, 3-18 yaş hastalar için A10118 SUT kodlu “Çocuk Hasta Alt Bezi/Çocuk Külotlu Hasta Alt Bezi” tıbbi malzeme fiyatları dikkate alınarak hakedilen tutar her ayın 1 ile 10 arasında 1 aylık olacak şekilde reçete düzenlemesine gerek kalmadan rapor süresince otomatik olarak ödenmektedir.

Süresi dolan sağlık raporunun yenilenmesi gereken durumlarda yeniden başvuru yapılmasına gerek olmayıp, sağlık hizmet sunucusunda düzenlenen e-raporlar sisteme otomatik olarak yüklenmekte ve işlem yapılmaktadır.

Ödeme işlemleri il müdürlüklerimizce yapıldığından devam eden ödeme işlemleri ile ilgili il müdürlüklerimizden bilgi alınması gerekmektedir.

##### Gözlük cam ve çerçevesinde fark ücreti alınmakta mıdır?

Sağlık Uygulama Tebliğinin "1.9.1 - İlave ücret alınması" balıklı maddesinin 3 üncü fıkrasında yer alan "...Kurumla sözleşmeli optisyenlik müesseseleri de kişinin talep ettiği görmeye yardımcı malzemenin bedeli ile Kurumca ödenen görmeye yardımcı malzeme bedeli arasında oluşacak fark ücretini kişilerden talep edebileceklerdir. Bu fark ücreti ilave ücret olarak değerlendirilmez." hüküm doğrultusunda Kurumumuzla sözleşmeli optisyenlik müesseseleri, kişilerin talep ettiği gözlük cam ve çerçeve bedeli ile Kurumca ödenen gözlük cam ve çerçeve bedeli arasında oluşacak fark ücretini kişilerden talep edebilmektedir.

##### Gözlük cam ve çerçevesinde yenilenme süresi kaç yıldır?

Gözlük cam ve çerçevelerinin miat süresi 14 (on dört) yaş ve altı çocuklar için 1 (bir) yıl, 14 (on dört) yaş üzeri hastalar için 2 (iki) yıldır. Ancak, kırma kusurunun 0,5 diyoptrilik değişiklik göstermesi halinde gözlük camı süresinden önce yenilenebilir. 14 (on dört) yaş ve altı çocuklarda ise silendirik değerin 0,25 diyoptri veya silendirik aksın 10 derecenin üzerinde değişiklik göstermesi halinde gözlük camı süresinden önce yenilenebilir.

##### Teleskopik gözlük karşılanıyor mu?

Sağlık Uygulama Tebliğinin "3.3.3.B - Teleskopik gözlük" başlıklı maddesinde yer alan hükümler doğrultusunda düznelenecek sağlık kurulu raporuna istinaden teleskopik gözlük bedelleri karşılanmakta olup, bahse konu tıbbi malzemenin Kurumla sözleşmeli optisyenlik müesseselerinden temin edilmesi gerekmektedir.

##### Tıbbi cihazlarda katılım payı alınmakta mıdır?

Vücut dışı protez ve ortezlerden,görmeye yardımcı tıbbi malzemelerden ve hayati öneme sahip olmayan diğer protez ve ortezlerden Kurumdan gelir ve aylık alanlar ile bakmakla yükümlü oldukları kişiler için %10, diğer kişiler için %20 oranında katılım payı alınır. Ancak katılım payı tutarı vücut dışı protez veya ortezin alındığı tarihteki brüt asgarî ücretin %75’ini geçemez. %75’lik üst sınırın hesaplanmasında her bir protez ve ortez bağımsız olarak değerlendirilir.

##### Katılım payı nedir? Nasıl belirlenmektedir?

Katılım payı; sağlık hizmetlerinden yararlanabilmek için genel sağlık sigortalısı veya bakmakla yükümlü olduğu kişiler tarafından ödenecek tutarı ifade etmekte olup, 5510 sayılı Kanunun 68 inci maddesi gereği Kurumumuzca belirlenmektedir.

##### Hangi tıbbi cihazlardan katılım payı alınmamaktadır?

Kurumca iade alınan tıbbi malzemeler (CPAP, AUTO CPAP, BPAP S, BPAP ST, BPAP ST AVAPS, TAŞINABİLİR OKSİJEN KONSANTRATÖRÜ, OKSİJEN KONSANTRATÖRÜ,OKSİJEN TÜPÜ, EV TİPİ MEKANİK VENTİLATÖR, AKÜLÜ TEKERLEKLİ SANDALYE, ASV, KESİNTİSİZ GÜÇ KAYNAĞI)
Tıbbi sarf malzemeler,
Sağlık hizmet sunucularınca temini zorunlu olan yatarak tedavilerde kullanılan tıbbi malzemeler,

##### Protez-Ortezlerin miat/yenileme süresi kaç yıldır?

Eksternal protez-ortezlerin miat/yenileme süreleri Sağlık Uygulama Tebliği Ek-3/C-2 listesinde yer almaktadır.

##### Kurumca iade alınan cihazları nasıl temin edebilirim?

Kurumca iade alınan cihazların temini için, hasta/hasta yakınlarının sağlık kurulu raporu ve reçetenin düzenlenme tarihinden itibaren 10 iş günü içerisinde ile İl Müdürlüklerimize müracaatta bulunmaları gerekmektedir. Müracaatı takiben, söz konusu cihaz Kurum stoklarında bulunması halinde stoklardan, stoklarda yok ise Kurum stoklarında cihazın olmadığına dair onay alınmak suretiyle hasta tarafından dışarıdan kendi imkanları ile temin edilmektedir. Dışarıdan temin edilen cihaz bedelleri SUT eki listelerde yer alan fiyatlar üzerinden Kurumumuzca karşılanmaktadır.

Hastanın vefatı ya da iyileşmesi halinde bahse konu cihazın 30 iş günü içerisinde Kuruma iade edilmesi gerekmektedir.

##### Sürekli Glukoz İzleme Sensörü bedeli karşılanmakta mıdır?

2-18 yaş arası Tip I Diyabetli hastalarda ikinci veya üçüncü basamak resmi sağlık hizmeti sunucularında görevli en az bir çocuk endokrinoloji hastalıkları uzmanının yer aldığı bir yıllık sağlık kurulu raporuna istinaden, çocuk endokrinoloji hastalıkları uzmanı veya çocuk hastalıkları uzmanı veya aile hekimi tarafından üçer aylık kullanım miktarlarında reçete edilmesi halinde üç aylık miktarının bedeli Kurumca karşılanır.

##### Diyabet tedavisinde karşılanan tıbbi malzemeler nelerdir?

Diyabet tedavisinde Kurumca karşılanan tıbbi malzemeler;
"Kan Şeker Ölçüm Cihazı
Kan Şeker Ölçüm Çubuğu
Kalem İğne Ucu (100 ADET)
Mikroinfüzyon Pompası
Mikroinfüzyon Pompa Seti
İnsülin Rezervuar
Sürekli Glukoz İzleme Sensörü" şeklindedir.

##### Beyin Pilleri geri ödeme kapsamında mıdır?

Beyin pilleri Sağlık Uygulama Tebliği ekinde yer alan Ek-3/E-2 Beyin Cerrahisi Branşı Kranial Cerrahisi Alan Grubuna Ait Tıbbi Malzemeler listesinde yer almaktadır. Sağlık hizmeti sunucusunca temin edilerek işlemde kullanması halinde bedeli Kurumumuzca karşılanmaktadır.

##### İlaçlı stentler geri ödeme kapsamında mıdır?

Sadece stent restenozu vakalarında kullanılması halinde bedeli karşılanır.

##### Yatarak tedavilerde kullanılan tıbbi malzemelerin hastalara aldırılması durumunda bunların parası ödenmekte midir?

Sağlık Uygulama Tebliği (SUT) hükümlerine göre; Kurumla sözleşmeli sağlık kurumlarında yatarak tedavilerde kullanılan tıbbi malzemeler sağlık kurumu tarafından temin edilmek zorundadır. Bu malzemelerin reçete karşılığı hastaya aldırılması durumunda, fatura tutarı hastaya ödenerek ilgili sağlık kurumunun alacağından mahsup edilir. Ancak SUT’un ilgili maddeleri gereği Kurumca bedeli karşılanmayan tıbbi malzemelerin reçete edilerek dışardan temin ettirilmesi durumunda hastaya herhangi bir ödeme yapılmaz. Ayrıca bu tür malzemelerin Kurumca bedelinin karşılanmayacağına dair ilgili sağlık kurumlarınca hastanın yazılı olarak bilgilendirilmesi zorunludur. Kurumca bedeli karşılanmayan tıbbi malzemelerin kullanıldığı durumlarda ilgili sağlık hizmeti sunucusu tarafından hastaya yazılı bilgilendirme yapılmaması durumunda fatura tutarı hastaya ödenerek ilgili sağlık kurumunun alacağından mahsup edilir.

##### Kalp pilleri geri ödeme kapsamında mıdır?

Kalp pilleri Sağlık Uygulama Tebliği ekinde yer alan Kardiyoloji Branşına Ait Tıbbi Malzemeler Listesi olan EK-3/H listesinde yer almaktadır. Sağlık hizmeti sunucusunca temin edilerek işlemde kullanması halinde bedeli Kurumumuzca karşılanmaktadır.

##### Penil Protezler geri ödeme kapsamında mıdır?

Penil Protezler Sağlık Uygulama Tebliği ekinde yer alan Üroloji Branşına Ait Tıbbi Malzemleler Listesi olan EK-3/L listesinde yer almaktadır. Sağlık hizmeti sunucusunca temin edilerek işlemde kullanması halinde bedeli Kurumumuzca karşılanmaktadır.

##### Koklear İmplantlar Kurumumuzca karşılanmakta mıdır?

Koklear implantlar Sağlık Uygulama Tebliği ekinde yer alan Kulak Burun Boğaz Branşı Listeleri olan EK-3/J listesinde yer almaktadır. Sağlık Bakanlığı İşitsel İmplantlar Bilimsel Danışma Komisyonu tarafından koklear implant yerleştirilmesi uygun görülen kişilerde uygulanması halinde Sağlık Uygulama Tebliği hükümlerinde belirtilen kriterlere uyan, bilateral ileri-çok ileri derecede sensörinöral işitme kaybı olan ve işitme cihazından yarar görmediği sağlık kurulu raporu ile belgelendirilen hastalarda sağlık hizmeti sunucusunca temin edilerek işlemde kullanması halinde bedeli Kurumumuzca karşılanmaktadır.

##### Beyin Sapı İmplantları geri ödeme kapsamında mıdır?

Beyin Sapı İmplantları Sağlık Uygulama Tebliği ekinde yer alan Kulak Burun Boğaz Branşı Listeleri olan EK-3/J Listesinde yer almaktadır. Sağlık hizmeti sunucusunca temin edilerek işlemde kullanması halinde bedeli Kurumumuzca karşılanmaktadır.

#### E-REÇETE

##### E-reçete nedir?

Sağlık hizmet sunucularının sistemleri üzerinde, hekimler tarafından, Kurumun duyurduğu ve tanımladığı şekilde oluşturulup MEDULA sistemine elektronik ortamda kaydedilerek elektronik reçete numarası verilmiş olan reçeteler e-reçete (elektronik reçete) olarak tanımlanmaktadır.

##### Elektronik reçete olarak yazılmayacak istisnai durumlar nelerdir?

1. Majistral ilaç içeren reçeteler,
2. Yabancı ülkelerle yapılan “Sosyal Güvenlik Sözleşmeleri” kapsamında Kurum tarafından sağlık hizmeti verilen YUPASS kapsamı dışında olan kişilere düzenlenen reçeteler,
3. Sağlık Uygulama Talimatının 3.1.3. maddesinin 2. fıkrasının b maddesinde tanımlanan ve MEDULA hastane sisteminden provizyon alınamamasına rağmen sağlık hizmeti sunulması durumunda düzenlenen reçeteler,
4. Acil hal kapsamında düzenlenen reçeteler Acilde düzenlenen reçeteler,
5. Aile hekimlerinin “gezici sağlık hizmeti” kapsamında düzenledikleri reçeteler, ( bu reçetelerin mobil sağlık hizmeti kapsamında düzenlendiğini belirtir ifadenin bulunması ve hekim tarafından onaylanması gerekmektedir.)
6. Evde bakım hizmeti kapsamında düzenlenen reçeteler,
7. MEDULA sisteminin ve/veya sağlık hizmet sunucusuna ait sistemin çalışmaması nedeniyle e-reçetenin düzenlenememesi halinde manuel olarak düzenlenen, üzerinde e-reçete olarak düzenlenememesine ilişkin “Sistemlerin çalışmaması nedeniyle e-reçete düzenlenememiştir” ibaresi kaşe ya da el yazısı şeklinde bulunan ve bu ibarenin reçeteyi düzenleyen hekim tarafından onaylandığı reçeteler, (Bu duyurunun 3 üncü maddesinde belirtilen diğer durumlarda düzenlenen manuel reçetelerde bu ibare aranmayacaktır)

e-reçete uygulaması kapsamı dışındadır. Bu birimlerde ve durumlara üretilen tüm reçeteler, teknik alt yapılar hazır olana kadar eskiden olduğu gibi manuel olarak oluşturulacaktır. Yukarıda belirtilen resmi ve özel sağlık kuruluşları MEDULA hastane sistemini kullanmaya başlamaları veya teknik alt yapılarını oluşturmaları halinde e-reçete uygulamasına geçeceklerdir. Esas olan e-reçete oluşturulmasıdır bu nedenle sistemlerin ve ilgili mevzuatın uygun olması halinde belirtilen istisnai durumlarda da e-reçete yazılabilecektir.

##### E-reçetede hangi bilgiler yer almaktadır ?

E-reçetede yer alan bilgilerin içeriği Medula Eczane Reçete Web Servislerinin Kullanım Kılavuzunda belirtilmiştir. E-reçetede yer alan bilgiler detaylı olarak anlatılmaktadır. Bu nedenle e-reçetede yer alan tüm bilgiler bu kılavuzdan erişilebilir. Ancak uygulamada birlikteliği sağlamak, yanlış anlamaları ortadan kaldırmak amacıyla bu bilgilerden bazıları aşağıda detaylı olarak açıklanmıştır.

1. Reçete Alt Türü; - Ayaktan Reçetesi - Yatan Reçetesi - Günübirlik Reçetesi - Taburcu Reçetesi- Acil Reçetesi - Yeşil Alan Reçetesi - Evde Bakım Reçetesi

Hekimin reçete alt türü seçeneğini gerekli durumlarda seçmesi gerekmektedir. Genel olarak reçete alt türünün seçilmesine gerek yoktur. İstisnalar aşağıda belirtilmektedir;

Ayaktan, Yatan, Günübirlik Reçetesi seçenekleri; Hastanın takibinde bulunan tedavi türüne göre e-reçete ekranına sağlık hizmet sunucusunun yazılımı tarafından seçili olarak getirilecektir.

Acil Reçetesi seçeneği; Takibin provizyon tipinin acil olmasına veya takip alınan branşa göre sağlık hizmet sunucusunun yazılımı tarafından seçili olarak getirilecektir. Taburcu Reçetesi seçeneği; Hekim tarafından seçilmesi gerekmektedir. Taburcu reçetesi seçimine tedavi türü yatan ise izin verilecektir.

Yeşil Alan Reçetesi seçeneği; Hekim tarafından seçilmesi gerekmektedir. Evde Bakım Reçetesi seçeneği; Hekim tarafından seçilmesi gerekmektedir.

2. Reçete Türü; - Normal - Kırmızı - Turuncu - Mor - Yeşil Reçete türü seçeneği ekranda normal seçilmiş olarak gelecektir. Hekim kırmızı, turuncu, mor, yeşil reçete kapsamında bir ilaç yazacaksa reçete türü olarak ilgili reçeteyi seçmesi gerekmektedir.

Reçete türü normal seçildiği halde diğer reçete türlerinde bir ilaç yazılırsa uyarı verilerek buna izin verilmeyecektir. Ancak kırmızı, turuncu, mor ya da yeşil reçete türü seçilirse bu reçete içerisine bu kapsamdaki ilaçlar ile birlikte normal reçete türündeki ilaçlarda yazılabilecektir. Kırmızı, turuncu, mor ve yeşil reçeteler e-reçete olarak oluşturulmuş olsalar dahi Sağlık Bakanlığının ilgili mevzuat hükümleri doğrultusunda yine manuel olarak oluşturulmaya devam edilecek ancak Kuruma ibraz edilmeyecektir.

3. Reçete Tarihi; Reçete tarihi, Medula Takip No Tarihi olarak hekimin ekranına sağlık hizmet sunucusunun otomasyon sistemi tarafından otomatik olarak getirilecektir. Ancak istenirse reçete tarihi bu tarihten daha ileri bir tarih olarak seçilebilir. Bu tarihten geri bir tarih seçilemez.

4. İlaç adı; Medula Eczane Reçete Web Servislerinin Kullanım Kılavuzunda Kurum sisteminde kayıtlı olan ilaçların;

- Aktif ilaç listesi (Kurumca geri ödemesi yapılan ilaçların listesi) - Aktif ilaç pasif barkod listesi (Kurumca ilacın geri ödemesi var ancak bu ilaca ait geri ödemesi yapılmayan barkodların listesi)

- Pasif ilaç listesi (Kurumca geri ödemesi yapılmayan ilaçların listesi) listelerinin sağlık hizmet sunucuları tarafından alınabilmesi amacıyla web servis hazırlanmıştır. Bu servis Medula sisteminin çalışma yoğunluğunun en az olduğu gece 23:00- 07:00 saatleri arasında çalışacak olup sağlık hizmet sunucuları bu listeleri tarihe bağlı olarak alabilirler. Bu listelerin sağlık hizmet sunucuları tarafından güncel olarak alınması çok önemlidir. Aksi taktirde ödenen bir ilaç hekim tarafından ödenmeyen, ödenmeyen bir ilaçta hekim tarafından ödenen olarak değerlendirilebilecektir. Bu durumda hasta mağduriyeti oluşabilecektir. Hekim SGK’nın geri ödemesini yaptığı bir ilacı seçebileceği gibi SGKnın geri ödemesini yapmadığı bir ilacı da seçerek e-reçeteye yazabilecektir. Ancak e-reçetenin MEDULA sistemine kaydı esansında ilacın SGK’nın geri ödeme listesinde yer almadığı bilgisi MEDULA sistemi tarafından ilgili tesise bildirilecektir.

5. Kutu adedi; Kutu adedi bu bölümde belirtilecektir.

6. Kaç Kez/Seferde Kaç Doz; İlacın kaç sefer (doz 1 alanı) ve her bir seferde hangi miktarda (doz 2 alanı) verileceği belirtilecektir. Sağlık hizmet sunucularına ödenen/ödenmeyen ilaç listeleri verilirken aynı listeler içerisinde ambalaj miktarı ve tek doz miktarı bilgileri de verilmektedir. Kaç kez(doz1) alanına ilacın belirlenen periyodda kaç sefer verileceği yazılacaktır. Seferde kaç doz(doz2) alanına her bir seferde ne kadar miktar ilaç kullanılacağı.Bu bölümde ilaç miktarları ile ilgili ayrıca bir bilgi eklenmesi istenirse bu bilgi ilaç açıklama alanına eklenebilecektir. Örneğin e-reçetede simetrik doz yazılmasına karşın hasta eğer ilacı gün içerisinde veya günler arası farklı dozlarda kullanacaksa bu durum ilaç açıklama alanında belirtilecektir.

7. Kullanım periyodu/Birimi; Hekim bu bölümde Kaç kez/Seferde Kaç doz bölümüne yazdığı bilginin hangi sürede ne sıklıkla kullanılacağını belirleyecektir. Örneğin gün içerisinde sabah 1 adet akşam 1 adet ilaç kullanılacaksa bu bölümde 1 günde sabah 1 adet/akşam 1 adet ilaç kullanılacağının yazılması gerekmektedir. Örnek 1; İçinde 10 tablet olan A ilacının Kaç kez/Seferde Kaç doz 2*1 yazıldığını kabul edelim. Hekim Kullanım peryodu bölümünde 1, Birimi bölümünde de günde seçerse hasta, 1 günde 2*1 tablet kullanacaktır anlamındadır.Örnek 2; İçinde 3 adet tablet bulunan B ilacının Kaç kez/Seferde Kaç doz 1*1 yazıldığını kabul edelim. Hekim Kullanım peryodu bölümünde 1, Birimi bölümünde de haftada seçerse hasta, 1 haftada 1*1 tablet kullanacaktır anlamındadır.

Bu bölüm hekimlerin bugüne kadar kullanmadıkları bir alandır. Hata yapılma ihtimali en yüksek olan alanlardan birisidir. Bu nedenle doğru kullanılması çok önemlidir. Bu bölüme tedavi süresi yazılmayacaktır. Bu bölüme tedavi süresinin yazılması halinde reçete yanlış oluşturulmuş olacaktır. Bu ayrıntı çok önemlidir. Tedavi süresinin belirtileceği alan ilaç açıklama alanında yer alan tedavi süresi alanıdır.

8. Kullanım şekli; Bu alana ilacın kullanım şekli belirtilecektir. Eğer ilaç kullanım şeklinin belirtilmesine gerek yoksa bu alana herhangi bir kullanım şeklinin belirtilmesine gerek yoktur.

9. İlaç açıklama alanı; SUT’un “6. İlaç Temini Ödeme Esasları” başlıklı bölümü ve bu bölüm ile ilgili SUT eklerinde, bazı ilaçların kullanımı için düzenlenecek reçetelerin ekinde ibrazı istenilen belgelerde aranan bilgiler, e-reçete uygulamasında e-reçete içinde belirtilecek olup ayrıca belge istenmeyecektir. Örneğin endikasyon dışı ilaç kullanım yazısının tarih ve sayı ile geçerlik süresi, güvenlik izlem formunun ilgili mevzuat hükümlerine göre uygun olarak hasta adına düzenlendiği ibaresi ve sürekli görevle yurtdışına gönderilenlerin yurt dışı görevine dair resmi belgenin tarih ve sayısının e-reçetede belirtilmesi zorunludur. İlaç açıklama alanında hangi bilgilerin nereye yazılacağı aşağıda detaylı olarak belirtilmiştir.

  1. Teşhis/Tanı; ICD-10 tanı kodu e-reçetede ayrıca belirtilmektedir. Bu alana ise SGK’nın geri ödeme kapsamında yer alan ilaç ile ilgili özellikle olması istenen teşhis/tanı yazılacaktır. Hekim bu alana isterse ayrıca teşhis/tanıda yazabilir.
  2. Hasta Güvenlik ve İzlem Formu; Güvenlik ve İzlem formu Sağlık Bakanlığının ilgili mevzuatında belirtildiği şekilde oluşturulmaya devam edilecektir. Ancak e-reçete uygulamasında bu formun ilgili mevzuat hükümlerine göre uygun olarak hasta adına düzenlendiği ibaresi belirtilecektir.
  3. Endikasyon Dışı Kullanım İzni; Endikasyon dışı kullanım izni işlemleri Sağlık Bakanlığının ilgili mevzuatında belirtildiği şekilde yapılmaya devam edilecektir. Ancak e- reçete uygulamasında bu iznin yazısının tarih ve sayı ile geçerlik süresi belirtilecektir.
  4. Tetkik Sonucu; Bu alana SGK tarafından geri ödemesi yapılan ilaç ile ilgili tetkiklerin adı, yapıldığı tarih ve sonuçları yazılacaktır.
  5. Tedavi Süresi; Bu alana ilgili mevzuat gereği istenilen tedavi süreleri yazılacaktır.
  6. Diğer; Bu alana hekim tarafından istenirse yazılan ilaca ait açıklama yazılacaktır. Ayrıca sürekli görevle yurtdışına gönderilenlerin yurt dışı görevine dair resmi belgenin tarih ve sayısı da bu alana yazılabilecektir.

10. Doktor sertifika kodu; Bu alan boş gönderilebileceği gibi gereken durumlarda aile hekimliği sertifikası veya hemodiyaliz sertifikası bilgisi gönderilecektir.

11. Reçetede tanılar; Tanı olarak ICD-10 tanı kodları seçilecektir.

12. Reçete açıklama alanı; Bu alan ilaç açıklama alanı ile tamamen aynıdır. Gereken durumlarda açıklama bilgileri reçete açıklama alanına da eklenebilmektedir.

##### E-reçete yazılırken ilaç seçiminde yalnızca SGK’nın geri ödeme kapsamındaki ilaçlar mı yazılabilir?

Hayır yalnızca SGK geri ödeme kapsamında bir ilaç yazılmak zorunda değildir. Aynı zamanda SGK geri ödeme kapsamında olmayan ilaçlarda e-reçeteye yazılabilir. Ancak SGK geri ödeme kapsamında olmayan bir ilaç yazılması durumunda MEDULA tarafından hekime bu ilacın/ilaçların SGK geri ödeme kapsamında olmadığı bilgisi dönülecektir. Hekim bu ilacı/ilaçları isterse değiştirebilir. Ancak eczanede SGK geri ödeme kapsamında olmayan ilacın kaydına izin verilmeyecektir.

##### E-reçete sağlık hizmet sunucusu tarafından nasıl oluşturulur?

Sağlık hizmet sunucularının e-reçete oluşturulabilmeleri için; Kurum tarafından yayımlanan Medula Eczane Reçete Web Servislerinin Kullanım Kılavuzunda uygun olarak AHBS (Aile Hekimliği Bilgi Yönetim Sistemi) ve HBYS (Hastane Bilgi Yönetim Sistemi) sistemlerinin MEDULA sistemine e-reçete entegrasyonunun yapılmış olması zorunludur. E-reçete oluşturulma işleminde hekim ve hastane otomasyon sisteminin oluşturacağı bilgiler mevcuttur. Hekim oluşturduğu bilgiler ve sağlık hizmet sunucusunun otomasyonunun oluşturduğu bilgiler bir araya gelerek e-reçeteyi oluşturmaktadır.

##### E-reçete sağlık hizmet sunucusu tarafından MEDULA sistemine nasıl kaydedilecektir?

Sağlık hizmet sunucusu tarafından oluşturulan e-reçeteler Medula Eczane Reçete Web Servislerinin Kullanım Kılavuzunda belirtilen SGK’ya kaydet metodu ile MEDULA sistemine kaydedilebilecektir. E-reçete kaydı başarılı ise bu durum MEDULA tarafından ilgili sağlık hizmet sunucusuna sonuç başarılı olarak bildirilecektir. Her bir e-reçete için elektronik reçete numarası oluşturulmuş olacaktır.

##### Elektronik reçete no nedir?

E-reçetelerin oluşturulduğu sağlık hizmet sunucusu tarafından MEDULA sistemine kaydedilmesi sonrası MEDULA sistemi tarafından her bir e-reçete için üretilen numaraya Elektronik Reçete No denir.

##### Medula Eczane Reçete Web Servislerinin Kullanım Kılavuzunda yer alan EHU ONAYI nedir?

Kurum tarafından ilgili mevzuatta belirtilen durumlarda enfeksiyon hastalıkları uzmanı tarafından e-reçetenin EHU ONAYININ yapılması gereken durumunda e-reçete üzerinde yapılabilmektedir. E-reçete öncelikle bir başka hekim tarafından oluşturulur. Daha sonra kılavuzda belirtilen metod ile EHU ONAYI işlemi yapılabilir. Bu onayın yapılmasında mevzuat hükümlerine dikkat edilmesi gerekmektedir.

##### Medula Eczane Reçete Web Servislerinin Kullanım Kılavuzunda YATAN HASTA REÇETESİ ONAYI nedir?

Sağlık hizmet sunucularının yatan hastalarına ilaçlarını temin etmeleri ve hastaya aldırmamaları esastır. Ancak Kurum tarafından ilgili mevzuatta düzenlendiği şekilde yatan hastalara kullanılan ilacın serbest eczaneden temin edilmesi amacıyla hastaya reçete düzenlenmesi durumunda e-reçetenin başhekimlik tarafından onaylanması gerekmektedir. Bu onaylama işlemi yapılabilmesi amacıyla YATAN HASTA REÇETESİ ONAYI işlemi yapılması gerekmektedir. Bu onayın yapılmasında mevzuat hükümlerine dikkat edilmesi gerekmektedir. Yatan hasta e-reçetesinin elektronik ortamda başhekimlik onayının yapılmamış olması durumunda bu e-reçetenin eczaneden görüntülenmesine izin verilmekte ancak eczaneden kaydedilmesine izin verilmemektedir. Bu durumda eczane ekranı üzerinden başhekimlik onayının yapılmamış olduğu görülecektir.

##### E-reçete sağlık hizmet sunucu tarafından MEDULA sisteminden tekrar nasıl görüntülenecektir?

Sağlık hizmet sunucusu yalnızca kendi tesisinde oluşturulmuş olan e-reçeteyi Medula Eczane Reçete Web Servislerinin Kullanım Kılavuzunda belirtilen SGK’dan oku metodunu kullanarak MEDULA sisteminden görüntüleyebilir. Bu amaçla iki yöntem oluşturulmuştur;

1-Elektronik reçete no ile reçeteyi oku; E-reçetenin oluşturulduğu sağlık hizmet sunucusu tarafından Elektronik Reçete No girilerek,

ya da

2- TC Kimlik Numarasından tüm reçeteleri oku; E-reçetenin oluşturulduğu sağlık hizmet sunucusu tarafından TC Kimlik No bildirilerek o kimlik numarasına ait tüm e-reçeteler görüntülenebilmektedir.

##### E-reçete MEDULA sisteminden silinebilir mi?

Sağlık hizmet sunucusu tarafından MEDULA sistemine kaydedilmiş bir e-reçete eczane tarafından karşılanmamış ise oluşturulduğu sağlık hizmet sunucusu tarafından MEDULA sisteminden silinmesi mümkündür. Ancak eczanede karşılanmış bir e-reçetenin silinmesine izin verilmeyecektir.

##### E-reçete sağlık hizmet sunucu tarafından MEDULA sisteminden nasıl silinecektir?

Sağlık hizmet sunucusunca oluşturulan e-reçeteler, Medula Eczane Reçete Web Servislerinin Kullanım Kılavuzunda belirtilen SGK’dan sil metodu ile MEDULA sisteminden silinebilmektedir. Ancak eczaneden karşılanmış olan e-reçeteler hekim tarafından MEDULA sisteminden silinemez.

##### Hekim tarafından e-reçete numarası alınarak oluşturulmuş ancak eczane tarafından karşılanmamış bir e-reçete üzerinde hekim tarafından tekrar işlem yapılabilir mi?

Eczane tarafından karşılanmamış olan e-reçete hekim tarafından tekrar görüntülenebilmektedir. Eczane tarafından karşılanmamış olma şartıyla hekim tarafından görüntülenen e-reçete üzerinde değişiklik yapılması için e-reçetenin MEDULA sisteminden silinerek yeniden düzenlenmesi gerekmektedir. Bu durumda e-reçete numarasının değişeceği unutulmamalıdır.

##### Eczane tarafından görüntülenen ancak henüz MEDULA eczane sistemine kaydetmedikleri e-reçeteler üzerinde eczacı tarafından hangi değişiklikler yapılabilecektir?

E-reçete görüntüleme işlemi sonrası reçete giriş ekranı üzerinde henüz MEDULA eczane sistemine eczacı tarafından kaydedilmemiş e-reçete üzerinde eczane tarafından;

- İlaç dozunun azaltılmasına, (Kurumca belirlenecek tarihe kadar)

- Kullanım periyodu ve biriminin değiştirilmesine, (Kurumca belirlenecek tarihe kadar)

- İlacın e-reçeteden çıkartılmasına,

- İlacın adedinin azaltılmasına,

Medula eczane sistemi izin vermektedir.

##### Eczane tarafından karşılanan e-reçetelerin MEDULA eczane sistemine kaydında hangi alanların eczane tarafından işlem görmeye devam edecektir?

Eczaneler tarafından reçete giriş ekranında bulunan teşhisler, karekodlu, özel durum, eşdeğer ilaç, rapor seç ve tedavi şeması işlemlerini yapmaya devam etmesi gerekmektedir. Diğer alanlar e-reçete olarak MEDULA eczane reçete giriş ekranında görünecektir. ilgili mevzuatta oluşabilecek değişikliklere de bu doküman haricinde ayrıca dikkat edilmesi gerekmektedir.

##### Eczane tarafından karşılanarak MEDULA eczane sistemine kaydedilmiş bir e-reçete üzerinde hekim tarafından değişiklik yapılabilir mi?

Eczane tarafından karşılanarak MEDULA eczane sistemine kaydedilmiş e-reçete üzerine hekim tarafından;

- ilaç açıklama alanı eklenmesi,

- reçete açıklama alanı eklenmesi,

- EHU ONAYI yapılması,

- ICD 10 tanı kodu ekleme işlemi yapılabilmektedir.

##### Eczane tarafından karşılanarak MEDULA eczane sistemine kaydedilmiş ve Kuruma fatura edilmiş bir e-reçete üzerinde hekim tarafından bir değişiklik yapılabilir mi?

Eczane tarafından karşılanarak MEDULA eczane sistemine kaydedilmiş ve Kuruma fatura edilmiş e-reçete üzerine hekim tarafından;

- ilaç açıklama alanı eklenmesi,

- reçete açıklama alanı eklenmesi,

- EHU ONAYI yapılması,

- ICD 10 tanı kodu ekleme işlemi yapılabilmektedir.

Bu işlemlerin tamamı AHBS/HBYS sistemleri üzerinde yapılabilmektedir. Ancak eczane tarafından Kuruma faturalanmış bir e-reçeteye bu işlemlerin yapılabilmesi için Kurum ilgili personeli tarafından e-reçetenin elektronik ortamda eczaneye iade işleminin yapılmış olması gerekmektedir.

##### Elektronik reçete eczane tarafından nasıl görüntülenecektir?

Kurum tarafından eczanelere sağlanan MEDULA eczana sistemi üzerinde yer alan e-reçete sorgu bölümünden T.C. Kimlik No ve Elektronik Reçete No / T.C. Kimlik No ve Takip No ile e-reçeteler görüntülenecektir. Bu nedenle reçete yazılan hastaya elektronik reçete numarası ya da medula takip numarasının verilmesi gerekmektedir. E-reçetenin sağlık hizmet sunucusu tarafından oluşturulduğunun emin olunması amacıyla öncelikle elektronik reçete numarasının hastaya verilmesi gerekmektedir. Ancak Takip No da verilebilir.

##### Kurum tarafından geri ödeme amacıyla inceleme işlemi yapılan e-reçetenin eczaneye iadesi yapılmasının gerektiği durumda iade işlemi nasıl yapılabilir?

Geri ödeme amacıyla Kurumun ilgili birimine teslim edilmiş e-reçetenin ilgili mevzuat hükümlerine istinaden eczaneye iade edilmesi gerektiği durumlarda e-reçetenin iade işlemleri MEDULA eczane sistemi üzerinden Kurumun ilgili birimleri tarafından yapılacaktır.

##### E-reçete oluşturulurken ıslak imza yerine hekim tarafından ne kullanılacaktır?

SGK tarafından elektronik imza uygulamasına geçilmiş olup, elektronik imzanın yenileme, kayıp, çalıntı, arıza gibi durumlarda [https://medeczane.sgk.gov.tr/doktor](https://medeczane.sgk.gov.tr/doktor) adresinden hekimlere verilen SGK KURUMSAL HEKİM ŞİFRESİ ile e-reçetenin sistem üzerinden SGK’ya kaydedilmesi sağlanacaktır.

##### SGK KURUMSAL HEKİM ŞİFRESİ nedir?

Sosyal Güvenlik Kurumu tarafından yalnızca hekimlere verilen şifredir. Bu şifre hekime aittir. Bir başkası ile paylaşılamaz. Şifre yalnızca ait olduğu hekim tarafından kullanılabilir. Hekim dilediği zaman şifresini değiştirebilmektedir. Şifrenin hekim tarafından periyodik olarak güncellenmesi doğru olacaktır.

##### SGK KURUMSAL HEKİM ŞİFRESİ hekimler tarafından nasıl alınacaktır?

Hekimler şifrelerini [https://medeczane.sgk.gov.tr/doktor](https://medeczane.sgk.gov.tr/doktor) web adresine girerek temin edeceklerdir. Yapılacak işlemler ile ilgili kılavuz aynı web adresinde mevcuttur.

##### SGK KURUMSAL HEKİM ŞİFRESİ ile hangi işlemler yapılacaktır?

E-reçete oluşturup Sosyal Güvenlik Kurumuna kaydedilebilmesi SGK KURUMSAL HEKİM ŞİFRESİ ile mümkündür. Bu şifre olmaksızın e-reçete oluşturması mümkün değildir.

Ayrıca [https://medeczane.sgk.gov.tr/doktor](https://medeczane.sgk.gov.tr/doktor) adresinden bu şifre aracılığıyla giriş yapılması halinde genel sağlık sigortalısı ve bakmakla yükümlü olunanların kullandığı;

- Son 6 ayda kullanılan ilaçlar,

- Son 1 yıla ait raporlu ilaçlar,

-e-raporlar MEDULA sisteminden görüntülenebilecektir.

##### MEDULA sisteminin ve/veya sağlık hizmet sunucusuna ait sistemlerin çalışmaması nedeniyle e-reçetenin düzenlenememesi halinde manuel reçete yazılabilecek midir?

MEDULA sisteminin ve/veya sağlık hizmet sunucusuna ait sistemin çalışmaması nedeniyle e-reçetenin düzenlenememesi halinde, üzerinde e-reçete olarak düzenlenememesine ilişkin “Sistemlerin çalışmaması nedeniyle e-reçete düzenlenememiştir” ibaresi kaşe ya da el yazısı şeklinde bulunan ve bu ibarenin reçeteyi düzenleyen hekim tarafından onaylandığı reçeteler, manuel olarak düzenlenebilecektir. Bu şekilde oluşturulmuş reçeteler eczane tarafından MEDULA eczane sistemine kaydedilerek karşılanabilecektir.

##### Eczaneler manuel reçete kabulüne devam edecek midir?

Manuel reçete üzerinde e-reçete numarası var ise bu reçete eczane tarafından elektronik olarak karşılanacaktır. Kurum tarafından duyurulan istisnai durumlarda oluşturulan manuel reçetelerin karşılanmasına devam edilecektir.

##### Yeşil kartlı olarak anılan Genel Sağlık Sigortası Kanununun 60 ıncı maddesinin birinci fıkrasının (c) bendinin (1), (3) ve (9) numaralı alt bentleri kapsamında sayılan kişilerin üniversite ve özel sağlık hizmet sunucularına ilgili mevzuatta belirtildiği şekilde başvurulması halinde e-reçete eki belgesi olarak sevk belgesi Sosyal Güvenlik Kurumuna geri ödeme amacıyla ibraz edilecek mi?

Sağlık Uygulama Tebliğinin belirtilen, e-reçete üzerinde bulunması durumunda manuel evrak istenmeyen durumlar haricinde kalan diğer tüm durumlarda ilgili mevzuatta belirtilen bilgi ve belgeler e-reçete eki olarak ayrıca Kuruma geri ödeme amacıyla ibraz edilecektir.

#### YURT İÇİ İLAÇ

##### Bazı ilaçlar için neden fiyat farkı ödenmektedir?

Sağlık Uygulama Tebliği kapsamında eşdeğer grup uygulaması; aynı etken maddeyi aynı dozda içeren benzer dozaj formundaki ilaçlar aynı eşdeğer grupta değerlendirilir, bu ilaçlar eczanede ikame edilebilir. Eşdeğer grup uygulaması dışında yapılan diğer İç referans fiyatlandırma uygulaması kapsamında yer alan ilaçlara ait ödemelerde, grubun en ucuz ilaç bedelinin %6 fazlasına kadarı dikkate alınacaktır. Azami birim bedelden yola çıkılarak hesaplanan kutu fiyatını aşan kısım Kurum tarafından ödenmemektedir. Reçetede yazılı ilaç yerine en ucuz birim fiyatı belirleyen ilaç veya bant aralığında olan bir ilacın tercih edilmesi halinde herhangi bir ilaç fiyat farkı oluşmamaktadır.

##### Bazı ilaçların temininde hasta katım payı neden alınmaktadır?

5510 sayılı Sosyal Sigortalar ve Genel Sağlık Sigortası Kanununda katılım payı, sağlık hizmetlerinden yararlanabilmek için genel sağlık sigortalısı veya bakmakla yükümlü olduğu kişiler tarafından ödenecek tutar olarak tanımlanmış olup adı geçen Kanunun 68 inci maddesinde de katılım payı alınacak sağlık hizmetleri açıklanmıştır. Katılım payı alınması uygulamasına Sosyal Güvenlik Kurumu Sağlık Uygulama Tebliğinde de yer verilmiştir.

##### İlaç katılım payı ne kadardır?

Ayakta tedavide Kurumca bedeli karşılanan ilaçlar için Kurumdan gelir ve aylık alanlar ile bakmakla yükümlü oldukları kişilerden %10, diğer kişilerden %20 oranında katılım payı alınmaktadır. Ayrıca her bir reçete için; 3 kutuya kadar (üç kutu dâhil) temin edilen ilaçlar için 3,76 TL, 3 kutuya ilave temin her bir kutu ilaç için 1,25 TL olmak üzere katılım payı alınmaktadır.

##### Hangi ilaçlardan katılım payı alınmamaktadır?

Kurumumuz, tanı amaçlı ve yatarak tedavilerde kullanılan ilaçlar için katılım payı alınmaması yönünde düzenlemenin yanı sıra Sosyal Güvenlik Kurumu Sağlık Uygulama Tebliğinin EK-4/D Hasta Katılım Payından Muaf İlaçlar Listesinde yer alan hastalıkların tedavisinde kullanılan ilaçlardan katılım payı alınmaması konusunda düzenleme yapmıştır. Bu listede yer alan; kanser, organ ve doku nakli, böbrek yetmezliği, doğuştan metabolik hastalıklar, diyabet, hipertansiyon gibi uzun süreli ilaç tedavisi gerektiren hastalıklarda kullanılan ilaçlar için söz konusu katılım paylarının uygulanmamasının yanı sıra kutu/kalem hesabında dikkate alınmaması konusunda da düzenleme mevcuttur.

##### Yurt dışından getirtilmekte iken ülkemizde ruhsatlanarak yurtiçi piyasaya verilen bir ilaca hastalar nasıl ulaşacaktır?

Yurt dışından temin edilirken ülkemizde ruhsatlanan ve satış izni alarak Kurumumuz geri ödeme listesine başvuru yapılan ilaçlardan yurt içi piyasaya verilen ilaçlar, SUT ve eki listelerde yer alan özel hükümler saklı kalmak kaydıyla, uzman hekim raporuna ve Sağlık Bakanlığınca verilecek kullanım onayına dayanılarak söz konusu kullanım onayında belirtilmiş süre boyunca uzman hekimlerce en fazla birer aylık miktarlarda reçete edilmesi koşuluyla şahıslar tarafından eczanelerden fatura karşılığı temin edilir. Şahıslar, temine ilişkin belgeler ile ödeme birimimiz olan Ankara Sosyal Güvenlik İl Müdürlüğü bünyesindeki İbn-i Sina Sağlık Sosyal Güvenlik Merkezine başvurarak ilaç ücretini Kurumdan tahsil ederler.

##### Yabancı uyruklu sigortalıların kronik hastalıklarına ait ilaçları SGK tarafından karşılanıyor mu?

Kurumumuzca finansmanı sağlanmayacak sağlık hizmetleri 5510 sayılı Sosyal Sigortalar ve Genel Sağlık Sigortası Kanununun 64 üncü maddesi altında belirtilmiş olup (c) bendinde Yabancı ülke vatandaşlarının; Genel Sağlık Sigortalısı veya Genel Sağlık Sigortalısının bakmakla yükümlü olduğu kişi sayıldığı tarihten önce mevcut olan kronik hastalıkları hükmü yer almakta ve bu kapsamda bulunan kişilerin hastalıklarının tedavisine yönelik ilaç bedelleri Kurumumuz tarafından karşılanmamaktadır.

##### Kronik Hepatit C tedavisi görmesi gereken hastaların ilaçları neden devlet hastanelerinden temin edilmektedir?

Hepatit C tedavisinde kullanılan ilaçlar, Kurumumuz tarafından alternatif dağıtım modeli uygulanmak suretiyle geri ödeme kapsamına alınmış olup söz konusu ilaçlar Sağlık Bakanlığına bağlı hastaneler aracılığıyla hastalara ulaştırılmaktadır.

##### Reçetelerin geçerli olduğu süre kaç gündür?

İlaçların reçetenin tanzim tarihinden itibaren 4 işgünü içinde Kurumumuzla sözleşmeli eczanelerden temin edilmesi halinde bedelleri Kurumca karşılanmaktadır.

##### İlaçlar bitim tarihine göre ne zaman alınabilir?

Sağlık raporuna dayanılarak alınan ilaçlar (kür ve tedavi planı olan ilaçlar hariç), ilaç bitim tarihinden 15 gün öncesinde alınabilir. Sağlık raporu olmadan alınan ilaçlar ise bitim gününde alınabilir.

##### Grip aşısı bedeli SGK tarafından karşılanıyor mu?

Grip aşısı bedeli; 65 yaş ve üzerindeki kişiler ile yaşlı bakımevi ve huzurevinde kalan kişilerin bu durumlarını belgelendirmeleri halinde sağlık raporu aranmaksızın; gebeliğin 2. veya 3. trimesterinde olan gebeler, astım dâhil kronik pulmoner ve kardiyovasküler sistem hastalığı olanlar, diyabet dâhil herhangi bir kronik metabolik hastalığı, kronik renal disfonksiyonu, hemoglobinopatisi veya immün yetmezliği olan veya immünsupresif tedavi alanlar ile 6 ay - 18 yaş arasında olan ve uzun süreli asetil salisilik asit tedavisi alan çocuk ve adolesanların hastalıklarını/gebelik durumunu belirten sağlık raporuna dayanılarak tüm hekimlerce her Eylül ilâ Mart dönemleri içerisinde reçete edildiğinde bir defaya mahsus olmak üzere karşılanır.

##### Zatüre (Pnömokok) aşısı bedeli SGK tarafından karşılanıyor mu?

Pnömokok aşısı bedeli (polisakkarit); iki yaş üstü çocuklarda ve erişkinlerde, aspleni, dalak disfonksiyonu, splenektomi (medikal, cerrahi ve otosplenektomi) yapılan veya planlanan olgular, orak hücre hastalığı, çölyak sendromu, immünsupresif tedavi, radyasyon tedavisi, organ transplantasyonu ve HIV tüm evreleri dahil tedaviye veya hastalıklara bağlı immün yetmezlik ve immün baskılanma durumları, kronik renal hastalık ve nefrotik sendrom, kronik kalp hastalıkları, astım dahil kronik akciğer hastalıkları, siroz dahil kronik karaciğer hastalıkları, diyabet dahil herhangi bir kronik metabolik hastalığı, hemoglobinopati, doğuştan ve edinilmiş kraniyal defektler ve dermal sinüsler dahil beyin omurilik sıvısı sızıntısına sebep olan durumlarda, hastalıklarını belirten sağlık raporuna dayanılarak tüm hekimlerce reçete edilmesi halinde 5 yılda bir karşılanır.65 yaş ve üzerindeki kişilere ise rapor aranmaksızın beş yılda bir defa olmak üzere bedelleri ödenir.

##### Hepatit A aşısı bedeli SGK tarafından karşılanıyor mu?

Hepatit A aşısı bedeli; Kronik karaciğer hastalığı olan veya pıhtılaşma faktörü konsantresi alan ve Hepatit A seronegatif olan; 1 yaş üzeri çocuklar ve erişkinlerde, hastalıklarını belirten sağlık raporuna dayanarak tüm hekimlerce reçete edilmesi halinde en fazla yılda iki kez karşılanır.

##### Hepatit B aşısı bedeli SGK tarafından karşılanıyor mu?

Hepatit B aşısı; “Genişletilmiş Bağışıklama Programı” kapsamında Sağlık Bakanlığı tarafından yürütülen çalışmalar doğrultusunda Sağlık Bakanlığı sağlık hizmeti sunucularınca bedelsiz uygulanmaktadır.

##### Takviye edici gıdaların (bazı vitamin ve mineraller dahil) SGK tarafından geri ödeme kapsamına alınmamasının nedeni nedir?

Takviye edici gıda; normal beslenmeyi takviye etmek amacıyla, vitamin, mineral, protein vb. gibi besin öğeleri veya besleyici veya fizyolojik etkileri bulunan bitki, bitkisel ve hayvansal kaynaklı maddeler, biyoaktif maddeler ve benzeri maddelerin konsantre veya ekstraktlarının günlük alım dozu belirlenmiş ürünlerdir. İlaç ruhsatlı olmayıp Sağlık Bakanlığınca onaylı geleneksel bitkisel ürün/besin destek grubundaki takviye edici ürünler ile Tarım ve Orman Bakanlığı onaylı ürünler Sosyal Güvenlik Kurumu Sağlık Uygulama Tebliği eki geri ödeme listelerinde yer almamakta ancak; Aralık 2024'ten itibaren Mitokondriyal sitopati hastalığında tedaviye yardımcı olarak bazı ürünler için sağlık kurulu raporuna istinaden şahıs ödemesi kapsamında Kurumca aylık nakden 800,00 TL ödenmektedir.

##### Sigarayı bıraktırma ilaçlarının bedeli SGK tarafından karşılıyor mu?

Sigarayı bırakma amacıyla kullanılan ilaçlar, Sağlık Uygulama Tebliği eki (EK-4/A) Bedeli Ödenecek İlaçlar Listesinde bulunmamakta ve bedelleri Kurumumuz tarafından karşılanmamaktadır. Sigara Bıraktırma Kampanyası Sağlık Bakanlığı tarafından yürütülen bir kampanya olup T.C. Sağlık Bakanlığı tarafından yürütülen "Sigarayı Bırak Hayatını Değiştir" kampanyası, sigara bağımlılığıyla mücadele amacıyla çeşitli hizmetler ve destekler sunmaktadır. Bu kapsamda, sigarayı bırakmak isteyen bireyler için ücretsiz ilaç temini ve danışmanlık hizmetleri sağlanmaktadır.

##### İlaç temini için vatandaşlar tarafından eczaneye ödenmesi gereken tutarlar nelerdir, hangi kalemlerden oluşur, bu ödemelere ilişkin bilgileri nasıl görebiliriz?

Genel sağlık sigortalıları ve bakmakla yükümlü olduğu kişilerin tedavileri sonucu düzenlenen reçetelerin Kurumumuzla sözleşmeli eczanelerden karşılanması sırasında eczaneye ödenilen toplam bedeli; reçete bedeli, eşdeğer ilaç fiyat farkı (varsa), muayene ve ilaç katılım payı tutarları oluşturmaktadır. Ödemelere ilişkin bilgiler ilaçların temin edildiği eczaneden MEDULA provizyon çıktısının bir örneğinde yer almakta olup ayrıca www.sgk.gov.tr adresinde kişinin sistemde tanımlı cep telefonu numarasına SMS ile iletilmektedir. Ayrıca şahıslara ait ilaçlara, katılım paylarına ve muayene ücretine ilişkin bilgilere www.turkiye.gov.tr (e-Devlet kapısı) üzerinden kişiye özel şifre ile güvenli bir şekilde ulaşmak da mümkündür.

##### İlaçların bulunurluğunun sağlanması takibi hangi kamu kuruluşunun görev alanındadır?

Yurt içi ilaçlarının piyasada bulunurluğunun sağlanması kontrolü ve denetimi, Sağlık Bakanlığına bağlı Türkiye İlaç ve Tıbbi Cihaz Kurumu Başkanlığının görevleri arasında yer almaktadır.

##### Menenjit ve Rota virüs aşılarının bedeli SGK tarafından karşılanıyor mu?

Menenjit ve Rota virüs aşıları Kurumumuzca Sosyal Güvenlik Kurumu Sağlık Uygulama Tebliği eki Bedeli Ödenecek İlaçlar Listesi (EK-4/A)nde yer almadığından bedeli Kurumumuzca karşılanamamaktadır.

##### Doğuştan metabolik hastalıklar, Gıda alerjileri ile Çölyak Hastalığında yapılan ödemelere ilişkin son düzenlemeler nelerdir?

Protein metabolizması bozukluklarında (aminoasit metabolizması bozuklukları, üre siklus bozuklukları, organik asidemiler) ilgili uzman hekim raporuna dayanılarak hastaların kısıtlı diyetleri sebebi ile hayati önemi haiz özel formüllü un ve özel formül içeren mamul ürünler (makarna, şehriye, bisküvi, çikolata, gofret vb.) için bir aylık;

1. 0-12 ay için 203,42 (iki yüz üç virgül kırk iki) TL,
2. 1-5 yaş için 393,73 (üç yüz doksan üç virgül yetmiş üç) TL,
3. 5-15 yaş için 508,56 (beş yüz sekiz virgül elli altı) TL,
4. 5 yaş üstü için 525 (beş yüz yirmi beş) TL,

tutar ödenir.

Çölyak hastalığında; gastroenteroloji uzman hekimi tarafından, bu uzman hekimlerin bulunmadığı hastanelerde çocuk sağlığı ve hastalıkları veya iç hastalıkları uzman hekimlerince 3 yıl süreli rapor düzenlenir.İkinci ve daha sonraki raporlar bu uzman hekimler veya aile hekimliği uzman hekimleri tarafından düzenlenebilir. Bu hastaların kısıtlı diyetleri sebebi ile hayati önemi haiz özel formüllü un ve özel formüllü un içeren mamul ürünler (makarna, şehriye, bisküvi, çikolata, gofret vb.); gastroenteroloji uzman hekimi tarafından düzenlenen uzman hekim raporuna dayanılarak bir aylık;

1. 0-5 yaş için 344,48 (üç yüz kırk dört virgül kırk sekiz) TL,
2. 5-15 yaş için 525 (beş yüz yirmi beş) TL,
3. 15 yaş üstü için 475,74 (dört yüz yetmiş beş virgül yetmiş dört) TL,

tutar ödenir.

##### Bazı ilaçlar sağlık raporu olmasına rağmen neden 3 aylık dozda temin edilememektedir?

Sağlık Uygulama Tebliğinin 4.1.4 - Reçetelere yazılabilecek ilaç miktarı maddesinin 5 inci fıkrasında yer alan; hastanın tedavisinde; İlk defa reçete edilecek ilaçlar raporlu olsa dahi kullanım dozuna göre, bir ayı geçmeyecek sürelerde ödenir. Reçeteye yazılan ilacın miktarı, ambalaj boyutu dikkate alınarak toplamda 4 haftalık doza yetecek miktarda ise bu dozlar da bir aylık doz olarak kabul edilir. Sonraki reçetelerde yazılacak ilaç miktarı için SUT’ta yer alan genel veya özel düzenlemeler esas alınır. Bu ilaçların devam reçetelerindeki farklı farmasötik dozları da ilk tedavi olarak kabul edilir. Kür protokolü uygulanan ilaçlarda her kullanımda 1 küre yetecek miktarda ilacın bedeli ödenir.

##### Lipit düşürücü olan Statin grubu ilaçların yüksek miktarda etken madde içeren formları Aile Hekimi tarafından reçete edildiğinde SGK tarafından karşılanıyor mu?

Rosuvastatinin 20 mg ve üzeri etken madde içeren dozları, atorvastatin, simvastatin ve pravastatinin 40 mg ve üzeri etken madde içeren dozları, fluvastatinin 80mg ve üzeri etken madde içeren dozları (kombinasyonları dahil) kardiyoloji, kalp ve damar cerrahisi, endokrinoloji , geriatri, nöroloji veya iç hastalıkları uzman hekimlerince düzenlenecek uzman hekim raporuna dayanılarak tüm hekimlerce reçete edilir. Tedavinin devamında ilk rapor süresi (24 ay) sonunda devam raporlarının aile hekimliği uzman hekimlerince de düzenlenmesi halinde bedelleri Kurumca karşılanır.

Statin grubu ilaçların yüksek miktarda etken madde içeren formları Sağlık Uygulama Tebliğinin 4.2.28 - Lipid düşürücü ilaçların kullanım ilkeleri başlıklı bölümü altında yer alan hükümlerde belirtilen uzmanlık dalları tarafından düzenlenen uzman hekim raporuna dayanılarak tüm hekimlerce reçete edilebilirler. Tedavinin devamında ilk rapor süresi (24 ay) sonunda devam raporlarının aile hekimliği uzman hekimlerince de düzenlenmesi halinde bedelleri Kurumca karşılanır.

##### Antidepresan etkili ilaçlar ile tedaviye ara verildikten sonra yeniden tedaviye başlanması halinde bedelleri SGK tarafından ne şekilde karşılanmaktadır?

Antidepresan etkili ilaçlar Sağlık Uygulama Tebliğinde yer alan; "Trisiklik, tetrasiklik ve SSRI grubu antidepresanlar tüm hekimlerce toplam 1 yıl süre ile reçete edilebilir. Bu gruplar arasında ilaç değişimi gereken hallerde ve/veya bu ilaçların 1 yıldan uzun süre kullanılması gereken durumlarda psikiyatri uzman hekimlerince veya psikiyatri uzman hekimlerince düzenlenen uzman hekim raporuna dayanılarak tüm hekimlerce reçete edilmesi halinde bedelleri Kurumca karşılanır. SNRI, SSRE, RIMA, NASSA grubu antidepresanların psikiyatri, nöroloji veya geriatri uzman hekimlerinden biri tarafından reçete edilmesi veya bu uzman hekimlerden biri tarafından düzenlenen uzman hekim raporuna dayanılarak tüm hekimlerce reçete edilmesi halinde, 1 yıldan uzun süre kullanılması gereken durumlarda ise psikiyatri uzman hekimlerince reçete edilmesi veya psikiyatri uzman hekimlerince düzenlenen uzman hekim raporuna dayanılarak tüm hekimlerce reçete edilmesi halinde bedelleri Kurumca karşılanır. Bupropiyon HCl, vortioksetin, trazodon uzatılmış salımlı formları ve agomelatin içeren ürünlerin yalnızca orta veya ağır depresif bozukluk tedavisinde, psikiyatri uzman hekimleri tarafından veya psikiyatri uzman hekimlerince düzenlenen uzman hekim raporuna dayanılarak tüm hekimlerce reçete edilmesi halinde bedelleri Kurumca karşılanır." hükümleri kapsamında ödenmektedir.

##### Kronik Hepatit C hastalığında ilaç kullandım ama yeniden tedavi almam gerekiyor. SGK ilacımı karşılamıyor mu?

Kronik Hepatit C tedavisinde kullanılan ilaçlar Sağlık Uygulama Tebliğinin "4.2.13.3.2- Kronik Hepatit C tedavisinde genel hükümler" başlığı altında yer alan kurallar kapsamında ödenmekte olup ikinci defa kullanılabilmeye yönelik gerekli düzenlemeler de yapılmıştır.

##### Tüp bebek tedavisinde kullanılan ilaçlar SGK tarafından ne şekilde karşılanmaktadır?

**4.2.42.A - OI ve/veya IUI İşlemi**

(1) Evli olmakla birlikte evlat edinilmiş çocukları hariç çocuk sahibi olmayan genel sağlık sigortalısı kadın ise kendisine, erkek ise bakmakla yükümlü olduğu karısına uygulanan “OI ve/veya IUI” tedavilerine ilişkin giderlerin Kurumca ödenebilmesi için;

a) Kadın hastalıkları ve doğum uzman hekiminin yer aldığı sağlık kurulu raporu düzenlenmiş olması,

b) Uygulamanın yapıldığı merkezin Kurum ile sözleşmeli olması,

şartlarının birlikte sağlanmış olması gerekmektedir.

(2) Sağlık kurulu raporlarında, hasta yaşı, kimlik bilgileri, tanı, endikasyon, uygulanacak tedavi, kaçıncı deneme olduğu, kullanılacak ilaçların günlük ve maksimum dozları da belirtilecektir.

(3) Sağlık kurulu raporunun düzenlendiği tarihten itibaren 6 ay içinde tedaviye başlanmaması halinde yeniden sağlık kurulu raporu düzenlenmesi gereklidir.

(4) Birinci uygulamadan sonraki “OI ve/veya IUI” tedavisi için de yeniden sağlık kurulu raporu düzenlenmesi gereklidir.

(5) İlaçlar, düzenlenen rapora istinaden tedavinin yapıldığı sağlık hizmeti sunucusu kadın hastalıkları uzman hekimlerince reçete edilecektir.

(6) İlaçların kullanım dozları aşağıda belirtilmiştir.

a) Standart hasta grubunda (açıklanamayan infertilite veya erkek infertilitesi veya endometriyozis olgularında) uygulama (siklus) başına toplam 1000 IU, toplam 3 siklus (3000 IU) gonadotropin ödenir.

b) Kadın infertilitesinde anovulasyonla birlikte seyreden aşağıdaki durumlar, OI ve/veya IUI işleminde istisnai haller olarak kabul edilir:

1) Polikistik Over Sendromu (PCOS); en az 3, en fazla 6 siklus klomifen sitrat tedavisine yanıt alınamayan (ovulasyon sağlanamayan veya gebelik elde edilemeyen) hastalarda toplam 6 uygulama, toplam 10000 IU gonadotropin ödenir.

**4.2.42.B - IVF İşlemi**

(1) IVF işleminde; SUT’un 2.4.4.İ.1 maddesine uygun olan hastalarda ilaç kullanım esasları aşağıda belirtilmiştir.

a) SUT’un 2.4.4.İ.1.2 maddesinde belirtilen IVF tedavisi kurallarına göre düzenlenmiş raporlarda ayrıca hastanın kullanacağı ilaç ile ilgili aşağıda belirtilen durumlar hakkındaki bilgiler de yer alacaktır.

 1) Normal ovaryan yanıtlı hasta grubunda en fazla 3 uygulama siklus başı 3000 IU ye kadar , toplam 9000 IU gonadotropin ödenir. Bu grup hastalarda IVF tedavisi öncesi IUI işlemi yapılmış olması şartı aranır. SUT’un “2.4.4.İ-1-2-IVF sağlık kurulu raporu” maddesinde IUI işlemi aranmayacak hastalar belirtilmiştir.

2) Kötü ovaryan yanıtlı veya düşük ovaryan rezervli hasta grubunda; en fazla 3 uygulama, siklus başı 4500 IU ye kadar toplam 13500 IU gonadotropin ödenir. Ayrıca bu grup hastalarda IVF tedavisi öncesi OI+IUI işlemi yapılmış olması şartı aranmaz.

b) IVF tedavisi için düzenlenen sağlık kurulu raporunda belirtilen ilaçlar, tedavinin yapıldığı üremeye yardımcı tedavi merkezi kadın hastalıkları ve doğum uzman hekimlerince reçete edilecektir.

**4.2.42.C - Kök hücre vericisi kardeş doğmasına yönelik IVF tedavisinde kullanılacak ilaçlar**

(1) Kök hücre vericisi kardeş doğmasına yönelik IVF tedavisinde kullanılacak ilaçlar; SUT’un 2.4.4.İ.2 maddesi koşullarına uyan ve söz konusu maddede belirtilen sağlık kurulu raporuna istinaden IVF tedavisinin yapıldığı üremeye yardımcı tedavi merkezinde kadın hastalıkları ve doğum uzman hekimlerince reçeteye yazılabilecektir. Her bir IVF denemesine ilişkin olarak kullanılacak gonadotropin dozu en fazla 3000 IU olacak ve raporda belirtilecektir.

**4.2.42.Ç - IVF, OI ve IUI İşlemleri**

(1) IVF, OI ve IUI işlemlerinde; ovülasyon tetiklemesi için kullanılan hCG (human korionik gonadotropin) maksimum dozun dışında olup 10000 üniteyi geçemez. IVF, OI ve IUI işlemlerinde kullanılan ilaçlar katılım payından muaf değildir.

**4.2.42.D- Sağlam çocuk doğmasına yönelik Preimlantasyon Genetik Tanı (PGT) ile İnvitro Fertilizasyon (IVF) tedavisinde kullanılacak ilaçlar**

(1) Sağlam çocuk doğmasına yönelik Preimlantasyon Genetik Tanı (PGT) ile İnvitro Fertilizasyon (IVF) tedavisinde kullanılacak ilaçlar; SUT’un 2.4.4.İ-3 maddesi koşullarına uyan ve söz konusu maddede belirtilen sağlık kurulu raporuna istinaden PGT ile İnvitro Fertilizasyon (IVF) tedavisinin yapıldığı üremeye yardımcı tedavi merkezinde kadın hastalıkları ve doğum uzman hekimlerince reçete edilebilecektir. Her bir IVF denemesine ilişkin olarak kullanılacak gonadotropin dozu en fazla 3000 IU olacak ve raporda belirtilecektir.

##### Tüp bebek tedavisinde kullanılan ilaçların temini için katılım payı ödenmesi gerekiyor mu?

Tüp bebek işlemlerinde kullanılan ilaçlar katılım payından muaf değildir.

##### Yurt dışına öğrenci, görevli veya seyahat amacı ile giden sigortalıların sağlık raporu bulunan ilaçlarının bedelleri SGK tarafından karşılanmakta mıdır?

Sürekli görevle yurt dışına gönderilenler ile bunların yurt dışında birlikte yaşadıkları eş ve bakmakla yükümlü olduğu kişilere, EK-4/D Listesinde yer alan hastalıklarda kullanılacak ilaçların; söz konusu hastalıklar için SUT ve eki listelerde yer alan özel hükümler saklı kalmak kaydıyla, hasta adına düzenlenmiş reçete ile sağlık raporu ve eki yurt dışı görevine dair resmi belge ibrazına dayanılarak en fazla bir yıllık tedavi dozunda reçete edilmesi halinde bedelleri ödenir. (SUT’ta belirlenen süresi 1 yıldan az olan raporlarda rapor süresi kadar ilaç verilir.) Sürekli görevle yurt dışına gönderilenlerin yurt dışı görevine dair resmi belgenin tarih ve sayısının e-reçetede belirtilmesi zorunludur.

##### Sağlık Bakanlığından alınan endikasyon dışı ilaç kullanım onayının ilaç kullanımı sonrasında alınmış olması halinde ilaç bedelleri SGK tarafından karşılanmakta mıdır?

Bir ilacın Ülkemizde onaylanmış endikasyonu ve Kısa Ürün Bilgisinde tanımlanan dozu dışındaki her türlü kullanımı, Sağlık Bakanlığınca verilen endikasyon dışı ilaç kullanım onayı ile mümkündür.

Bir ilacın ülkemizde onaylanmış endikasyonu dışındaki her türlü kullanımı için Sağlık Bakanlığı tarafından yayımlanan “Endikasyon Dışı İlaç Kullanımı Kılavuzu”nda belirtilen esaslara da uyulacak olup, kılavuzda tanımlanmamış durumlar için hasta bazında Sağlık Bakanlığı endikasyon dışı ilaç kullanımı onayı aranır. Sağlık Bakanlığından Endikasyon dışı ilaç kullanım onayı alınması halinde Kurumumuz tarafından bedelinin karşılanması mümkün bulunmaktadır. Endikasyon dışı ilaç kullanım onayı tarihinden önce düzenlenen reçetenin Kurumumuzca geriye dönük olarak ödemesinin yapılması (Sağlık Bakanlığı tarafından kabul edilerek onaylanan acil durumlar hariç) mümkün bulunmamaktadır.

##### Daha önce sağlık raporu gerekmeksizin temin edilebilen antidepresan etkili ilaçların temininde sağlık raporu istenilmeye başlanmasının nedeni nedir?

Ülkemizde Kurumumuzun geri ödeme kapsamında olan tüm ilaçların bedelleri SUT hükümlerine uygun olarak düzenlenen reçeteyle karşılanmaktadır.

Bu nedenle antidepresan ilaçların Sağlık Uygulama Tebliğinin 4.2.2 - Antidepresanlar ve antipsikotiklerin kullanım ilkeleri maddesinde yer alan;

(1) Trisiklik, tetrasiklik ve SSRI grubu antidepresanlar tüm hekimlerce reçete edilebilir. Bu gruplar arasında ilaç değişimi gereken hallerde ve/veya bu ilaçların 6 aydan uzun süre kullanılması gereken durumlarda psikiyatri uzman hekimlerince veya psikiyatri uzman hekimlerince düzenlenen uzman hekim SNRI, SSRE, RIMA, NASSA grubu antidepresanların psikiyatri, nöroloji veya geriatri uzman hekimlerinden biri tarafından reçete edilmesi veya bu uzman hekimlerden biri tarafından düzenlenen uzman hekim raporuna dayanılarak tüm hekimlerce reçete edilmesi halinde, 6 aydan uzun süre kullanılması gereken durumlarda ise psikiyatri uzman hekimlerince reçete edilmesi veya psikiyatri uzman hekimlerince düzenlenen uzman hekim raporuna dayanılarak tüm hekimlerce reçete edilmesi gerekir.

##### Çölyak hastalığı tedavisi için düzenlenen sağlık raporunun geçerlilik süresi nedir?

Çölyak hastalığında; gastroenteroloji uzman hekimi tarafından bu uzman hekiminin bulunmadığı hastanelerde çocuk sağlığı ve hastalıkları veya iç hastalıkları uzman hekimlerince 3 yıl süreli rapor düzenlenebilmektedir.

##### Sağlık raporu ile temin edilen beslenme ürünleri için katılım payı ödenmesi söz konusu mudur?

Beslenme ürünlerinin kullanımı Sağlık Uygulama Tebliğinin; 4.2.8 - Enteral ve parenteral beslenme ürünleri verilme ilkeleri maddesinde yer alan;

4.2.8.A - Enteral beslenme ürünleri;

hükümleri kapsamında karşılanmakla birlikte söz konusu enteral beslenme ürünlerinin katılım paysız olarak geri ödemesinin yapıldığı hastalık ve tanılar Sağlık Uygulama Tebliği Hasta Katılım Payından Muaf İlaçlar Listesi (EK-4/D) nde yer almakta olup listede tanımlı olmayan hastalık ve tanılarda Tebliğde belirtilen hükümler çerçevesinde katılım paylı olarak Kurumumuzca geri ödemesi yapılmaktadır.

##### Gazi vatandaşların tedavilerinde kullandıkları ilaçlar için katılım payı ödenmesi söz konusu mudur?

1005 sayılı İstiklal Madalyası Verilmiş Bulunanlara Vatani Hizmet Tertibinden Şeref Aylığı Bağlanması Hakkında Kanun hükümlerine göre şeref aylığı alan kişiler ile bunların eşlerinden,Harp malûllüğü aylığı alanlar ile 3713 sayılı Terörle Mücadele Kanunu kapsamında aylık alanlardan ve bunların bakmakla yükümlü olduğu kişilerden, Vazife malûllerinden SUT’un 1.8.1, 1.8.2, 1.8.3 ve 1.8.4 maddelerinde tanımlanan katılım payları alınmaz.

##### Engelli vatandaşların tedavilerinde kullandıkları ilaçlar için katılım payı ödenmesi söz konusu mudur?

Tetkik ve tahliller ile diğer tanı yöntemlerinde kullanılan ilaçlardan, yatarak tedavilerde kullanılan ilaçlardan, sağlık raporu ile belgelendirilmek şartıyla EK-4/D Listesinde yer alan ilaçlardan SUT’un 1.8.2 maddesinde tanımlanan katılım payı alınmaz. Sağlık raporu ile belgelendirilmek koşuluyla Kurumun resmi internet sitesinde (www.sgk.gov.tr) yayınlanan “Hasta Katılım Payından Muaf İlaçlar Listesi” nde (EK-4/D) yer alan hastalıklarda, listede belirtilen ilaçlar için bu maddede belirtilen katılım payları uygulanmaz ve kutu/kalem hesabında dikkate alınmaz. Ancak; aynı muayenede Kurumca belirlenen katılım payı alınmayacak kronik hastalıklar listesinde yer almayan başka bir tanının da tespit edilmesi ve/veya bu tanıya yönelik tedavinin düzenlenmesi halinde katılım payı alınmaktadır.

##### Diş hekimleri ağrı kesici ilaçlar ile birlikte mide koruyucu ilaçları da reçete edebilirler mi?

Diş hekimlerinin yalnızca doğrudan ağız ve diş sağlığı ile ilgili ilaçları reçete etmesi halinde bedelleri Kurumumuzca karşılanmaktadır.

##### Eczanelerden sıralı dağıtıma tabi ilaçlarının temininde sıkıntı duyulmakta ve hasta istediği eczaneden ilacını neden temin edememektedir?

Söz konusu sıralı dağıtıma tabi ilaçlar; eczanelerden ilaç temini protokolünün 3.7 maddesi kapsamında olup, bu maddenin yürütümü Türk Eczacıları Birliğinin görev alanına girmektedir. Bu reçetelerde kota üst limiti, bölgesel kriterler göz önünde bulundurularak her grup için Türk Eczacıları Birliği Merkez Heyeti tarafından belirlenir.

Bu itibarla Kurumumuzca gerekli tedbirler alınmakta, yaşanan sorunun çözüme kavuşturulması amacıyla talep Türk Eczacıları Birliğine iletilmekte ve takibi yapılmaktadır.

##### Doktorum tarafından tedavimde kullanılan ilaç alerji yaptı. Ancak SUT’de “ardışık kullanılamaz” denildiği için diğer ilaca geçemiyoruz neden?

SUT hükümlerine göre ardışık kullanılamaz denilen ilaçların bedelleri ancak; SUT'nin 4.2.14.C - Özel düzenleme yapılan ilaçlar başlığı altında yer alan bazı ilaçlar arasında sadece tolere edilemeyen majör yan etki (Grade 3-4 seviyesinde) olması ve bu durumun Sağlık Bakanlığı endikasyon dışı ilaç kullanım onayında belirtilmesi halinde Kurumca karşılanır, ilaç değişimi ardışık kullanım olarak değerlendirilmez.

##### Spinal Musküler Atrofi (SMA) hastalığının tedavisinde kullanılan ilaçların temin ve ödeme usulü nasıldır?

Spinal Musküler Atrofi (SMA) Tip 1, Tip-2 ve Tip-3 hastalığının tedavisinde kullanılan nusinersen etkin maddeli ilaçlar Sağlık Uygulama Tebliğinin 4.2.49.A.1- Nusinersen kullanım ilkeleri ile 4.2.49.A.2- Risdiplam kullanım ilkeleri'' başlığı altında yer alan hükümler kapsamında bedelleri Kurumumuzca karşılanmakta ve Kurumumuz İbni Sina Sağlık Sosyal Güvenlik Merkezi kanalı ile hastalarımıza ulaştırılmaktadır.

#### YURT DIŞI İLAÇ

##### Hangi ilaçlar yurt dışından temin edilebilir?

Sağlık giderleri Kurumumuz tarafından karşılanan sigortalı ve hak sahiplerinin tedavileri için gerekli görülen, ancak ülkemizde ruhsatlı olmayan veya ruhsatlı olduğu halde çeşitli nedenlerle üretilmeyen veya ithalatı yapılmayan ilaçlar yurt dışından temin edilebilir. Yurt dışından temin edilebilecek etkin maddeler, Türkiye İlaç ve Tıbbi Cihaz Kurumu (TİTCK) resmi internet sayfasında yayımlanan “Ek Onay Alınmadan Kullanılabilecek Yurt Dışı Etkin Madde Listesi” nde belirtilmekte olup bunlardan SGK Yurt Dışı İlaç Fiyat Listesinde (EK-4/C) olanların bedelleri mevzuat çerçevesinde Kurumumuzca karşılanır.

##### Yurt dışından ilaç nasıl getirtilmektedir? Süreç nasıl işlemektedir?

Öncelikle tedaviyi yürüten ve ilaç kullanımının gerekli olduğuna karar veren hekim tarafından, Sağlık Bakanlığından ilacın kullanımı ve yurtdışından temini için gerekli iznin alınması gerekmektedir. Bu konuda, tedavide yaygın olarak kullanılmakta olan bazı ilaçlar için Türkiye İlaç ve Tıbbi Cihaz Kurumu (TİTCK) web sayfasında “Sağlık Bakanlığından Ek Onaya Gerek Olmayan Yurtdışı İlaç Listesi” yayımlanmaktadır. Sık aralıklarla güncellenen bu listede yer alan tanı ve ilaçlar için Sağlık Bakanlığından şahıs bazında izin alınmasına gerek bulunmamaktadır. Hastalarımız, Sağlık Bakanlığının kullanım ve ithalat onayı, reçete, ilaç kullanım raporu ve diğer ilgili belgeler ile; SGK Yurt Dışı İlaç Fiyat Listesinde (EK-4/C) kayıtlı bulunan ilaçlardan Kurumumuzca temin edilenler için Ankara Sosyal Güvenlik İl Müdürlüğü İbn-i Sina Sağlık Sosyal Güvenlik Merkezine, diğerleri için ise Türk Eczacıları Birliği (TEB)e başvurarak ilaçlarını temin edebilirler. Bunun yanı sıra hastaların kendi imkânlarıyla yurt dışından temin ettikleri ilaç bedellerinin de ilgili mevzuat hükümleri çerçevesinde kendilerine ödenmesi mümkündür.

##### Temin işlemleri nasıl yürütülür?

1- Yurtdışından Kurumumuzca temin edilen ilaçların (bu ilaçların hangileri olduğu SGK Yurt Dışı İlaç Fiyat Listesinde (EK-4/C) belirtilmektedir) temini için ilgili belgeler ile Ankara Sosyal Güvenlik İl Müdürlüğü İbn-i Sina Sağlık Sosyal Güvenlik Merkezine ulaştırılan ilaç talepleri, İbn-i Sina Sağlık Sosyal Güvenlik Merkezi tarafından hemen incelenir. İlaç teminine esas olacak belgelerin tam olup olmadığı kontrol edilir. Söz konusu belgelerde bir noksanlık yoksa yurt dışından ilaç temin işlemleri İbn-i Sina Sağlık Sosyal Güvenlik Merkezi tarafından başlatılır ve sonuçlandırılarak ilaç hastaya ulaştırılır.

2- SGK Yurt Dışı İlaç Fiyat Listesinde (EK-4/C) listesinde yer alan ilaçlardan diğerleri için gerekli belgeler ile birlikte Türk Eczacıları Birliğine (TEB) ulaştırılan ilaç talepleri TEB tarafından hemen incelenir. İlaç teminine esas olacak belgelerin tam olup olmadığı kontrol edilir. Söz konusu belgelerde bir noksanlık yoksa yurt dışından ilaç temin işlemleri Türk Eczacıları Birliği tarafından başlatılır ve sonuçlandırılarak ilaç hastaya ulaştırılır.

3- İlacını kendi imkanları ile yurtdışından temin edecek olanlar; öncelikle Sağlık Bakanlığı Türkiye İlaç ve Tıbbi Cihaz Kurumuna başvurup söz konusu ilacın kullanımı ve yurtdışından temin edilmesine ilişkin onay alınmasını takiben Ankara Sosyal Güvenlik İl Müdürlüğü İbn-i Sina Sağlık Sosyal Güvenlik Merkezine başvurmaları halinde izlenecek yol hakkında ayrıntılı bilgi alabilirler.

##### İlaçların yurt dışından Türk Eczacıları Birliği ya da Ankara Sosyal Güvenlik İl Müdürlüğü İbn-i Sina Sağlık Sosyal Güvenlik Merkezi aracılığıyla temini istenen belgeler nelerdir?

1- Hasta adına eksiksiz düzenlenmiş elektronik reçete bilgisi,

2- Hastalığın tanısı, ilacın kullanılmasının gerekliliği, kullanılacak ilacın dozu ve kullanım süresini belirten elektronik ortamda düzenlenmiş ilaç kullanım raporu

3- Sağlık Bakanlığınca mevzuata göre verilen ilaç kullanım ve ithalat izni,

4- Hastanın T.C. Kimlik Numarasının bulunduğu kimlik fotokopisi,

5- İlacın teslim edileceği adres, hastanın ev telefonu, cep telefonu ve ulaşılabilecek ikinci bir kişiye ait telefon numarası,

6- Hastanın sigortalılık durumuna göre reçete ekinde bulundurulması gerekli olan ve Genel Yazı / Kurum Web sayfası ile duyurulan evraklar.

##### Sigortalı ve hak sahiplerinin Türk Eczacıları Birliği veya Ankara Sosyal Güvenlik İl Müdürlüğü İbn-i Sina Sağlık Sosyal Güvenlik Merkezine başvurmadan kendi imkânları ile yurt dışından temin ettikleri ilaç bedellerinin ödenmesi ne şekildedir?

Aşağıda yer alan belgelerin sigortalı ve hak sahipleri tarafından doğrudan Ankara Sosyal Güvenlik İl Müdürlüğü İbni Sina Sağlık Sosyal Güvenlik Merkezine ibraz edilmesi halinde Kurum mevzuatı doğrultusunda kendilerine ödemeleri yapılır:

1- Hasta adına eksiksiz düzenlenmiş elektronik reçete bilgisi,

2- Hastalığın tanısı, ilacın kullanılmasının gerekliliği, kullanılacak ilacın dozu ve kullanım süresini belirten elektronik ortamda düzenlenmiş ilaç kullanım raporu,

3- Hastanın T.C. Kimlik Numarasının bulunduğu kimlik fotokopisi,

4- İlacın teslim edileceği adres, hastanın ev telefonu, cep telefonu ve ulaşılabilecek ikinci bir kişiye ait telefon numarası,

5- Sağlık Bakanlığınca verilen ilaç kullanım ve ithalat izni,

6- Temin edilen ilaçların kutusu,

7- İlacın hangi ülkeden ve ne bedelle getirildiğini gösteren fatura veya buna eş belge aslı.

8- Hastanın sigortalılık durumuna göre reçete ekinde bulundurulması gerekli olan ve Genel Yazı / Kurum Web sayfası ile duyurulan evraklar.

##### Yurt Dışı İlaç Fiyat Listesinde olmayan bir ilacın Sosyal Güvenlik Kurumunca ödenmesi talepleri ne şekilde değerlendirilmektedir?

Kurumumuzca yayımlanan Sağlık Uygulama Tebliği eki “Yurt Dışı İlaç Fiyat Listesi” nde (EK-4/C) yer almayan ilaçların bedelleri Kurumca ödenmemektedir. Bu husustaki başvuruların; Sağlık Bakanlığınca verilmiş ilaç kullanım onayı, reçete ve sağlık raporu gibi gerekli belgeler ile Türk Eczacıları Birliğine veya Kurumumuza yapılması gerekmektedir. Bir ilacın EK-4/C Listesine alınmasına yönelik Kurumumuza intikal eden taleplerin değerlendirmeleri, 5510 sayılı Sosyal Güvenlik ve Genel Sağlık Sigortası Kanununun verdiği yetkiye dayanılarak oluşturulan komisyonlar marifetiyle yapılmaktadır.

#### TRAFİK KAZASI SEBEBİYLE SUNULAN SAĞLIK HİZMETLERİ

##### Trafik kazası nedeniyle kazazedeye sunulan sağlık hizmeti bedelleri, Sosyal Güvenlik Kurumu tarafından karşılanır mı?

Trafik kazalarına bağlı sağlık hizmet bedellerinin geri ödenmesi görevi, 25.02.2011 tarihinde 2918 sayılı Karayolları Trafik Kanununun 98 inci maddesinde yapılan düzenlemeyle Kurumumuza verilmiştir. Söz konusu maddede; "Trafik kazaları sebebiyle üniversitelere bağlı hastaneler ve diğer bütün resmî ve özel sağlık kurum ve kuruluşlarının sundukları sağlık hizmet bedelleri, kazazedenin sosyal güvencesi olup olmadığına bakılmaksızın genel sağlık sigortalısı sayılanlar için belirlenen sağlık hizmeti geri ödeme usul ve esasları çerçevesinde Sosyal Güvenlik Kurumu tarafından karşılanır.” hükmü yer almaktadır.

Ülkemizde geçirilmiş trafik kazası sebebiyle kamu ve özel hastaneler tarafından sunulan tedaviler ile bunlara bağlı ilaç ve tıbbi cihaz reçete bedelleri Kurumumuz mevzuatı kapsamında karşılanmaktadır.

##### Trafik kazası nedeniyle hastanelerden sağlık hizmeti alabilmek için, genel sağlık sigortalısı olmak gerekir mi?

Trafik kazası nedeniyle sunulan sağlık hizmetlerine ait bedeller, kazazedenin genel sağlık sigortalısı olup olmadığına bakılmaksızın Kurumumuz mevzuatı kapsamında karşılanmaktadır.

Bu kapsamda; ülkemizde gerçekleşen kazalarda, kazazedelerin sağlık hizmeti alabilmeleri için, genel sağlık sigortalısı olma şartı aranmaz.

Tüm bu İşlemlerin yürütülmesi ve takibi için, hastaneye başvuru nedeninin trafik kazasına bağlı olduğu mutlaka belirtilmelidir.

##### Prim borcu nedeniyle genel sağlık sigortasından yararlanamayan bir kişinin trafik kazası nedeniyle almış olduğu sağlık hizmet bedeli, SGK tarafından karşılanır mı?

Trafik kazası nedeniyle sunulan sağlık hizmetlerine ait bedeller, kazazedenin genel sağlık sigortalısı olup olmadığına bakılmaksızın karşılandığından, prim borcu nedeniyle genel sağlık sigortasından faydalanamayan kişilerin, trafik kazası nedeniyle almış oldukları sağlık hizmetlerine ait bedeller de Kurumumuz mevzuatı kapsamında karşılanmaktadır.

##### Trafik kazası sonrası kazazedeler hangi hastanelere başvurabilirler? Kazazedeler özel hastanelerde de tedavi olabilirler mi?

2918 sayılı Karayolları Trafik Kanununun 98 inci maddesi kapsamında kazazedeler, Kurumumuzla sözleşmeli üniversitelere bağlı hastaneler ve diğer bütün resmî ve özel sağlık kurum ve kuruluşlardan sağlık hizmeti alabilirler.

Acil hallerde kazazedeler, Kurumumuzla sözleşmeli olmayan hastanelere de başvurabilirler. Kaza nedeniyle oluşan ilk hastane başvurusu, sözleşmesiz bir hastaneye yapıldı ise; burada kaza ile ilişkili olarak devam eden tedavi bedelleri, 6 ay boyunca Kurumumuz mevzuatı kapsamında karşılanır.

Tüm bu işlemlerin yürütülmesi ve takibi için, hastaneye başvuru nedeninin trafik kazasına bağlı olduğu mutlaka belirtilmelidir.

##### Trafik kazası nedeniyle Kurumla sözleşmesi olmayan bir hastaneden sağlık hizmeti alınabilir mi? Kurum, bu bedelleri öder mi?

Trafik kazası sebebiyle ilk ve acil yardım gereken durumlarda kazazedeler, Kurumumuzla sözleşmesiz olsa dahi tüm sağlık hizmeti sunucularına başvurabilirler.

Trafik kazasına bağlı ilk başvuru, sözleşmesiz bir sağlık hizmet sunucusuna oldu ise; burada devam eden tedavi bedelleri Kurumumuz mevzuatı kapsamında 6 ay boyunca karşılanır.

##### Daha önce geçirmiş olduğum trafik kazası nedeniyle devam eden tedavim, SGK tarafından karşılanmaya devam edilecek mi?

Trafik kazası sonrasında kazaya bağlı olarak devam eden tedaviler, Kurumumuz mevzuatı kapsamında karşılanır.

Ancak, trafik kazası ile ilgili başvuruların hastane tarafından Kurumumuz MEDULA Sistemine "trafik kazası” provizyonu seçilerek kayıt edilmesi gerektiğinden, hastaneye başvurduğunuzda başvuru sebebinizin trafik kazasına bağlı olduğunun belirtilmesi önem taşımaktadır.

Ayrıca önceki trafik kazası kayıtlarınıza bağlı olarak kayıt esnasında MEDULA sistemi tarafından da uyarı verilmektedir.

##### Yabancı plakalı araçların ülkemizde karıştığı kazalar nedeniyle sunulan sağlık hizmet bedelleri, SGK tarafından karşılanır mı?

Yabancı plakalı araçların ülkemizde karıştığı kazalar nedeniyle oluşan sağlık hizmeti bedelleri, Kurumumuz mevzuatı kapsamında karşılanmaktadır.

Hastane yetkililerine kazaya karışan aracın Yabancı Plakalı araç olduğu konusunda verilecek bilgi, Kurumumuz tarafından yürütülecek işlemlerde önem arz etmektdir.

##### Trafik kazası nedeniyle yoğun bakıma yatırılan kişiden, yoğun bakımda kaldığı süre için ilave ücret alınır mı? Yoğun bakımdan çıktıktan sonra normal odaya geçirilirse, kazazede herhangi bir ücret öder mi?

Sağlık Uygulama Tebliğinde ilave ücret alınmayacak sağlık hizmetleri, haller ve kişiler tanımlanmış olup,adı anılan Tebliğ hükümlerine göre yoğun bakım hizmetlerinden ilave ücret alınmamaktadır.

Yoğun bakım tedavi sonrası, normal odaya alınan hastalardan alınabilecek ilave ücretler ile ilgili düzenlemeler Sağlık Uygulama Tebliğinde yer almaktadır.

##### Trafik kazası sonrası ambulans tarafından özel hastaneye götürüldüm. Burada alacağım sağlık hizmetleri için, ilave ücret ödemem gerekir mi?

Trafik kazasına bağlı acil hal durumu sona erdikten sonra, kazazede sağlık hizmet sunucusu tarafından acil halinin sona erdiği ile ilgili olarak bilgilendirilir. Sonrasında Kurumla sözleşmeli, vakıf üniversiteleri ile özel sağlık kurum kuruluşlarınca Kurum tarafından belirlenen oranı geçmemek kaydıyla ilave ücret alınabilmektedir.

Sağlık Uygulama Tebliğinde ilave ücret alınmayacak sağlık hizmetleri, haller ve kişiler tanımlanmıştır.

##### Kazada %100 oranında suçlu olan bir kazazedenin, tedavi masrafları SGK tarafından karşılanır mı?

Trafik kazası nedeniyle verilen sağlık hizmetleri, kazadaki kusur oranına bakılmaksızın, Kurumumuz mevzuatı kapsamında karşılanmaktadır.

Kusur oranı, kazazedeye sağlık hizmeti sunulmasını etkileyen bir husus olmayıp, gerektiğinde hukuki süreçlerde kullanılacak bir kriterdir.

##### Trafik kazası nedeniyle felçli kalan ve sürekli mama, hasta alt bezi ve sonda kullanması gereken bir hasta ilaç ve malzemelerini nasıl alabilir?

Trafik kazaları sebebiyle sunulan sağlık hizmetleri ile bu tedavilere bağlı olarak kazazedelerin gereksinimi olan ilaç ve tıbbi malzemeler, Kurumumuz mevzuatı kapsamında karşılanmaktadır.

Hasta alt bezi ve sonda gibi malzemeler, Kurumumuz ile Sözleşmeli Satış Merkezleri ve Eczanelerden hasta reçetesi, rapor ve trafik kazası ile ilgili belgeler ile temin edilebilir.

İlaç ve malzeme için düzenlenen reçetelerin trafik kazası provizyonu ile sisteme kaydedilmesi gerekir.

Bunun dışında kalan ve kazazedeler tarafından karşılanmış tıbbi malzeme bedellerinin geri ödenebilmesi için trafik kazası ile ilgili rapor, hasta reçetesi ve bunun gibi belgeler ile Sosyal Güvenlik İl Müdürlükleri "Sağlık / Şahıs Geri Ödeme" birimlerine başvurması gerekmektedir.

##### Yabancı plakalı araçların ülkemizde karıştığı kazalar nedeniyle sunulan sağlık hizmet bedelleri, SGK tarafından karşılanır mı?

Yabancı plakalı araçların ülkemizde karıştığı kazalar nedeniyle oluşan sağlık hizmeti bedelleri, Kurumumuz mevzuatında yer alan kurallar çerçevesinde karşılanmaktadır.

Hastane yetkililerine kazaya karışan aracın Yabancı Plakalı araç olduğu konusunda verilecek bilgi, Kurumumuz tarafından yürütülecek işlemlerde önem arz etmektedir.

##### Trafik kazası sonrası doktorum tarafından fizik tedavi önerildi, ancak bu yıl SGK tarafından ödenen fizik tedavi seans hakkımı kullandım. Ne yapabilirim?

Kurumca, trafik kazası sonrası gerekli görülen fizik tedavi ve rehabilitasyon uygulamalarının süre, seans ve bölge kontrollerinde, trafik kazası ile ilişkili olmayan fizik tedavi ve rehabilitasyon uygulamaları dikkate alınmadığından, seans sınırını doldurmuş olsanız bile trafik kazası sonrası ihtiyaç duyulan fizik tedavi ve rehabilitasyon işlemleriniz, Kurumumuz mevzuatı kapsamında karşılanır.

Bu istisnadan yararlanabilmek için, hastaneye başvurduğunuzda başvuru sebebinizin trafik kazasına bağlı olduğunu belirtmeniz gerekmektedir.

##### Trafik kazası sonrası yüz kemiklerimde kırık oluştu. Estetik ameliyat oldum, SGK tarafından karşılanır mı?

5510 sayılı Sosyal Sigortalar ve Genel Sağlık Sigortası Kanununun “Kurumca finansmanı sağlanmayacak sağlık hizmetleri” başlıklı 103’üncü maddesinin (a) bendinde; “Vücut bütünlüğünü sağlamak amacıyla yapılan ve iş kazası ile meslek hastalığına, kazaya, hastalıklara veya konjenital nedenlere bağlı olarak ortaya çıkan durumlarda yapılacak sağlık hizmetleri dışında estetik amaçlı yapılan her türlü sağlık hizmeti ile estetik amaçlı ortodontik diş tedavileri.” ifadesi yer almaktadır.

İfadeden de anlaşılacağı üzere, trafik kazası nedeniyle ortaya çıkan ve doktor tarafından yapılmasına gerek görülen estetik amaçlı tedaviler, Kurumumuz mevzuatı kapsamında karşılanmaktadır.

##### Trafik kazası sonrası ihtiyaç duyulan hiperbarik oksijen tedavisi, SGK tarafından karşılanır mı?

Trafik kazası sonrası gerekli görülen hiperbarik oksijen tedavileri, Sağlık Uygulama Tebliğinde yer alan seans sayısı sınırlamaları dikkate alınmaksızın, Kurumumuz mevzuatı kapsamında karşılanır.

Bu istisnadan yararlanabilmek için, hastaneye başvurduğunuzda başvuru sebebinizin trafik kazasına bağlı olduğunu belirtmeniz gerekmektedir.

##### Geçirdiğim trafik kazası sonrasında yeniden diş protezi yapılmasına ihtiyaç var. Ancak protezimi yeni yaptırmıştım, yeniden yapılsa SGK karşılar mı?

Trafik kazası sonucu oluşan ağız ve çene travmalarında, Sağlık Uygulama Tebliğinde yer alan protez yenileme süresi dikkate alınmamaktadır. Kaza nedeniyle ihtiyaç duyulan diş protezi, Kurumumuz mevzuatı kapsamında karşılanmaktadır.

Bu istisnadan yararlanabilmek için, hastaneye başvurduğunuzda başvuru sebebinizin trafik kazasına bağlı olduğunu belirtmeniz çok önemlidir.

##### Hastanede çalışıyorum. Trafik kazası sebebiyle hastanemize bir başvuru olduğunda, Kurumunuz mevzuatı (Sağlık Uygulama Tebliği) açısından dikkat etmem gereken hususlar nelerdir?

Trafik kazası sebebiyle sunulan sağlık hizmetlerinin, acilde ve devam tedavilerde, kişilerin genel sağlık sigortalısı olup olmadığına bakılmaksızın, Sosyal Güvenlik Kurumu tarafından karşılanıyor olduğunun bilinmesi ve kazazede ile yakınlarının bu şekilde yönlendirilmesi, sağlık hizmeti sunucuları açısından temel sorumluluktur.

Trafik kazası sebebiyle sunulan sağlık hizmetlerinin , Sağlık Uygulama Tebliğinin "Provizyon İşlemleri", "İlave Ücret" başlıklı hükümler ve trafik kazası ile ilgili diğer istisnai hükümler de dikkate alınarak yürütülmesi gerekmektedir.

Bunun yanısıra, trafik kazasına bağlı ilk ve acil başvurular, “acil hal” veya “adli vaka” olmakla birlikte, bu başvuruların MEDULA Sistemine "trafik kazası” provizyonu alınarak kayıt edilmesi gerekmektedir. Kazazedelerin trafik kazası ile ilişkili olan devam tedavilerinde, ilgili polikliniklere normal başvurular da “trafik kazası” provizyonu alınarak kayıt edilmelidir.
