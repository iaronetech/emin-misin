import type {
  ChecklistItem,
  OptionalCatalogItem,
  Scenario,
} from '../types/models';

/**
 * Curated optional daily care, pet/plant, home-care, and bag-prep checks.
 * Users can toggle any item ON/OFF in 1 tap per scenario, or add their own custom toggles.
 */
export const BUILT_IN_OPTIONAL_CATALOG: OptionalCatalogItem[] = [
  // 1. Self-care & Health (Kişisel Bakım & Sağlık)
  {
    id: 'opt-brush-teeth',
    category: 'self-care',
    title: 'Dişlerini fırçaladın mı?',
    titleEn: 'Did you brush your teeth?',
    subtitle: 'Ferah bir nefes, taze bir başlangıç.',
    subtitleEn: 'A fresh start to your day.',
    pastLabel: 'Dişler fırçalandı',
    pastLabelEn: 'Teeth brushed',
    icon: 'sparkles-outline',
    isCritical: false,
  },
  {
    id: 'opt-drink-water',
    category: 'self-care',
    title: 'Bugün su içtin mi?',
    titleEn: 'Did you drink water today?',
    subtitle: 'Bir bardak su bile enerjini değiştirir.',
    subtitleEn: 'Even one glass boosts your energy.',
    pastLabel: 'Su içildi',
    pastLabelEn: 'Drank water',
    icon: 'water-outline',
    isCritical: false,
  },
  {
    id: 'opt-medications',
    category: 'self-care',
    title: 'İlacını içtin mi?',
    titleEn: 'Did you take your medicine?',
    subtitle: 'İstersen saatlik veya belirli saatlere hatırlatma kur.',
    subtitleEn: 'Set hourly or daily reminders so you never miss a dose.',
    pastLabel: 'İlaç içildi',
    pastLabelEn: 'Medicine taken',
    icon: 'medkit-outline',
    isCritical: true,
    supportsReminder: true,
  },
  {
    id: 'opt-skincare-spf',
    category: 'self-care',
    title: 'Güneş kremi / cilt bakımını yaptın mı?',
    titleEn: 'Did you apply sunscreen / skincare?',
    subtitle: 'Kendine 30 saniyelik küçük bir özen.',
    subtitleEn: 'Thirty seconds of care for yourself.',
    pastLabel: 'Cilt bakımı yapıldı',
    pastLabelEn: 'Skincare applied',
    icon: 'sunny-outline',
    isCritical: false,
  },
  {
    id: 'opt-breakfast-snack',
    category: 'self-care',
    title: 'Kahvaltı yaptın mı / atıştırmalık aldın mı?',
    titleEn: 'Had breakfast or packed a snack?',
    subtitle: 'Aç karnına günü zorlama.',
    subtitleEn: "Don't start your day running on empty.",
    pastLabel: 'Kahvaltı / atıştırmalık tamam',
    pastLabelEn: 'Breakfast / snack ready',
    icon: 'cafe-outline',
    isCritical: false,
  },

  // 2. Pets & Plants (Evcil Hayvan & Bitkiler)
  {
    id: 'opt-feed-pets',
    category: 'pets-plants',
    title: 'Hayvanlarını besledin mi?',
    titleEn: 'Did you feed your pets today?',
    subtitle: 'Mama ve taze su kaplarını kontrol et.',
    subtitleEn: 'Check their food and fresh water bowls.',
    pastLabel: 'Evcil hayvanlar beslendi',
    pastLabelEn: 'Pets fed & watered',
    icon: 'paw-outline',
    isCritical: true,
  },
  {
    id: 'opt-water-plants',
    category: 'pets-plants',
    title: 'Çiçeklerini suladın mı?',
    titleEn: 'Did you water your plants?',
    subtitle: 'Evindeki yeşiller biraz ilgi ister.',
    subtitleEn: 'Your plants will thank you.',
    pastLabel: 'Çiçekler sulandı',
    pastLabelEn: 'Plants watered',
    icon: 'flower-outline',
    isCritical: false,
  },
  {
    id: 'opt-pet-safety',
    category: 'pets-plants',
    title: 'Pencere / balkon evcil dostun için güvenli mi?',
    titleEn: 'Windows & balcony safe for your pet?',
    subtitle: 'Minik dostun evde tamamen güvende.',
    subtitleEn: 'Make sure your pet is completely safe indoors.',
    pastLabel: 'Evcil dost güvenliği kontrol edildi',
    pastLabelEn: 'Pet safety checked',
    icon: 'heart-outline',
    isCritical: true,
  },

  // 3. Home Care & Calm (Ev Düzeni & Güvenlik)
  {
    id: 'opt-take-trash',
    category: 'home-care',
    title: 'Çöpü dışarı çıkaracak mısın?',
    titleEn: 'Need to take out the trash?',
    subtitle: 'Eve dönünce ferah bir ortam seni karşılasın.',
    subtitleEn: 'Come back home to a fresh space.',
    pastLabel: 'Çöp çıkarıldı',
    pastLabelEn: 'Trash taken out',
    icon: 'trash-outline',
    isCritical: false,
  },
  {
    id: 'opt-unplug-iron',
    category: 'home-safety',
    title: 'Ütü / kahve makinesi / küçük aletler prizden çekili mi?',
    titleEn: 'Iron / coffee maker / small appliances unplugged?',
    subtitle: 'En çok akla takılan o soru artık kapandı.',
    subtitleEn: 'Silence the #1 worry before leaving.',
    pastLabel: 'Küçük ev aletleri prizden çekildi',
    pastLabelEn: 'Small appliances unplugged',
    icon: 'flash-outline',
    isCritical: true,
  },
  {
    id: 'opt-windows-balcony',
    category: 'home-safety',
    title: 'Pencereleri ve balkon kapısını kapattın mı?',
    titleEn: 'Did you close the windows & balcony?',
    subtitle: 'Ani yağmur ve rüzgara karşı kafan rahat.',
    subtitleEn: 'Peace of mind against sudden wind or rain.',
    pastLabel: 'Pencereler ve balkon kapatıldı',
    pastLabelEn: 'Windows & balcony closed',
    icon: 'shield-checkmark-outline',
    isCritical: true,
  },
  {
    id: 'opt-appliances-off',
    category: 'home-care',
    title: 'Çamaşır / bulaşık makinesini kontrol ettin mi?',
    titleEn: 'Checked washer / dishwasher?',
    subtitle: 'Evde yokken su veya elektrik sürprizi olmasın.',
    subtitleEn: 'No water or power surprises while you are out.',
    pastLabel: 'Makineler kontrol edildi',
    pastLabelEn: 'Washer / dishwasher checked',
    icon: 'home-outline',
    isCritical: true,
    supportsCountdown: true,
  },

  // 4. Bag & Daily Prep (Çanta & Gün İçi Hazırlık)
  {
    id: 'opt-powerbank-cable',
    category: 'bag-prep',
    title: 'Şarj kablon / powerbank çantada mı?',
    titleEn: 'Charger cable / powerbank packed?',
    subtitle: 'Dışarıda %3 şarj paniği yaşama.',
    subtitleEn: 'Avoid the 3% battery panic outside.',
    pastLabel: 'Şarj / powerbank alındı',
    pastLabelEn: 'Charger / powerbank packed',
    icon: 'battery-charging-outline',
    isCritical: false,
  },
  {
    id: 'opt-headphones',
    category: 'bag-prep',
    title: 'Kulaklığını aldın mı?',
    titleEn: 'Did you grab your headphones?',
    subtitle: 'Yolculuk müzik ve podcast ile daha keyifli.',
    subtitleEn: 'Make your commute sound better.',
    pastLabel: 'Kulaklık alındı',
    pastLabelEn: 'Headphones taken',
    icon: 'headset-outline',
    isCritical: false,
  },
  {
    id: 'opt-glasses-lens',
    category: 'bag-prep',
    title: 'Gözlüğün / güneş gözlüğün yanında mı?',
    titleEn: 'Do you have your glasses / sunglasses?',
    subtitle: 'Günü net ve rahat gör.',
    subtitleEn: 'See the day clearly and comfortably.',
    pastLabel: 'Gözlük alındı',
    pastLabelEn: 'Glasses taken',
    icon: 'glasses-outline',
    isCritical: false,
  },
  {
    id: 'opt-bottle-tote',
    category: 'bag-prep',
    title: 'Mataranı / bez çantanı aldın mı?',
    titleEn: 'Water bottle / tote bag packed?',
    subtitle: 'Hem doğa hem bütçen kazanır.',
    subtitleEn: 'Good for both the planet and your wallet.',
    pastLabel: 'Matara / bez çanta alındı',
    pastLabelEn: 'Bottle / tote packed',
    icon: 'bag-handle-outline',
    isCritical: false,
  },
  {
    id: 'opt-package-return',
    category: 'bag-prep',
    title: 'Kargo / iade paketi / emanet eşya yanında mı?',
    titleEn: 'Got your parcel, return, or borrowed item?',
    subtitle: 'Kapının önünde üç gündür seni bekleyen o paket.',
    subtitleEn: 'That return package has been staring at you all week.',
    pastLabel: 'Kargo / emanet alındı',
    pastLabelEn: 'Parcel / item taken',
    icon: 'cube-outline',
    isCritical: false,
  },
  {
    id: 'opt-lunchbox-thermos',
    category: 'bag-prep',
    title: 'Yemek kabı / termosunu aldın mı?',
    titleEn: 'Did you grab your lunchbox / thermos?',
    subtitle: 'Tezgâhta kalan öğle yemeği akşam sana küser.',
    subtitleEn: 'Lunch left on the counter never forgives you.',
    pastLabel: 'Yemek kabı / termos alındı',
    pastLabelEn: 'Lunchbox / thermos taken',
    icon: 'restaurant-outline',
    isCritical: false,
  },
  {
    id: 'opt-tissues-wipes',
    category: 'bag-prep',
    title: 'Peçete / ıslak mendil çantada mı?',
    titleEn: 'Tissues & wet wipes in your bag?',
    subtitle: 'Lazım olunca asla bulunmayan o kutsal ikili.',
    subtitleEn: 'Always missing at the exact moment you need them.',
    pastLabel: 'Peçete / mendil tamam',
    pastLabelEn: 'Tissues & wipes packed',
    icon: 'sparkles-outline',
    isCritical: false,
  },
  {
    id: 'opt-watch-earbuds-charge',
    category: 'night',
    title: 'Akıllı saat / kulaklık şarjı dolu mu?',
    titleEn: 'Watch & earbuds charged up?',
    subtitle: 'Saat bilekte sadece aksesuar olarak durmasın.',
    subtitleEn: 'A dead smartwatch is just a fancy bracelet.',
    pastLabel: 'Saat / kulaklık şarjı tamam',
    pastLabelEn: 'Watch & earbuds charged',
    icon: 'watch-outline',
    isCritical: false,
  },

  // Extra Self-care items (Kişisel Bakım)
  {
    id: 'opt-perfume-deo',
    category: 'self-care',
    title: 'Parfüm / deodorant sıktın mı?',
    titleEn: 'Perfume / deodorant on?',
    subtitle: 'Asansördeki herkes adına teşekkürler.',
    subtitleEn: 'Everyone in the elevator thanks you.',
    pastLabel: 'Parfüm / deodorant tamam',
    pastLabelEn: 'Perfume / deodorant on',
    icon: 'sparkles-outline',
    isCritical: false,
  },
  {
    id: 'opt-mirror-check',
    category: 'self-care',
    title: 'Aynada son bir bakış attın mı?',
    titleEn: 'Did a quick mirror check?',
    subtitle: 'Yaka düzgün, saç yerinde — sokağa hazırsın.',
    subtitleEn: 'Collar straight, hair cooperating — good to go.',
    pastLabel: 'Ayna kontrolü yapıldı',
    pastLabelEn: 'Mirror check done',
    icon: 'happy-outline',
    isCritical: false,
  },
  {
    id: 'opt-contacts-drops',
    category: 'self-care',
    title: 'Lens solüsyonu / göz damlası yanında mı?',
    titleEn: 'Contact solution / eye drops packed?',
    subtitle: 'Akşam gözler kuruyunca hayat kurtarır.',
    subtitleEn: 'Lifesaver when your eyes dry out later.',
    pastLabel: 'Lens / göz damlası alındı',
    pastLabelEn: 'Contact care packed',
    icon: 'eye-outline',
    isCritical: true,
  },

  // Extra Home Care & Security items (Ev Düzeni & Güvenlik)
  {
    id: 'opt-lights-tv',
    category: 'home-care',
    title: 'Işıklar ve TV kapalı mı?',
    titleEn: 'Lights and TV turned off?',
    subtitle: 'Boş koltuk dizi izlemiyor, kapatabilirsin.',
    subtitleEn: 'The empty sofa is not watching that show.',
    pastLabel: 'Işıklar ve TV kapatıldı',
    pastLabelEn: 'Lights & TV turned off',
    icon: 'bulb-outline',
    isCritical: false,
  },
  {
    id: 'opt-heater-combi',
    category: 'home-safety',
    title: 'Kombi / ısıtıcı ayarı tamam mı?',
    titleEn: 'Heater / thermostat set properly?',
    subtitle: 'Boş evi sauna yapıp faturaya sponsor olma.',
    subtitleEn: 'No need to heat an empty apartment like a sauna.',
    pastLabel: 'Kombi / ısıtıcı kontrol edildi',
    pastLabelEn: 'Heater / thermostat checked',
    icon: 'thermometer-outline',
    isCritical: true,
  },
  {
    id: 'opt-fridge-door',
    category: 'home-care',
    title: 'Buzdolabı kapağı tam kapandı mı?',
    titleEn: 'Is the fridge door shut tight?',
    subtitle: 'Akşam eve dönünce süt yoğurda terfi etmesin.',
    subtitleEn: 'Keep tonight’s milk from evolving into yogurt.',
    pastLabel: 'Buzdolabı kapağı kontrol edildi',
    pastLabelEn: 'Fridge door checked',
    icon: 'snow-outline',
    isCritical: true,
  },
  {
    id: 'opt-balcony-laundry',
    category: 'home-care',
    title: 'Balkondaki çamaşır / eşyalar güvende mi?',
    titleEn: 'Balcony laundry & items secure?',
    subtitle: 'Alt komşunun balkonundan tişört toplama.',
    subtitleEn: 'Do not send your favorite shirt flying downstairs.',
    pastLabel: 'Balkon eşyaları kontrol edildi',
    pastLabelEn: 'Balcony items secured',
    icon: 'shirt-outline',
    isCritical: false,
  },
  {
    id: 'opt-gas-valve',
    category: 'home-safety',
    title: 'Doğalgaz vanası / şofben kapalı mı?',
    titleEn: 'Gas valve / water heater shut off?',
    subtitle: 'Uzun çıkışlar için en kafa rahatlatan kontrol.',
    subtitleEn: 'Total peace of mind before heading away.',
    pastLabel: 'Doğalgaz vanası kontrol edildi',
    pastLabelEn: 'Gas valve checked',
    icon: 'flame-outline',
    isCritical: true,
  },
  {
    id: 'opt-home-alarm',
    category: 'home-safety',
    title: 'Ev alarmı / güvenlik kamerası aktif mi?',
    titleEn: 'Home alarm / security camera armed?',
    subtitle: 'Sen çıkınca evin güvenlik müdürü mesaiye başlasın.',
    subtitleEn: 'Let your home’s security chief clock in.',
    pastLabel: 'Alarm / kamera aktifleştirildi',
    pastLabelEn: 'Alarm / camera armed',
    icon: 'videocam-outline',
    isCritical: true,
  },

  // 5. Transport & Car (Ulaşım & Araba)
  {
    id: 'opt-car-parked-location',
    category: 'transport',
    title: 'Arabayı park ettiğin yeri hatırlıyor musun?',
    titleEn: 'Remember where you parked?',
    subtitle: 'İşaretlediğin an park konumun otomatik kaydedilir.',
    subtitleEn: 'Saves your exact GPS parking spot as soon as you check it.',
    pastLabel: 'Park konumu kaydedildi',
    pastLabelEn: 'Parking spot saved',
    icon: 'location-outline',
    isCritical: false,
    capturesLocation: true,
  },
  {
    id: 'opt-transit-card',
    category: 'transport',
    title: 'Ulaşım kartın (İstanbulkart vb.) yanında mı?',
    titleEn: 'Got your transit card?',
    subtitle: 'Turnikede kırmızı ışık ve gergin sessizlik olmasın.',
    subtitleEn: 'Skip the awkward red-beep freeze at the turnstile.',
    pastLabel: 'Ulaşım kartı alındı',
    pastLabelEn: 'Transit card taken',
    icon: 'bus-outline',
    isCritical: false,
  },
  {
    id: 'opt-car-keys-docs',
    category: 'transport',
    title: 'Araba anahtarı / ehliyet / ruhsat yanında mı?',
    titleEn: 'Car keys, license & registration?',
    subtitle: 'Otoparka inip arabaya boş ellerle bakış atma.',
    subtitleEn: 'Avoid walking to the garage only to stare at a locked car.',
    pastLabel: 'Araba anahtarı ve belgeler alındı',
    pastLabelEn: 'Car keys & docs taken',
    icon: 'car-outline',
    isCritical: true,
  },
  {
    id: 'opt-car-lights-park',
    category: 'transport',
    title: 'Arabanın farları, camları ve el freni tamam mı?',
    titleEn: 'Car headlights, windows & handbrake?',
    subtitle: 'Sabah akü bitmiş sürpriziyle güne başlama.',
    subtitleEn: 'Skip the dead-battery surprise tomorrow morning.',
    pastLabel: 'Araç park kontrolü yapıldı',
    pastLabelEn: 'Car park check done',
    icon: 'car-outline',
    isCritical: true,
  },
  {
    id: 'opt-car-fuel-charge',
    category: 'transport',
    title: 'Yakıt / araç şarjı yeterli mi?',
    titleEn: 'Enough fuel or EV charge?',
    subtitle: 'Yolda “bir sonraki istasyona yeter” kumarı oynama.',
    subtitleEn: 'Do not gamble on reaching the next station on fumes.',
    pastLabel: 'Yakıt / şarj kontrol edildi',
    pastLabelEn: 'Fuel / charge checked',
    icon: 'flash-outline',
    isCritical: true,
  },

  // 6. Night / Bedtime (Gece)
  {
    id: 'opt-morning-alarm',
    category: 'night',
    title: 'Sabah alarmı kurulu mu?',
    titleEn: 'Morning alarm set (and volume up)?',
    subtitle: '09:47’de uyanıp tavana bakmamak için.',
    subtitleEn: 'Avoid waking up at 9:47 AM staring at the ceiling.',
    pastLabel: 'Sabah alarmı kuruldu',
    pastLabelEn: 'Morning alarm set',
    icon: 'alarm-outline',
    isCritical: true,
  },
  {
    id: 'opt-phone-charging',
    category: 'night',
    title: 'Telefon şarja takılı mı?',
    titleEn: 'Phone plugged in to charge?',
    subtitle: 'Sabah %4 şarjla güne başlamak ağır spordur.',
    subtitleEn: 'Starting the morning at 4% battery is an extreme sport.',
    pastLabel: 'Telefon şarja takıldı',
    pastLabelEn: 'Phone charging',
    icon: 'battery-charging-outline',
    isCritical: false,
  },

  // 7. Sport, Pets & Family (Spor & Aile)
  {
    id: 'opt-gym-bag',
    category: 'sport-family',
    title: 'Spor çantası (havlu, yedek tişört, ayakkabı) tam mı?',
    titleEn: 'Gym bag (towel, shirt, shoes) ready?',
    subtitle: 'Salona gidip spor ayakkabısız kalmak büyük dram.',
    subtitleEn: 'Showing up at the gym without sneakers is pure tragedy.',
    pastLabel: 'Spor çantası hazır',
    pastLabelEn: 'Gym bag ready',
    icon: 'fitness-outline',
    isCritical: false,
  },
  {
    id: 'opt-pet-walk-kit',
    category: 'pets-plants',
    title: 'Kedi kumu / köpek tasması ve poşeti hazır mı?',
    titleEn: 'Litter box / leash & poop bags ready?',
    subtitle: 'Parkta poşetsiz yakalanmak istemezsin.',
    subtitleEn: 'Nobody wants to be caught bagless at the park.',
    pastLabel: 'Evcil dost malzemeleri tamam',
    pastLabelEn: 'Pet walk & care ready',
    icon: 'paw-outline',
    isCritical: false,
  },
  {
    id: 'opt-kids-baby-bag',
    category: 'sport-family',
    title: 'Bebek / çocuk çantası (bez, yedek kıyafet, suluk) tam mı?',
    titleEn: 'Kids / diaper bag packed?',
    subtitle: 'Eksik tek parça, Murphy Kanunu gereği ilk lazım olandır.',
    subtitleEn: 'Whatever you forget is guaranteed to be needed in 5 minutes.',
    pastLabel: 'Çocuk / bebek çantası tamam',
    pastLabelEn: 'Kids / baby bag ready',
    icon: 'heart-outline',
    isCritical: true,
  },

  // 8. Social, City & Etiquette (Şehir & Görgü — Cross-cultural)
  {
    id: 'opt-clean-socks',
    category: 'social-etiquette',
    title: 'Çorabın temiz ve deliksiz mi?',
    titleEn: 'Socks clean and hole-free?',
    subtitle: 'Misafirlikte ayakkabı çıkarınca gelen o soğuk ter olmasın.',
    subtitleEn: 'Zero panic if you have to take your shoes off indoors.',
    pastLabel: 'Çorap kontrolü tamam',
    pastLabelEn: 'Socks checked',
    icon: 'shirt-outline',
    isCritical: false,
  },
  {
    id: 'opt-check-in-message',
    category: 'social-etiquette',
    title: 'Sevdiklerine "çıktım / vardım" mesajı attın mı?',
    titleEn: 'Texted loved ones you left / arrived?',
    subtitle: 'Tek tıkla hazır mesajı WhatsApp veya SMS ile gönder.',
    subtitleEn: 'Send a 1-tap check-in text via WhatsApp or SMS.',
    pastLabel: 'Haber verildi',
    pastLabelEn: 'Check-in message sent',
    icon: 'chatbubble-ellipses-outline',
    isCritical: false,
    supportsQuickMessage: true,
  },
  {
    id: 'opt-handkerchief-towel',
    category: 'bag-prep',
    title: 'El mendilin / küçük havlun çantada mı?',
    titleEn: 'Handkerchief / pocket towel packed?',
    subtitle: 'Kurutma makinesi olmayan lavabolarda hayat kurtarır.',
    subtitleEn: 'A Japanese everyday essential when restrooms lack dryers.',
    pastLabel: 'El mendili alındı',
    pastLabelEn: 'Pocket towel taken',
    icon: 'sparkles-outline',
    isCritical: false,
  },
  {
    id: 'opt-clothes-zipper-lint',
    category: 'social-etiquette',
    title: 'Kıyafetinde tüy, leke veya açık fermuar var mı?',
    titleEn: 'Clothes lint-free, clean & zipped up?',
    subtitle: 'Kapı önü son bakış: fermuar kapalı, üst baş jilet gibi.',
    subtitleEn: 'Quick doorway scan — zipped, neat, and stain-free.',
    pastLabel: 'Üst baş kontrol edildi',
    pastLabelEn: 'Outfit checked',
    icon: 'shirt-outline',
    isCritical: false,
  },
  {
    id: 'opt-mask-sanitizer',
    category: 'self-care',
    title: 'Yedek maske / el dezenfektanı çantada mı?',
    titleEn: 'Spare mask / hand sanitizer packed?',
    subtitle: 'Kalabalık metroda ve dışarıda içini ferah tutar.',
    subtitleEn: 'Peace of mind for crowded transit and busy places.',
    pastLabel: 'Maske / dezenfektan alındı',
    pastLabelEn: 'Mask / sanitizer packed',
    icon: 'medkit-outline',
    isCritical: false,
  },
  {
    id: 'opt-bag-zippers-closed',
    category: 'bag-prep',
    title: 'Çantanın fermuarları tamamen kapalı mı?',
    titleEn: 'Are all bag zippers closed tight?',
    subtitle: 'Kalabalıkta sırt çantan açık davetiyeye dönmesin.',
    subtitleEn: 'Keep city crowds out of your open backpack pockets.',
    pastLabel: 'Çanta fermuarları kapatıldı',
    pastLabelEn: 'Bag zippers secured',
    icon: 'bag-handle-outline',
    isCritical: true,
  },
  {
    id: 'opt-lucky-charm-accessories',
    category: 'social-etiquette',
    title: 'Yüzük, saat veya uğurlu eşyan yanında mı?',
    titleEn: 'Ring, watch, or lucky charm on?',
    subtitle: 'Lavabo kenarında unutulan yüzük draması yaşanmasın.',
    subtitleEn: 'Make sure your favorite pieces came along.',
    pastLabel: 'Aksesuarlar kontrol edildi',
    pastLabelEn: 'Accessories checked',
    icon: 'watch-outline',
    isCritical: false,
  },
  {
    id: 'opt-morning-prayer-intention',
    category: 'social-etiquette',
    title: 'Evden çıkarken duanı / iyi niyetini ettin mi?',
    titleEn: 'Said your morning prayer / good intention?',
    subtitle: 'Güne huzurlu ve gönül rahatlığıyla başlamak için.',
    subtitleEn: 'A calm mindful pause before stepping into the day.',
    pastLabel: 'İyi niyet / dua edildi',
    pastLabelEn: 'Morning intention set',
    icon: 'heart-outline',
    isCritical: false,
  },

  // Extra Home Safety & Care items (Cross-cultural: Japan, Germany, US, Turkey)
  {
    id: 'opt-kettle-teapot',
    category: 'home-safety',
    title: 'Çaydanlık / kettle kapalı mı?',
    titleEn: 'Kettle / teapot turned off?',
    subtitle: 'Su kaynayıp mutfağı buhar banyosuna çevirmesin.',
    subtitleEn: 'No kitchen steam-room surprises while you are away.',
    pastLabel: 'Çaydanlık / kettle kontrol edildi',
    pastLabelEn: 'Kettle checked',
    icon: 'cafe-outline',
    isCritical: true,
    supportsCountdown: true,
  },
  {
    id: 'opt-airfryer-toaster',
    category: 'home-safety',
    title: 'Airfryer / tost makinesi / pirinç pişirici kapalı mı?',
    titleEn: 'Airfryer / toaster / rice cooker off?',
    subtitle: 'Tezgâhtaki gizli kahramanlar da seninle dinlensin.',
    subtitleEn: 'Let your countertop gadgets take a break too.',
    pastLabel: 'Mutfak cihazları kapatıldı',
    pastLabelEn: 'Kitchen gadgets off',
    icon: 'flash-outline',
    isCritical: true,
    supportsCountdown: true,
  },
  {
    id: 'opt-recycling-day',
    category: 'home-care',
    title: 'Çöp ayrıştırma günü mü? (Cam / plastik / kâğıt)',
    titleEn: 'Is it recycling pickup day?',
    subtitle: 'Ayrıştırma gününü kaçırınca kutular evde bir hafta oturuyor.',
    subtitleEn: 'Miss pickup morning and the bins stay all week.',
    pastLabel: 'Geri dönüşüm kontrol edildi',
    pastLabelEn: 'Recycling checked',
    icon: 'leaf-outline',
    isCritical: false,
  },
  {
    id: 'opt-stosslueften-window',
    category: 'home-safety',
    title: 'Havalandırma sonrası pencereyi kapattın mı?',
    titleEn: 'Closed the window after airing out?',
    subtitle: 'Beş dakika havalandıralım deyip akşama kadar açık unutma.',
    subtitleEn: '“Just five minutes of fresh air” — make sure you shut it back.',
    pastLabel: 'Havalandırma penceresi kapatıldı',
    pastLabelEn: 'Airing window closed',
    icon: 'cloudy-outline',
    isCritical: true,
  },
  {
    id: 'opt-garage-garden-gate',
    category: 'home-safety',
    title: 'Garaj / bahçe kapısı kapalı mı?',
    titleEn: 'Is the garage / garden gate closed?',
    subtitle: 'Yolda en çok akla takılan o kapıyı şimdiden mühürle.',
    subtitleEn: 'Silence the classic “did I close the garage?” spiral.',
    pastLabel: 'Garaj / bahçe kapısı kapatıldı',
    pastLabelEn: 'Garage / gate closed',
    icon: 'home-outline',
    isCritical: true,
  },
  {
    id: 'opt-garden-faucet',
    category: 'home-safety',
    title: 'Balkon / bahçe musluğu kapalı mı?',
    titleEn: 'Balcony / garden faucet turned off?',
    subtitle: 'Hortum sızdırıp bahçeyi gölete çevirmesin.',
    subtitleEn: 'No surprise backyard puddle waiting tonight.',
    pastLabel: 'Balkon / bahçe musluğu kapalı',
    pastLabelEn: 'Outdoor faucet off',
    icon: 'water-outline',
    isCritical: true,
  },
  {
    id: 'opt-courier-neighbor-code',
    category: 'home-care',
    title: 'Kurye / kargo için kapı kodu veya komşuya haber tamam mı?',
    titleEn: 'Delivery code / neighbor note set?',
    subtitle: 'Kurye “evde yoktunuz” mesajı atıp gitmesin.',
    subtitleEn: 'Skip the dreaded “missed delivery” door slip.',
    pastLabel: 'Kargo / kurye planı tamam',
    pastLabelEn: 'Delivery plan ready',
    icon: 'cube-outline',
    isCritical: false,
  },
  {
    id: 'opt-spare-key-safe',
    category: 'home-safety',
    title: 'Yedek anahtarın güvende mi?',
    titleEn: 'Is your spare key in a safe spot?',
    subtitle: 'Paspas altı artık tüm filmlerde ifşa oldu.',
    subtitleEn: 'Under the doormat stopped being a secret in 1994.',
    pastLabel: 'Yedek anahtar kontrol edildi',
    pastLabelEn: 'Spare key checked',
    icon: 'key-outline',
    isCritical: true,
  },

  // Extra Bag & Transport items
  {
    id: 'opt-cash-pocket',
    category: 'bag-prep',
    title: 'Cebinde biraz nakit para var mı?',
    titleEn: 'Got a little emergency cash?',
    subtitle: '“POS cihazı çekmiyor” cümlesine karşı sigortan.',
    subtitleEn: 'Your shield against every “Cash Only” sign.',
    pastLabel: 'Nakit para alındı',
    pastLabelEn: 'Backup cash packed',
    icon: 'cash-outline',
    isCritical: false,
  },
  {
    id: 'opt-mailbox-entry-card',
    category: 'bag-prep',
    title: 'Posta kutusu / apartman giriş kartı yanında mı?',
    titleEn: 'Mailbox key / building fob with you?',
    subtitle: 'Bina kapısında komşu bekleyen nöbetçi olma.',
    subtitleEn: 'Avoid waiting outside the lobby for someone to buzz in.',
    pastLabel: 'Apartman / posta anahtarı alındı',
    pastLabelEn: 'Building fob packed',
    icon: 'mail-outline',
    isCritical: false,
  },
  {
    id: 'opt-bike-lock-helmet',
    category: 'transport',
    title: 'Bisiklet kilidi, ışığı ve kaskı yanında mı?',
    titleEn: 'Bike lock, lights & helmet ready?',
    subtitle: 'Güvenli sürüş, kafası rahat park.',
    subtitleEn: 'Safe ride out, worry-free lockup when you arrive.',
    pastLabel: 'Bisiklet ekipmanı tamam',
    pastLabelEn: 'Bike gear ready',
    icon: 'bicycle-outline',
    isCritical: true,
  },

  // 9. Travel & Outdoors (Seyahat & Doğa)
  {
    id: 'opt-winter-gloves-reflector',
    category: 'travel-outdoors',
    title: 'Bere, eldiven veya reflektör yanında mı?',
    titleEn: 'Beanie, gloves, or reflector packed?',
    subtitle: 'Akşam ayazında ve karanlıkta görünür ve sıcak kal.',
    subtitleEn: 'Nordic winter wisdom: stay warm and stay visible.',
    pastLabel: 'Kış ekipmanı alındı',
    pastLabelEn: 'Winter gear packed',
    icon: 'snow-outline',
    isCritical: false,
  },
  {
    id: 'opt-mosquito-fan-hat',
    category: 'travel-outdoors',
    title: 'Sinek kovucu / yelpaze / şapka yanında mı?',
    titleEn: 'Bug spray / fan / sun hat packed?',
    subtitle: 'Yaz akşamı sivrisineklere açık büfe olma.',
    subtitleEn: 'Do not become an all-you-can-eat buffet tonight.',
    pastLabel: 'Yaz koruması alındı',
    pastLabelEn: 'Summer kit packed',
    icon: 'sunny-outline',
    isCritical: false,
  },
  {
    id: 'opt-rain-boots-socks',
    category: 'travel-outdoors',
    title: 'Yağmurda ayakkabın uygun mu, yedek çorap var mı?',
    titleEn: 'Weatherproof shoes / spare socks?',
    subtitle: 'Islak çorapla geçen gün sekiz yıl gibi hissedilir.',
    subtitleEn: 'A day in wet socks lasts approximately eight years.',
    pastLabel: 'Yağmur ayakkabısı kontrol edildi',
    pastLabelEn: 'Rain footwear checked',
    icon: 'rainy-outline',
    isCritical: false,
  },

  // 10. Personal Prep (Kişisel Hazırlık)
  {
    id: 'opt-bag-swap-transfer',
    category: 'personal-prep',
    title: 'Çanta değiştirince eşyaları aktardın mı?',
    titleEn: 'Transferred essentials after swapping bags?',
    subtitle: 'Dünkü çantanın cebinde anahtar, kart ve kulaklık kalmasın.',
    subtitleEn: 'Make sure keys, cards, and earbuds did not stay in yesterday’s bag.',
    pastLabel: 'Çanta içeriği aktarıldı',
    pastLabelEn: 'Bag essentials transferred',
    icon: 'bag-handle-outline',
    isCritical: false,
  },
  {
    id: 'opt-period-essentials',
    category: 'personal-prep',
    title: 'Ped / tampon / günlük ped çantada mı?',
    titleEn: 'Period essentials packed in your bag?',
    subtitle: 'Lazım olunca çantada hazır bulmanın verdiği büyük rahatlık.',
    subtitleEn: 'Peace of mind whenever you need them out and about.',
    pastLabel: 'Kişisel bakım yedekleri tamam',
    pastLabelEn: 'Period essentials packed',
    icon: 'heart-outline',
    isCritical: false,
  },
  {
    id: 'opt-hair-tie-comb',
    category: 'personal-prep',
    title: 'Saç tokası / küçük tarak yanında mı?',
    titleEn: 'Hair tie / compact brush with you?',
    subtitle: 'Rüzgâr çıkınca veya sıcak basınca bir toka altın değerinde.',
    subtitleEn: 'One hair tie feels like pure gold when wind or heat hits.',
    pastLabel: 'Toka / tarak alındı',
    pastLabelEn: 'Hair tie / brush packed',
    icon: 'sparkles-outline',
    isCritical: false,
  },
  {
    id: 'opt-lipbalm-handcream',
    category: 'personal-prep',
    title: 'Dudak nemlendiricisi / el kremi / mini bakım çantada mı?',
    titleEn: 'Lip balm / hand cream / touch-up pouch packed?',
    subtitle: 'Çanta değiştirince ilk geride kalan o küçük ikili.',
    subtitleEn: 'The first tiny essentials left behind during a bag swap.',
    pastLabel: 'Mini bakım çantası alındı',
    pastLabelEn: 'Touch-up essentials packed',
    icon: 'sparkles-outline',
    isCritical: false,
  },
  {
    id: 'opt-shoe-bandaid-tights',
    category: 'personal-prep',
    title: 'Yara bandı / yedek ince çorap çantada mı?',
    titleEn: 'Blister band-aids / spare tights packed?',
    subtitle: 'Yeni ayakkabıyla 500 metre yürüyüp pişman olmamak için.',
    subtitleEn: 'Lifesaver if new shoes decide to fight your heels.',
    pastLabel: 'Yara bandı / yedek çorap tamam',
    pastLabelEn: 'Band-aids / spare tights packed',
    icon: 'shield-checkmark-outline',
    isCritical: false,
  },
  {
    id: 'opt-hair-styler-unplugged',
    category: 'personal-prep',
    title: 'Saç maşası / düzleştirici soğuk ve prizden çekili mi?',
    titleEn: 'Hair straightener / curler cool & unplugged?',
    subtitle: 'İstersen fotoğrafını çek — yolda aklında tek şüphe kalmasın.',
    subtitleEn: 'Snap a proof photo so zero doubt follows you outside.',
    pastLabel: 'Saç şekillendirici prizden çekildi',
    pastLabelEn: 'Hair styler unplugged',
    icon: 'flash-outline',
    isCritical: true,
  },
  {
    id: 'opt-night-safe-return',
    category: 'personal-prep',
    title: 'Akşam dönüş planın ve güvendiğin kişiye mesaj tamam mı?',
    titleEn: 'Safe evening return plan & trusted text ready?',
    subtitle: 'Tek tıkla güvendiğin kişiye çıktım / vardım mesajı at.',
    subtitleEn: 'Send a 1-tap check-in text to someone you trust.',
    pastLabel: 'Akşam dönüş planı ve mesaj tamam',
    pastLabelEn: 'Safe return check-in ready',
    icon: 'chatbubble-ellipses-outline',
    isCritical: true,
    supportsQuickMessage: true,
  },

  // 11. Missed Everyday Blind Spots & Special Occasions (Özel Günler & Günlük İnce Kaygılar)
  {
    id: 'opt-candle-incense',
    category: 'home-safety',
    title: 'Mum / tütsü / difüzör söndürüldü mü?',
    titleEn: 'Candles / incense / diffuser turned off?',
    subtitle: 'Ocak kadar gerçek ama en sık gözden kaçan o son kontrol.',
    subtitleEn: 'Just as vital as the stove — extinguish every flame.',
    pastLabel: 'Mum / tütsü söndürüldü',
    pastLabelEn: 'Candles / incense extinguished',
    icon: 'flame-outline',
    isCritical: true,
  },
  {
    id: 'opt-wet-laundry',
    category: 'home-care',
    title: 'Çamaşır makinesinde ıslak çamaşır kaldı mı?',
    titleEn: 'Any wet laundry sitting inside the washer?',
    subtitle: 'Akşam eve dönünce küf kokusuyla göz göze gelme.',
    subtitleEn: 'Rescue those clothes before they turn musty tonight.',
    pastLabel: 'Çamaşır makinesi kontrol edildi',
    pastLabelEn: 'Wet laundry checked',
    icon: 'timer-outline',
    isCritical: false,
    supportsCountdown: true,
  },
  {
    id: 'opt-counter-food',
    category: 'home-care',
    title: 'Tezgâhta unutulan bozulacak yiyecek var mı?',
    titleEn: 'Any perishable food left out on the counter?',
    subtitle: 'Et, süt veya yoğurt tezgâhta kendi başına evrimleşmesin.',
    subtitleEn: 'Make sure milk, yogurt, or meat went back in the fridge.',
    pastLabel: 'Tezgâh / yiyecek kontrol edildi',
    pastLabelEn: 'Countertop food checked',
    icon: 'restaurant-outline',
    isCritical: false,
  },
  {
    id: 'opt-earthquake-kit',
    category: 'home-safety',
    title: 'Acil durum / deprem çantası erişilebilir ve güncel mi?',
    titleEn: 'Emergency kit (flashlight, water & powerbank) ready?',
    subtitle: 'Su, fener ve yedek powerbank her an hazır dursun.',
    subtitleEn: 'Water, flashlight & backup battery ready if ever needed.',
    pastLabel: 'Acil durum çantası kontrol edildi',
    pastLabelEn: 'Emergency kit checked',
    icon: 'shield-checkmark-outline',
    isCritical: true,
  },
  {
    id: 'opt-bills-due',
    category: 'home-care',
    title: 'Bugün son günü olan fatura / kart / kira ödemesi var mı?',
    titleEn: 'Any bill, card, or rent payment due today?',
    subtitle: 'Bir gün geciktirip gecikme faiziyle tanışma.',
    subtitleEn: 'Beat late fees before the clock strikes midnight.',
    pastLabel: 'Ödeme / fatura kontrol edildi',
    pastLabelEn: 'Due bills checked',
    icon: 'cash-outline',
    isCritical: true,
  },
  {
    id: 'opt-parking-remote',
    category: 'transport',
    title: 'Otopark bariyer kumandası / site giriş kartı yanında mı?',
    titleEn: 'Parking gate remote / garage fob with you?',
    subtitle: 'Bariyerin önünde durup arabadan inme mecburiyeti olmasın.',
    subtitleEn: 'Breeze through the gate without holding up the lane.',
    pastLabel: 'Otopark kumandası alındı',
    pastLabelEn: 'Parking remote packed',
    icon: 'car-outline',
    isCritical: false,
  },
  {
    id: 'opt-birthday-anniversary',
    category: 'special-events',
    title: 'Bugün birinin doğum günü / yıldönümü mü — mesaj attın mı?',
    titleEn: 'Someone’s birthday or anniversary today — texted them?',
    subtitle: '23:52’de hatırlayıp aceleyle mesaj yazma stresine son.',
    subtitleEn: 'No 11:52 PM “wait, was it their birthday today?!” panic.',
    pastLabel: 'Kutlama mesajı kontrol edildi',
    pastLabelEn: 'Celebration text checked',
    icon: 'chatbubble-ellipses-outline',
    isCritical: false,
    supportsQuickMessage: true,
  },
  {
    id: 'opt-holiday-cash-treats',
    category: 'special-events',
    title: 'Bayram / ziyaret için küçük banknot veya şeker-kolonya hazır mı?',
    titleEn: 'Small bills, sweets, or treats ready for festive visits?',
    subtitle: 'Kapı çalınca ya da ziyarete giderken eli boş yakalanma.',
    subtitleEn: 'Ready for festive guests and family visits with zero rush.',
    pastLabel: 'Bayram / ziyaret hazırlığı tamam',
    pastLabelEn: 'Festive treats & cash ready',
    icon: 'sparkles-outline',
    isCritical: false,
  },
  {
    id: 'opt-event-gift-envelope',
    category: 'special-events',
    title: 'Davet / düğün için takı, zarf veya hediye yanında mı?',
    titleEn: 'Wedding / party gift, jewelry, or envelope packed?',
    subtitle: 'Salonun kapısında “eyvah zarf evde kaldı” paniği yaşama.',
    subtitleEn: 'Double-check before leaving so the gift actually arrives.',
    pastLabel: 'Davet hediyesi / zarf alındı',
    pastLabelEn: 'Event gift / envelope packed',
    icon: 'sparkles-outline',
    isCritical: true,
  },
  {
    id: 'opt-event-ticket-qr',
    category: 'special-events',
    title: 'Etkinlik / konser / maç bileti ve QR kodu hazır mı?',
    titleEn: 'Event / concert / match ticket & QR code saved?',
    subtitle: 'Kapıda şebeke çekmeyince ekran görüntüsü kahraman olur.',
    subtitleEn: 'Save the QR offline before venue Wi-Fi lets you down.',
    pastLabel: 'Etkinlik bileti / QR hazır',
    pastLabelEn: 'Event ticket / QR ready',
    icon: 'phone-portrait-outline',
    isCritical: true,
  },
  {
    id: 'opt-exam-docs-id',
    category: 'special-events',
    title: 'Sınav / resmi randevu belgesi ve kimlik dosyada mı?',
    titleEn: 'Exam slip / official appointment papers & ID ready?',
    subtitle: 'Kapıdan geri dönmemek için yola çıkmadan son teyit.',
    subtitleEn: 'One final folder check before any high-stakes appointment.',
    pastLabel: 'Resmi evrak ve kimlik tamam',
    pastLabelEn: 'Official slip & ID ready',
    icon: 'card-outline',
    isCritical: true,
  },
  {
    id: 'opt-phone-silent-meeting',
    category: 'special-events',
    title: 'Toplantı / sınav öncesi telefon sessizde mi?',
    titleEn: 'Phone muted before the meeting, exam, or show?',
    subtitle: 'Sessiz ortamda telefonun son ses çalması en büyük kâbus.',
    subtitleEn: 'Keep quiet halls blissfully ringtone-free.',
    pastLabel: 'Telefon sessize alındı',
    pastLabelEn: 'Phone silenced',
    icon: 'alarm-outline',
    isCritical: true,
  },
];

