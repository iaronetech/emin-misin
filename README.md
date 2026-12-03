# Emin misin? / Are You Sure?

Evden çıkmadan önce tek dokunuşla kontrol yapmanı, saat damgalı ve isteğe bağlı fotoğraf kanıtlı kayıtlarla içinin rahat etmesini sağlayan **local-first**, çift dilli (**TR / EN**) React Native (Expo) + Web uygulaması.

**Canlı Demo:** https://emin-misin.netlify.app/

## Özellikler

- **Çıkış Kontrol Listeleri & Senaryolar:** Günlük Çıkış, İş/Okul, Tatil, Gece ve kendi oluşturabileceğin özel senaryolar.
- **Özelleştirilebilir Varsayılan & Opsiyonel Maddeler:** Varsayılan maddeleri tek dokunuşla açıp kapatabilir; su içme, diş fırçalama, ilaç, çiçek sulama, evcil hayvan besleme gibi 16 hazır opsiyonel kontrolden seçebilir veya kendi maddeni ekleyebilirsin.
- **Akıllı Hava Durumu Önerileri (Open-Meteo):** API anahtarı gerektirmeyen canlı hava tahminiyle yağış, akşam soğuğu, rüzgar ve güneş durumuna göre otomatik hatırlatma kartları.
- **Anne Sözü & Troll Atasözü Bildirimleri:** O gün uygulamaya girmediysen ve hava yağmurlu/soğuksa anne sözü veya troll atasözüyle bildirim planlar; kontrol yapınca otomatik yarına erteler.
- **Gerçek Hayat Bildirim Sesleri:** Gerçek kaydedilmiş kapı kilidi, kedi miyavı, anahtar şıngırtısı, kapı tıklatma, yağmur sesi ve akustik çan efektleri + kontrol tiklerinde akıllı ses efekti.
- **Ev Radarı & Rutinler:** Konum tabanlı çıkış hatırlatması / iç rahatlatma ve haftalık saatli bildirim rutinleri.
- **Kilit & Ana Ekran Widget'ı:** iOS ve Android için `expo-widgets` tabanlı anlık kontrol durumu widget'ı.
- **Cihazda Gizlilik:** Hesap, bulut veya reklam yok; kayıtlar ve fotoğraf kanıtları cihazında saklanır. Hava durumu için Open-Meteo'ya yalnızca yaklaşık (~1 km) konum gönderilir.

## Geliştirme

```bash
npm install
npm run web        # Expo Web geliştirme sunucusu
npm run typecheck  # TypeScript kontrolü
npm test           # Birim testleri (Node test runner)
npm run build:web  # Netlify için statik web derlemesi (dist/)
```
