# WanderList – Seyahat Planlama Uygulaması

WanderList, React ile hazırladığım bir seyahat planlama uygulaması. Gitmek istediğim yerleri, gezi programımı ve harcamalarımı tek ekranda takip etmek için geliştirdim.

## Neden bu projeyi seçtim?

Seyahat planı yaparken tarihleri, gezilecek yerleri ve bütçeyi farklı yerlerde tutmak yerine hepsini bir arada görmek istedim. Bu yüzden klasik bir yapılacaklar listesi yerine seyahat planlama uygulaması geliştirmeyi seçtim.

## Özellikler

- **Seyahatlerim:** Yeni seyahat ekleme, listeleme, düzenleme, silme, arama ve filtreleme.
- **Rota Planlayıcı:** Seyahatlere gün ve saat bazında etkinlik ekleme; etkinlikleri düzenleme, silme ve tamamlandı olarak işaretleme.
- **Bütçe Takibi:** Harcama kaydetme, düzenleme, silme ve planlanan bütçeyle karşılaştırma.
- **İstatistikler:** Seyahat durumlarını ve harcama bilgilerini grafiklerle görme.
- **Diğer:** Favoriler, açık/koyu tema ve JSON olarak veri yedekleme/geri yükleme.

## Kullandığım teknolojiler

- **React:** Sayfaları ve ortak bölümleri bileşenlere ayırmak için.
- **JavaScript:** Formların, filtrelerin ve ekleme/listeleme/güncelleme/silme işlemlerinin çalışması için.
- **HTML ve Pure CSS:** Sayfa yapısı ve bilgisayar/telefon uyumlu görünüm için.
- **Vite:** Geliştirme ortamını başlatmak ve projeyi yayına hazırlamak için.
- **LocalStorage:** Kayıtların sayfa yenilendiğinde kaybolmaması için.

Bu projede sunucu veya veritabanı kullanılmıyor. Veriler yalnızca uygulamanın açıldığı tarayıcıda tutuluyor; başka cihazlara otomatik aktarılmıyor.

## Kurulum ve çalıştırma

Bilgisayarda Node.js ve npm kurulu olmalı. Proje klasörünü VS Code ile açtıktan sonra terminalde:

```bash
npm install
npm run dev
```

Terminalde gösterilen yerel adresi aç (genellikle `http://localhost:5173`).

Testleri çalıştırmak ve yayın dosyalarını oluşturmak için:

```bash
npm test
npm run build
```

`npm run build` başarılı olursa `dist` klasörü oluşur. Netlify'da **Build command:** `npm run build`, **Publish directory:** `dist` olarak ayarlanır.

## Proje klasörleri

| Dosya / klasör | Ne işe yarıyor? |
|---|---|
| `src/App.jsx` | Sayfa geçişleri, React state ve temel kayıt işlemleri |
| `src/components/` | Kartlar, formlar ve tekrar kullanılan arayüz parçaları |
| `src/pages/` | Genel Bakış, Seyahatlerim, Rota Planlayıcı, Bütçe Takibi ve İstatistikler |
| `src/lib/data.js` | Örnek veriler, doğrulamalar ve CRUD fonksiyonları |
| `src/lib/photos.js` | Yerel fotoğrafların dosya yolları |
| `src/components/DestinationImage.jsx` | Kartlarda fotoğrafları gösteren bileşen |
| `src/interfaces/` | Sabitler ve veri modeli açıklamaları |
| `src/styles.css` | Uygulamanın görünümü ve mobil düzeni |
| `public/photos/` | Seyahatlerde kullanılan yedi JPG fotoğraf |
| `tests/` | Veri işlemlerinin otomatik testleri |
| `screenshots/` | Uygulama ekran görüntüleri (teslimden önce güncellenmeli) |

## Öğrendiğim ve kullandığım konular

React `useState` ve `useEffect`, bileşenler arası veri aktarımı, form kontrolleri, CRUD işlemleri, LocalStorage ve CSS ile responsive tasarım üzerinde çalıştım.

## Örnek veriler ve fotoğraflar

Uygulama ilk açıldığında **Paris, Kapadokya, Bali, Kyoto, Köln, Los Angeles ve Sofya** için yedi örnek seyahat gösterir. Bunlar uygulamayı denemek içindir; gerçek rezervasyonları temsil etmez. Kendi seyahatlerini ekleyebilir veya örnekleri silebilirsin.

Yedi şehrin fotoğrafları **projenin içindeki `public/photos/` klasöründe JPG dosyaları olarak bulunur.** Fotoğraflar internetten rastgele aranmaz; doğrudan bu klasörden yüklenir.

Seyahatler, etkinlikler ve harcamalar tarayıcıda saklanır. **Ayarlar & Veriler** bölümünden JSON yedeği alabilir, geri yükleyebilir veya örnek verilere dönebilirsin. Verileri sıfırlamak kişisel kayıtları da siler; önce yedek almak gerekir.

Bu bir frontend projesidir; canlı uçuş/otel rezervasyonu, döviz kuru veya harita üzerinden yol tarifi sunmaz. Bütçe tutarları Türk lirasıyla gösterilir. Yayınlamadan önce fotoğrafların kullanım izinlerini ve gerekiyorsa kaynak atıflarını kontrol etmek gerekir.

**Teslim notu:** `screenshots/` klasöründeki PNG'ler önceki tasarımdan kalmış olabilir. Software Persona formuna yüklemeden önce fotoğrafların göründüğü güncel uygulamadan en az bir yeni ekran görüntüsü alınmalıdır. Ayrıca public GitHub deposu ve çalışan Netlify (veya muadili) bağlantısı gereklidir.