export const PROMOTED_CRITICAL_V5_IDS: readonly string[] = [
  'keys-taken',
  'wallet-taken',
  'phone-taken',
  'work-badge',
  'bed-lights',
  'opt-appliances-off',
  'opt-garden-faucet',
  'opt-stosslueften-window',
  'opt-fridge-door',
  'opt-spare-key-safe',
  'opt-bike-lock-helmet',
  'opt-car-fuel-charge',
  'opt-bag-zippers-closed',
  'opt-contacts-drops',
];

export function resolveEffectiveCritical(
  item: Pick<ChecklistItem | OptionalCatalogItem, 'id' | 'isCritical'>,
  criticalOverrides?: Record<string, boolean>
): boolean {
  if (criticalOverrides && typeof criticalOverrides[item.id] === 'boolean') {
    return criticalOverrides[item.id];
  }
  return item.isCritical;
}

export function applyItemCriticalToScenarios(
  scenarios: Scenario[],
  itemId: string,
  nextCritical: boolean
): Scenario[] {
  return scenarios.map((sc) =>
    sc.items.some((it) => it.id === itemId)
      ? {
          ...sc,
          items: sc.items.map((it) =>
            it.id === itemId ? { ...it, isCritical: nextCritical } : it
          ),
        }
      : sc
  );
}

