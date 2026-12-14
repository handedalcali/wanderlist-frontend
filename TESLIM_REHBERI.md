# WanderList — Software Persona Teslim Rehberi

## Teslim formu için gerekli 3 çıktı

**1. Netlify veya muadili canlı bağlantı**

GitHub'a yüklediğiniz `wanderlist-frontend` repository'sini Netlify'a bağlayın. Şu ayarlarla yayınlayın:

- Build command: `npm run build`
- Publish directory: `dist`
- Base directory: boş

Önce canlı siteyi açıp seyahat ekleme, güncelleme ve silme akışlarını deneyin. Formdaki **Web Geliştirme; JavaScript Proje Envanteri — Netlify vb. bağlantısı** alanına sitenizin gerçek URL'sini yapıştırın.

**2. En az 1 ekran görüntüsü**

Uygulamanın yeni sürümünden (gerçek fotoğraflar yüklendikten sonra) en az bir ekran görüntüsü alın ve ilgili görsel yükleme alanına ekleyin. ZIP içindeki eski PNG dosyaları önceki sürüme aittir; doğrudan teslim için kullanmayın. Form **en çok 5 görsel** kabul ettiğinden **şu 5 dosyayı** öneriyorum:

1. `wanderlist-ana-sayfa.png`
2. `wanderlist-seyahatlerim.png`
3. `wanderlist-rota-planlayici.png`
4. `wanderlist-butce-takibi.png`
5. `wanderlist-yeni-seyahat.png`

**3. Yalnızca GitHub bağlantısı**

GitHub'da **public** repository oluşturun; ZIP dosyasını olduğu gibi değil, içindeki `wanderlist-frontend` kaynak klasörünün dosyalarını yükleyin. Kullanıcı adınızın yerine kendi GitHub kullanıcı adınızı kullanın:

```bash
git init
git add .
git commit -m "feat: build WanderList frontend project"
git branch -M main
git remote add origin https://github.com/KULLANICI_ADI/wanderlist-frontend.git
git push -u origin main
```

Repo URL'sini **Web Geliştirme; JavaScript Proje Envanteri — Yalnızca Github bağlantısı** alanına yazın. Repo **public** olmalı ve `src/`, `package.json`, `index.html` dosyaları görünmeli.

## Göndermeden önce

- [ ] ZIP açıldı; proje VS Code içinde çalışıyor.
- [ ] `npm install`, `npm test`, `npm run build` komutları başarılı.
- [ ] GitHub repository public; URL farklı bir tarayıcıda açılıyor.
- [ ] Netlify sayfası açılıyor; temel CRUD işlemleri çalışıyor.
- [ ] En az 1 (en fazla 5) PNG ekran görüntüsü seçildi.
- [ ] Doğru program dönemi, ad ve soyad girildi.
- [ ] Diğer üç projenin (Backend, SQL, Mobil) dosyaları ve bağlantıları da hazır.
- [ ] Formun sonundaki **Beyan ve Onay** kutucuğu işaretlendi.

**Çok önemli:** Kullanıcının paylaştığı teslim formu yönergesine göre her katılımcının **tek gönderim hakkı** var; e-posta ile teslim kabul edilmiyor. Bu nedenle tüm projeler hazır olmadan formu göndermeyin. Dosya adlarında özel karakter ve emoji kullanmayın (WanderList dosya adları buna uygundur).

## Uygulama hakkında açıklama (isteğe bağlı)

WanderList, React ve Vite kullanılarak geliştirilen, kullanıcıların seyahatlerini, günlük gezi planlarını ve harcamalarını yönetebildiği responsive frontend uygulamasıdır. Proje; ekleme, listeleme, güncelleme ve silme (CRUD) işlemlerini, filtreleme ve aramayı, LocalStorage veri saklamayı, kişisel bütçe grafiklerini ve JSON yedeklemeyi içerir.


## Eski kartlar görünüyorsa

- Yeni ZIP'i çıkarıp **içindeki `src/` klasörünü mevcut projeyle değiştirin**. Yalnızca `index.html` dosyasını kopyalamak yeterli değil.
- Geliştirme sunucusunu durdurup yeniden `npm run dev` çalıştırın; tarayıcıyı `Ctrl + Shift + R` ile yenileyin.
- Eski demo kartlar LocalStorage'dan geliyorsa yeni kod açılışta orijinal altı örnek başlığı günceller; kişisel başlıkları korur.
- Yine eski içerik kalırsa **Ayarlar & Veriler → JSON indir** ile yedek alıp sonra **Verileri sıfırla** seçeneğini kullanın. Bu işlem kişisel verileri siler.
- Gerçek destinasyon fotoğrafları `public/photos/` klasöründeki yedi JPG dosyasından yüklenir. Bu dosyaları proje deposundan çıkarmayın.
