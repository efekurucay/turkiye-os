# turkiye-os

Türkiye devlet kurumları ve e-Devlet işlemleri için bilgi bankası, bir de devlet sitelerini sade gösteren Chrome eklentisi. Kullanıcı devletle ilgili bir işi olduğunda bu repoyu açıp soru sorar.

Kişisel notlar burada tutulmaz (onlar `/yahya`'da). Burada sadece genel, herkese geçerli bilgi var.

## Yapı

- `kurumlar/<kurum>/README.md`: kurumun kendisi (ne yapar, site, bağlı olduğu yer, hizmet listesi)
- `kurumlar/<kurum>/<hizmet>.md`: tek bir hizmet (modül). Bir hizmet, onu veren kurumun klasöründe durur.
- `rehberler/<konu>.md`: birden çok kurumu kesen senaryolar ("kendini kontrol et", "miras süreci"). İçerik tekrar etmez, hizmet dosyalarına link verir.
- `_templates/`: `kurum.md` ve `hizmet.md` şablonları. Yeni dosya bunlara uyar.
- Dosya/klasör adları ASCII kebab-case (`adalet-bakanligi`, `trafik-ceza-sorgulama`).
- `kaynaklar/<kurum>-mevzuat/`: kurumun resmi mevzuatının metin arşivi (şimdilik `kaynaklar/sgk-mevzuat/`, 998 belge). Modüllerdeki iddialar burada bulunan birincil metne dayanır ve ona link verir. Önce `indeks.md`'ye, sonra `grep` ile `metin/` altına bak. Orijinal PDF'ler git'te değil, yerelde (`pdf/`, `ek/`).
- `scripts/`: bilgi bankasını resmi kaynaktan yenileyen scriptler: `sgk-sss-guncelle.py` (`kurumlar/sgk/sss.md`), `sgk-mevzuat-indir.py` (`kaynaklar/sgk-mevzuat/`). Üretilen dosyayı elle düzenleme, script'i yeniden çalıştır.
- `eklenti/`: tek Chrome eklentisi. Site başına `eklenti/sites/<site>/` klasörü, hepsi tek `manifest.json`'dan yüklenir. Yeni site ekleme adımları `eklenti/README.md`'de. Eklenti bir kurumun sitesine dokunuyorsa o kurumun README'sindeki "Araçlar" bölümüne link verilir.

## Soru cevaplarken

1. Önce `rehberler/` ve `kurumlar/` altında ara.
2. Bilgi yoksa, `son_kontrol` eskiyse ya da `durum: kısmen doğrulandı` ise önce `kaynaklar/` arşivine (genelge, genel yazı, yönetmelik), sonra web'e bak (turkiye.gov.tr, kurumun resmi sitesi).
3. Cevapta hizmetin resmi adını, kanalı (e-Devlet / kurum sitesi / şahsen), linki ve kaynağı ver.
4. Doğrulanan yeni bilgiyi şablona uygun şekilde ilgili modüle yaz; kurum README'sindeki hizmet tablosunu, yeni kurumsa kök `README.md` kurum tablosunu güncelle.

## Dil

- Sade Türkçe, kısa cümle, "sen" diye hitap. Resmi yazı dili değil, bilen bir arkadaşın anlatması gibi.
- Terim ilk geçtiğinde parantezde açıklanır: "muris (vefat eden kişi)".
- Önce cevap, sonra detay. Adımlar numaralı, şartlar madde madde.
- Tutar ve süreler yılıyla yazılır ("2026 harcı: ..."), çünkü her yıl değişir.
- "Sık durumlar" bölümü gerçek hayat sorularını cevaplar: kim yapabilir, başkası yerine yapabilir mi, engel varsa ne olur.

## Kullanıcı bilgi verince

Kullanıcı yaşadığı bir durumu ya da öğrendiği bir bilgiyi anlatırsa ("arkadaşım aracımı muayeneye götürebildi", "e-haciz yüzünden devir olmadı"):

1. Resmi kaynaktan doğrula.
2. İlgili modülün "Sık durumlar" bölümüne ekle; modül yoksa şablonla aç, kurum README'sine ve gerekiyorsa rehbere bağla.
3. Resmi kaynak bulunamazsa yine yaz ama kaynağa "kullanıcı deneyimi, YYYY-MM-DD" yaz ve `durum: kısmen doğrulandı` yap.
4. Commit et ve push et.

## Kurallar

- Uydurma URL yok. Sadece açılıp görülen resmi linkler.
- Her hizmette `son_kontrol` tarihi ve kaynak listesi olur.