export function isCatalogItemEnabledInScenario(
  scenario: Scenario,
  catalogItemId: string
): boolean {
  const found = scenario.items.find((it) => it.id === catalogItemId);
  return Boolean(found && found.enabled);
}

/**
 * Pure toggle helper: turns an optional catalog item ON or OFF in a target scenario.
 * - Turning ON enables an existing disabled copy, or appends a fresh ChecklistItem.
 * - Turning OFF sets `enabled: false` (keeping item state clean & re-toggleable in 1 tap).
 */
export function toggleCatalogItemInScenario(
  scenario: Scenario,
  catalogItem: OptionalCatalogItem,
  nextEnabled: boolean,
  criticalOverride?: boolean
): Scenario {
  const existingIdx = scenario.items.findIndex((it) => it.id === catalogItem.id);
  const effectiveCritical =
    typeof criticalOverride === 'boolean' ? criticalOverride : catalogItem.isCritical;

  if (existingIdx >= 0) {
    return {
      ...scenario,
      items: scenario.items.map((it) =>
        it.id === catalogItem.id
          ? {
              ...it,
              enabled: nextEnabled,
              ...(typeof criticalOverride === 'boolean'
                ? { isCritical: criticalOverride }
                : {}),
            }
          : it
      ),
    };
  }

  if (!nextEnabled) return scenario;

  const newChecklistItem: ChecklistItem = {
    id: catalogItem.id,
    title: catalogItem.title,
    titleEn: catalogItem.titleEn,
    subtitle: catalogItem.subtitle,
    subtitleEn: catalogItem.subtitleEn,
    pastLabel: catalogItem.pastLabel,
    pastLabelEn: catalogItem.pastLabelEn,
    icon: catalogItem.icon,
    isCritical: effectiveCritical,
    enabled: true,
    capturesLocation: catalogItem.capturesLocation,
    supportsReminder: catalogItem.supportsReminder,
    supportsCountdown: catalogItem.supportsCountdown,
    supportsQuickMessage: catalogItem.supportsQuickMessage,
  };

  return {
    ...scenario,
    items: [...scenario.items, newChecklistItem],
  };
}

