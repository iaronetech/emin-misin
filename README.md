# Emin misin? / Are You Sure?

Evden çıkmadan önce kontrol listelerini işaretlemeyi, saat damgalı kayıtları ve isteğe bağlı kanıt fotoğraflarını saklamayı sağlayan bir Expo SDK 58 uygulaması. Android, iOS ve web için dokuz dil ve 13 hazır senaryo içerir.

[Web demosu](https://emin-misin.netlify.app/)

## Özellikler

- Hazır veya özel senaryo seçebilir, kontrol maddelerini düzenleyebilir ve kendi maddelerini ekleyebilirsin. Kaydedilmemiş işaretler ya da fotoğraflar varsa senaryo değişimi onay ister.
- Eksik kontroller geçmişte görünür. Yalnızca eksiksiz çıkışlar günlük seriye eklenir. Hızlı mesajı gönderdikten sonra ilgili maddeyi kendin onaylarsın.
- Mobil uygulama haftalık rutinler, ilaç hatırlatmaları ve geri sayımlar için yerel bildirim kullanır. Bildirim izni yoksa geri sayım yalnızca uygulama açıkken uyarabilir. İşletim sistemi güç tasarrufu veya izinler nedeniyle teslimatı geciktirebilir.
- Ev Radarı arka plan konum izniyle çalışır. Eve girişten önceki kontroller bir sonraki çıkışa sayılmaz. Android ana ekranında, iOS ana ekranında ve kilit ekranında widget desteği vardır. Web’de widget ve Ev Radarı önizlemedir, zamanlanmış sistem bildirimi kurulmaz.
- Açık, koyu ve sistem teması ile Sakin mod desteklenir. Sakin mod kontrol listesindeki esprileri kapatır.

## Ödüllü temalar ve sesler

Ana ekranda kontrol durumu ve hava durumu kartlarının hemen altındaki **Tema ve sesler** düğmesi 12 paketi açar. Galeriye Profil → Tema ve sesler bölümünden veya eksiksiz çıkış özetinden de ulaşabilirsin. Her temanın açık ve koyu sürümü ile ayrı bir bildirim sesi vardır. İstediğin paketin sesini önceden dinleyebilirsin. Çıkış kontrolü, bildirimler ve mevcut sesler ücretsiz kalır.

| Seviye | Paketler | Paket başına tamamlanan reklam |
| --- | --- | --- |
| Standart | Lagün, Gün Batımı, Çam Ormanı, Lavanta | 1 |
| Özel | Kiraz Çiçeği, Mavi Saat, Kumullar, Mercan | 2 |
| Efsanevi | Kutup Işığı, Neon Şehir, Karlı Zirve, Kapadokya | 4 |

Her reklamı ayrı ayrı başlatırsın. Yarım kalan reklamlar sayılmaz. Paket açılınca temayı ve sesi birbirinden bağımsız seçebilirsin. Seçimlerin ve sessiz mod kendiliğinden değişmez. Her paketin ilerlemesi ve açılan paketler bu kurulumda saklanır. JSON yedeğiyle taşınmaz ve uygulama verileri silinirse kaybolur.

- Android için varsayılan `ADMOB_MODE=test` Google’ın örnek uygulama kimliğini ve `TestIds.REWARDED` birimini kullanır. Google Mobile Ads ve WAV dosyaları yeni bir yerel Android derlemesi gerektirir. Expo Go ve iOS’ta reklam girişi gizlidir. Web’de üç saniyelik bir simülasyon vardır.
- Kullanıcı reklamı başlatınca Google UMP izin durumunu kontrol eder. İzin durumu uygunsa kişiselleştirilmemiş reklam istenir. Yalnızca SDK’nın `EARNED_REWARD` olayı ödül verir. Profil → Reklam tercihleri bölümü, uygun olduğunda Google’ın formunu açar.
- `ADMOB_MODE=off` Android reklam modülünü devre dışı bırakır. Kazanılmış temalar, sesler ve klasik temaya dönüş erişilebilir kalır. İleride canlı Android derlemesi için `ADMOB_MODE=live`, `ADMOB_ANDROID_APP_ID` ve `ADMOB_ANDROID_REWARDED_ID` birlikte ayarlanmalıdır. Kimlik veya mod değiştiğinde yerel projeyi yeniden üret. Geliştirme çalıştırmalarında yalnızca test birimi kullanılır.
- Yayından önce AdMob gizlilik mesajlarını yapılandır. Android cihazda izin, iptal, çevrimdışı kullanım, ödül, yeniden açma ve bildirim kanallarını dene. Son paketteki reklam kimliği iznini ve Google Mobile Ads SDK’sının veri akışını inceleyip Play Console reklam, reklam kimliği ve veri güvenliği beyanlarını güncelle.

## Konum ve yedekler

Uygulama geçmişi ve fotoğrafları yerel olarak saklar. Hava durumu ve otomatik günlük bildirimler yeni kurulumda kapalıdır. Hava durumunu açtığında uygulama tahmin ve hava kalitesi için iki ondalığa yuvarlanmış koordinatları Open-Meteo’ya gönderir. Mevcut konum alınamazsa kayıtlı ev konumu kullanılabilir. Her ikisi de yoksa yerel tahmin gösterilmez.

JSON yedeği şifresizdir. Adını, listelerini ve geçmişini içerir. Konumlar, hızlı mesaj kişisi ve ilaç notları isteğe bağlıdır. Fotoğraflar aktarılmaz. Yedek içe aktarılmadan önce doğrulanır ve özet gösterilir. Önceki yerel duruma dönebilirsin. Dışarıdan yedek yükledikten sonra hava durumu ve Ev Radarı için yeniden etkinleştirme gerekir. Geçmişi temizlemek, kanıtları, son park konumunu ve geri dönüş kopyasını da siler.

## Google Play için gizlilik metni

Profil → Gizlilik politikası bölümünde Türkçe veya İngilizce metin çevrimdışı okunabilir. Diğer uygulama dillerinde İngilizce gösterilir. `npm run build:web` aynı metinden bağımsız, iki dilli `dist/gizlilik.html` dosyasını üretir. Metin ve destek adresi `src/i18n/privacyPolicy.json` içindedir. Yerel derleme bu sayfayı internete yayımlamaz. Play Console’a eklemeden önce geliştirici bilgilerini, son Android sürümündeki veri akışlarını ve sayfanın herkese açık HTTPS adresinden ulaşılabildiğini doğrula.

Ev Radarı etkinleştirilirken ve ev konumu kaydedilirken mobil uygulama sistem izinlerinden önce arka plan konumu açıklamasını gösterir. Yarıçap değişikliği ve başarısız geri yüklemeden sonra yeniden başlatma yalnızca mevcut izinleri kontrol eder. Gerçek Android cihazda vazgeçme, izin reddi, bölgeden çıkış ve eve dönüş adımlarını test et.

## Geliştirme ve test

Node.js 24 ve npm kullanılır. Mobil bildirim, widget ve arka plan konumu için yerel derleme gerekir.

```bash
npm ci
npm run web
```

```bash
npm run typecheck
npm run lint
npm test
npm run build:web
npx playwright install chromium
npm run test:web
```

Tarayıcı testleri `dist/` çıktısını Playwright ile çalıştırır. Harici ağ trafiği kapalıdır ve hava yanıtları kontrollüdür. Sistemdeki Chromium’u kullanmak için `CHROMIUM_PATH` ortam değişkenini ayarlayabilirsin.

Android için JDK 17 ve Android SDK gerekir. `npx expo run:android` yerel geliştirme derlemesini başlatır. `.github/workflows/quality.yml` pull request ve main güncellemelerinde testleri çalıştırır, arm64 Android debug APK derler ve APK manifestinde otomatik yedeklemeyi denetler.

Fiziksel cihaz testlerinde izin reddini, kilitli ekran bildirimlerini, uygulama yeniden açıldığında ilaç saatini, arka arkaya iki ev çıkışını, kamerayı ve widget güncellemesini kontrol et. Bu davranışların bir kısmı otomatik testlerde cihaz arayüzleri taklit edilerek sınanır.

### Bağımsız Android test APK’sı

Temiz bir çalışma kopyasında, Android yerel projesi üretilmeden önce aşağıdaki değişkenleri ayarla. Test sürümü `com.eminmisin.app.preview` kimliğini ve `eminmisintest` bağlantı şemasını kullanır. Mağaza sürümüyle kayıt veya reklam ilerlemesi paylaşmaz. Canlı reklam kimlikleri bu sürümde kabul edilmez.

```bash
export EMIN_ANDROID_PREVIEW=1 ADMOB_MODE=test NODE_ENV=production
npx expo prebuild --platform android --no-install
cd android
bash gradlew :app:assembleRelease -PreactNativeArchitectures=arm64-v8a,armeabi-v7a
```

Çıktı `android/app/build/outputs/apk/release/app-release.apk` içinde oluşur. JavaScript paketi uygulamaya gömülür. Expo şablonunun varsayılan imzasını paylaşmadan önce özel bir test imzasıyla değiştir. Mevcut test kurulumunu güncellemek için aynı test anahtarını kullan. İmzalama anahtarını ve parolayı kaynak kodun dışında sakla. Bu APK yalnızca cihaz testi içindir.
