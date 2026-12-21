# Havva Kaya · Bütünsel Güzellik & Bilinçaltı Dönüşüm

Havva Kaya için statik web sitesi. Sanat felsefesi: Holistik Realizm.
Canlı adres: https://havva-kaya-beauty.netlify.app

## Yapı
- `index.html` – ana sayfa
- `<sayfa>/index.html` – her sayfanın kendi adresi (ör. `/kvkk/`, `/iletisim/`, `/kagittan-tene/`). Her biri kendi başlık, açıklama ve canonical etiketini taşır.
- `img/` – görseller, `fonts/` – sitenin kendi sunucusundan yüklenen yazı tipleri (SIL Open Font License)
- `sitemap.xml`, `robots.txt` – arama motorları için
- `netlify.toml` – önbellek ve güvenlik başlıkları
- `404.html` – bulunamayan sayfalar

## Notlar
- Sayfaların hepsi aynı kaynaktan üretilir. İçerik değişikliği tek kaynakta yapılıp tüm sayfalar yeniden üretilmelidir.
- `/kvkk/` ve `/gizlilik-politikasi/` taslaktır ve şimdilik `noindex` durumundadır. Hukuki onaydan sonra `index` yapılıp sitemap'e eklenmelidir.
- `/deneyimler/` sayfası içerik eklenene kadar `noindex` durumundadır.
- İletişim bilgileri sayfaların sonundaki `CONFIG` nesnesindedir.