/**
 * Maps scenario-specific built-in items to their optional-catalog twins so the
 * Customize modal never offers a duplicate copy when that scenario already includes it.
 */
const SCENARIO_TO_OPTIONAL_TWIN: Record<string, string[]> = {
  'evt-gift-envelope': ['opt-event-gift-envelope'],
  'evt-ticket-qr': ['opt-event-ticket-qr'],
  'exm-entry-id': ['opt-exam-docs-id'],
  'exm-phone-silent': ['opt-phone-silent-meeting'],
  'work-headphones': ['opt-headphones'],
  'flt-headphones': ['opt-headphones'],
  'visit-socks': ['opt-clean-socks'],
  'visit-perfume': ['opt-perfume-deo'],
  'visit-message': ['opt-check-in-message'],
  'bike-gear': ['opt-bike-lock-helmet'],
};

export function getShadowedCatalogIdsForScenario(
  scenarioItems: Pick<ChecklistItem, 'id' | 'enabled'>[]
): Set<string> {
  const shadowed = new Set<string>();
  const enabledIds = new Set(
    scenarioItems.filter((it) => it.enabled).map((it) => it.id)
  );
  for (const item of scenarioItems) {
    const twins = SCENARIO_TO_OPTIONAL_TWIN[item.id];
    if (!twins) continue;
    for (const twinId of twins) {
      // Only hide the optional twin if the user has not explicitly enabled it themselves
      if (!enabledIds.has(twinId)) {
        shadowed.add(twinId);
      }
    }
  }
  return shadowed;
}

/**
 * Normalizes Turkish, German, French, and general Latin characters for accent- and
 * case-insensitive search matching across all 9 locales
 * (e.g. "IRON" -> "iron", "istanbulkart" -> "istanbulkart", "stossluften" -> "stossluften").
 */
export function normalizeSearchText(text: string): string {
  return text
    .replace(/İ/g, 'i')
    .replace(/I/g, 'i')
    .replace(/ı/g, 'i')
    .replace(/ß/g, 'ss')
    .replace(/œ/gi, 'oe')
    .replace(/æ/gi, 'ae')
    .toLowerCase()
    .replace(/ğ/g, 'g')
    .replace(/ü/g, 'u')
    .replace(/ş/g, 's')
    .replace(/ö/g, 'o')
    .replace(/ç/g, 'c')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

/**
 * Returns true if every whitespace-separated token in `query` appears
 * inside the concatenated searchable fields (case- and accent-insensitive).
 */
export function matchesSearchQuery(
  query: string,
  fields: (string | undefined | null)[]
): boolean {
  const normalizedQuery = normalizeSearchText(query);
  if (!normalizedQuery) return true;
  const tokens = normalizedQuery.split(/\s+/).filter(Boolean);
  if (tokens.length === 0) return true;
  const haystack = normalizeSearchText(fields.filter(Boolean).join(' '));
  return tokens.every((tok) => haystack.includes(tok));
}
