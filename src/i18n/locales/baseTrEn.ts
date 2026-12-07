import { DEFAULT_SCENARIOS } from '../../domain/defaults.ts';
import { BUILT_IN_OPTIONAL_CATALOG } from '../../domain/optionalCatalog.ts';
import { NOTIFICATION_SOUND_PRESETS } from '../../domain/soundCatalog.ts';
import {
  CUSTOM_FALLBACK_POOL,
  ITEM_JOKE_POOLS,
  WEATHER_JOKE_POOLS,
} from '../../domain/wittyJokePools.ts';
import type { NotificationSoundId } from '../../types/models';
import type {
  LocalePack,
  LocalizedItemEntry,
  LocalizedSoundEntry,
} from '../localeCatalogTypes.ts';
import { BASE_TRANSLATIONS } from '../translations.ts';

function buildItemsFromDefaults(lang: 'tr' | 'en'): Record<string, LocalizedItemEntry> {
  const map: Record<string, LocalizedItemEntry> = {};

  const upsert = (
    id: string,
    title: string,
    subtitle: string,
    pastLabel: string
  ) => {
    const pool = ITEM_JOKE_POOLS[id];
    const jokesArr = pool ? (lang === 'en' ? pool.en : pool.tr) : undefined;
    map[id] = {
      title,
      subtitle,
      pastLabel,
      jokes: jokesArr && jokesArr.length > 0 ? jokesArr : [subtitle],
    };
  };

  for (const sc of DEFAULT_SCENARIOS) {
    for (const it of sc.items) {
      upsert(
        it.id,
        lang === 'en' && it.titleEn ? it.titleEn : it.title,
        lang === 'en' && it.subtitleEn ? it.subtitleEn : it.subtitle,
        lang === 'en' && it.pastLabelEn ? it.pastLabelEn : it.pastLabel
      );
    }
  }
  for (const it of BUILT_IN_OPTIONAL_CATALOG) {
    upsert(
      it.id,
      lang === 'en' && it.titleEn ? it.titleEn : it.title,
      lang === 'en' && it.subtitleEn ? it.subtitleEn : it.subtitle,
      lang === 'en' && it.pastLabelEn ? it.pastLabelEn : it.pastLabel
    );
  }
  // Ensure dynamic alert joke IDs are also present
  for (const [id, pool] of Object.entries(ITEM_JOKE_POOLS)) {
    if (!map[id]) {
      const arr = lang === 'en' ? pool.en : pool.tr;
      map[id] = {
        title: '',
        subtitle: '',
        pastLabel: '',
        jokes: arr.length > 0 ? arr : [''],
      };
    }
  }

  return map;
}

function buildScenariosMap(lang: 'tr' | 'en'): Record<string, string> {
  const map: Record<string, string> = {};
  for (const sc of DEFAULT_SCENARIOS) {
    map[sc.id] = lang === 'en' && sc.nameEn ? sc.nameEn : sc.name;
  }
  return map;
}

function buildSoundsMap(
  lang: 'tr' | 'en'
): Record<NotificationSoundId, LocalizedSoundEntry> {
  const map = {} as Record<NotificationSoundId, LocalizedSoundEntry>;
  for (const p of NOTIFICATION_SOUND_PRESETS) {
    map[p.id] =
      lang === 'en'
        ? { label: p.labelEn, shortLabel: p.shortLabelEn, desc: p.descEn }
        : { label: p.labelTr, shortLabel: p.shortLabelTr, desc: p.descTr };
  }
  return map;
}

export const TR_LOCALE_PACK: LocalePack = {
  ui: BASE_TRANSLATIONS.tr,
  scenarios: buildScenariosMap('tr'),
  items: buildItemsFromDefaults('tr'),
  hiddenItemIds: [],
  weatherJokes: {
    rain: WEATHER_JOKE_POOLS.rain.tr,
    'cold-evening': WEATHER_JOKE_POOLS['cold-evening'].tr,
    wind: WEATHER_JOKE_POOLS.wind.tr,
    sun: WEATHER_JOKE_POOLS.sun.tr,
  },
  customFallbacks: CUSTOM_FALLBACK_POOL.tr,
  routineJokes: [
    'Çıkmadan 10 saniye bak: kapı, ocak, anahtar — sonra iki durak öteden geri dönme!',
    'Evden fırlamadan hızlı kontrol: ocağı kapattın mı, anahtar cebinde mi?',
    'Gelecekteki sen rica ediyor: şimdi tikle de yolda “acaba?” krizine girme.',
    'Asansöre binmeden son çağrı! Kapı, ocak ve cüzdan yerli yerinde mi?',
    'İtfaiye ve çilingirle tanışmamak için 5 saniyelik çıkış kontrolü zamanı.',
  ],
  peaceQuips: (time, count) => [
    `Saat ${time}’de ${count} kaygıya baktın. Beynin 10 dakika sonra “ya açıksa?” derse bu ekranı yüzüne göster.`,
    `${time} itibarıyla ${count} kaygı kapandı! Asansörde geri dönme hakkın bugünlük iptal.`,
    `Saat ${time}’de ${count} kaygının hepsi mühürlendi. Artık sokakta durduk yere gerilmek yasak.`,
    `${count} kaygı saat ${time}’de kayıt altına alındı. Çilingir ve itfaiye bugün sensiz kalıyor.`,
  ],
  trollPools: {
    rain: [
      {
        title: 'Bir anne sözü der ki… 🌧️',
        body: 'Yavrum bugün uygulamaya girmedin, yağmurda şemsiyesiz çıkmışsın — üşüteceksin! Sonra "anne ıhlamur yap" deme.',
      },
      {
        title: 'Islak güvercin uyarısı ☔',
        body: 'Dışarıda yağmur var, sen bugün tek tik bile atmamışsın. Şemsiyesiz çıktıysan saç fönün 3 dakika dayanır, bizden söylemesi.',
      },
      {
        title: 'Hava durumu alarmı 🌧️',
        body: 'Bugün kontrol yapmadan fırladın, gökyüzü de tam bunu bekliyordu. Bari çorapların ıslanınca eve gidip hemen değiştir!',
      },
      {
        title: 'Emin misin? Yağmur geliyor 👀',
        body: '“Bana bir şey olmaz” deyip şemsiyeyi bırakanlar kulübüne bugün de üye mi oldun?',
      },
    ],
    'cold-evening': [
      {
        title: 'Bir anne sözü der ki… 🧥',
        body: 'Yavrum akşam hava buz gibi olacak, incecik çıkmışsın — üşüteceksin! Atlet giydin mi bari?',
      },
      {
        title: 'Durakta titreme uyarısı 🥶',
        body: 'Gündüz güneşine güvenip incecik çıktıysan akşam saat 19:00’da ceket aramaya başlarsın. Bugün kontrol yapmadın!',
      },
      {
        title: '“Üşümem ben” dedin, değil mi? 🧣',
        body: 'Akşam hava sertleşiyor, bugün Emin misin?’e uğramadın. Yanında hırka varsa tebrikler, yoksa bol şans şampiyon!',
      },
      {
        title: 'Akşam ayazı geliyor ❄️',
        body: 'Sabah hava iyiydi diye incecik çıktıysan eve dönüş yolu biraz uzun gelebilir. Yarın çıkmadan bir tıkla!',
      },
    ],
    wind: [
      {
        title: 'Perdeler halayda olabilir 💨',
        body: 'Dışarıda fırtına var! Pencereyi açık bıraktıysan eve dönünce salon rüzgâr tüneline dönmüş olabilir.',
      },
      {
        title: 'Balkon uçuşa geçmesin 🌪️',
        body: 'Rüzgâr bugün saç modelini yeniden tasarlayacak kadar sert. Balkon kapısı tam kapalı mıydı, emin misin?',
      },
      {
        title: 'Rüzgâr kontrolü 👀💨',
        body: 'Bugün tek tik bile atmadan çıktın, dışarıda ortalık uçuyor. Umarım pencereler kilitlidir!',
      },
    ],
    sun: [
      {
        title: 'Kısık gözlü fotoğraf alarmı 🕶️',
        body: 'Güneş tepende parlıyor, sen bugün kontrol yapmadın! Gözlüksüz çıktıysan bugünkü bütün fotoğraflarda gözlerin kısık çıkacak.',
      },
      {
        title: 'Güneş mesai yapıyor ☀️',
        body: 'Bugün hava epey sıcak! Su içmeden ve gözlüksüz çıktıysan akşama baş ağrısı garanti.',
      },
      {
        title: 'Gölge kovalama modu ☀️',
        body: 'Emin misin?’e uğramadan sokağa fırladın — bari suyunu yanına aldıysan ses ver!',
      },
    ],
    inactive: [
      {
        title: 'Asansörden geri dönme diye… 🚪',
        body: 'Bugün hiç uğramadın! Kapıyı kilitledin mi, ocağın altı kapalı mı — yoksa iki durak sonra beyin sorgulamaya mı başlayacak?',
      },
      {
        title: 'Çilingirle tanışmayalım 🔑',
        body: 'Bugün tek tik bile yok! Anahtar cebinde, ocak kapalı, kapı kilitli — hepsi tamam mı gerçekten?',
      },
      {
        title: 'İtfaiyeyi belgeselde görelim 🔥',
        body: 'Bugün kontrol listesine bakmadan çıktın gibi görünüyor. Şüphe gelmeden son bir göz at!',
      },
      {
        title: 'Beynin 10 dakika sonra soracak 👀',
        body: '“Kapıyı kilitlemiş miydim ya?” krizi gelmeden önce bir tik at, kafan bütün gün rahat olsun.',
      },
    ],
  },
  sounds: buildSoundsMap('tr'),
  dynamic: {
    rainUmbrella: (pct) => ({
      title: 'Şemsiyeni aldın mı?',
      subtitle: `Bugün %${pct} yağış görünüyor`,
      pastLabel: 'Şemsiye alındı',
    }),
    rainLaundry: (pct) => ({
      title: 'Balkondaki çamaşırları içeri aldın mı?',
      subtitle: `%${pct} yağış ihtimali`,
      pastLabel: 'Balkon çamaşırları içeri alındı',
    }),
    stormPlugs: () => ({
      title: 'Fırtına geliyor — fişler ve balkon eşyaları güvende mi?',
      subtitle: 'Gökgürültülü fırtına uyarısı',
      pastLabel: 'Fırtına öncesi ev güvene alındı',
    }),
    freezeAlert: (tempStr, isSnow) => ({
      title: `Don uyarısı (${tempStr}) — bot, kombi ve musluklar tamam mı?`,
      subtitle: isSnow ? `Kar / don (${tempStr})` : `Düşük sıcaklık (${tempStr})`,
      pastLabel: 'Don / soğuk önlemi alındı',
    }),
    tempSwing: (deltaStr, maxStr, minStr) => ({
      title: `Hava bugün ${deltaStr} oynuyor — kat kat giyindin mi?`,
      subtitle: `${maxStr} → ${minStr}`,
      pastLabel: 'Kat kat giyinildi',
    }),
    coldJacket: (minStr) => ({
      title: 'Üstüne bir şey aldın mı?',
      subtitle: `Akşam ${minStr}'ye düşecek`,
      pastLabel: 'Ceket / hırka alındı',
    }),
    strongWind: (windStr) => ({
      title: 'Pencereler tamamen kapalı mı?',
      subtitle: `Rüzgar sert (${windStr})`,
      pastLabel: 'Pencereler rüzgara karşı kontrol edildi',
    }),
    strongSun: (maxStr) => ({
      title: 'Gözlük ve su aldın mı?',
      subtitle: `Güneş güçlü (${maxStr})`,
      pastLabel: 'Gözlük ve su alındı',
    }),
    heatCar: (maxStr, uv) => ({
      title: 'Arabada / güneşte unutulacak eşya (powerbank, parfüm, ilaç) kalmasın!',
      subtitle: `Sıcaklık ${maxStr} · UV ${uv}`,
      pastLabel: 'Sıcağa hassas eşyalar kontrol edildi',
    }),
    pollenAlert: (aqi) => ({
      title: 'Polen / toz yoğun — alerji ilacın veya masken yanında mı?',
      subtitle: typeof aqi === 'number' ? `AQI ${aqi}` : 'Yüksek polen',
      pastLabel: 'Alerji / polen hazırlığı tamam',
    }),
    batteryLow: (pct) => ({
      title: `Telefonun %${pct} şarjda — powerbank veya kablo aldın mı?`,
      subtitle: `Canlı pil %${pct}`,
      pastLabel: 'Powerbank / şarj kablosu alındı',
    }),
    sunsetApproaching: (hhmm) => ({
      title: `Hava ${hhmm}’te kararıyor — anahtarın, ışığın ve dönüş planın tamam mı?`,
      subtitle: `Gün batımı ${hhmm}`,
      pastLabel: 'Akşam / gün batımı hazırlığı tamam',
    }),
    sundayEvening: () => ({
      title: 'Yarın Pazartesi — sabah alarmın, kıyafetin ve çantan hazır mı?',
      subtitle: 'Pazar akşamı kalkanı',
      pastLabel: 'Pazartesi hazırlığı tamam',
    }),
    monthEndBills: () => ({
      title: 'Ay sonu geldi — son günü yaklaşan fatura / kira var mı?',
      subtitle: 'Ay sonu ödeme radarı',
      pastLabel: 'Ay sonu ödemeleri kontrol edildi',
    }),
    lateNight: () => ({
      title: 'Saat geç oldu — kapı, ocak ve alarm tamam mı?',
      subtitle: 'Gece güvenlik özeti',
      pastLabel: 'Gece güvenlik kontrolü tamam',
    }),
    staleParking: (ageLabel) => ({
      title: `Arabayı ${ageLabel} park etmiştin — hâlâ orada mı?`,
      subtitle: 'Kayıtlı park konumu',
      pastLabel: 'Park konumu doğrulandı',
    }),
    tomorrowWeather: (pct, rainFocus, minStr) => ({
      title: rainFocus
        ? `Yarın sabah %${pct} yağış var — şemsiye ve botu şimdiden kapı önüne koy!`
        : `Yarın sabah ${minStr} — kalın mont ve eldiveni şimdiden hazırla!`,
      subtitle: rainFocus ? `Yarın %${pct} yağış` : `Yarın sabah ${minStr}`,
      pastLabel: 'Yarınki hava hazırlığı tamam',
    }),
    weatherCodes: {
      storm: 'Gökgürültülü Sağanak',
      snow: 'Karlı',
      rain: 'Yağışlı',
      clear: 'Açık',
      partlyCloudy: 'Parçalı bulutlu',
      foggy: 'Sisli',
      mild: 'Ilıman',
    },
    compactHints: {
      calm: (t) => `☀️ ${t} • Bugün hava sakin`,
      rain: (p) => `🌧️ %${p} yağış • Şemsiye`,
      cold: (t) => `🧥 Akşam ${t} • Üst al`,
      wind: (w) => `💨 ${w} rüzgar • Pencere`,
      sun: (t) => `🕶️ ${t} • Gözlük & su`,
      storm: '⛈️ Fırtına • Fişler',
      freeze: (t) => `🥶 ${t} • Don uyarısı`,
      tempSwing: (d) => `🧅 ${d} fark • Kat kat giyin`,
      pollen: '🌾 Polen yoğun • Alerji',
    },
    quickMessages: (greet) => [
      {
        id: 'left-safe',
        label: '🚪 Evden çıktım',
        text: `${greet}evden çıktım, kapı ocak her şey tamam ✓`,
      },
      {
        id: 'arrived-safe',
        label: '✅ Sağ salim vardım',
        text: `${greet}sağ salim vardım, merak etme ✓`,
      },
      {
        id: 'on-my-way',
        label: '🚗 Yoldayım',
        text: `${greet}yoldayım, birazdan oradayım!`,
      },
      {
        id: 'checked-home',
        label: '🔐 Ev mühürlü',
        text: `${greet}kapı kilitli, ocak kapalı, anahtar cepte — çıkıyorum!`,
      },
    ],
    medReminderBadge: {
      hourly: (h) => `Her ${h} saatte`,
      off: 'Kapalı',
    },
    medReminderCopy: (note) => [
      {
        title: `İlaç vakti! (${note}) 💊`,
        body: 'Saat geldi — bir yudum suyla hemen iç de “içtim mi acaba?” diye düşünme.',
      },
      {
        title: `Hatırlatma: ${note} ⏰`,
        body: '“Birazdan içerim” deyip 3 saat sonra hatırlamamak için şimdi tikle.',
      },
      {
        title: `${note} saatini kaçırma 💧`,
        body: '2 saniyede iç, kaygıyı kapat — gelecekteki sen teşekkür edecek.',
      },
    ],
    geofenceCopy: (tone, checked, time, checkedCount, totalCount) => {
      if (checked) {
        if (tone === 'calm') {
          return {
            title: 'İçin rahat olsun ✓',
            body: `Saat ${time ?? 'az önce'}’de tüm kaygıları (${checkedCount}/${totalCount}) kontrol ettin.`,
          };
        }
        return {
          title: 'Geri dönmene gerek yok ✨',
          body: `Saat ${time ?? 'az önce'}’de ${checkedCount}/${totalCount} kaygıyı mühürledin. Keyfine bak!`,
        };
      }
      if (tone === 'troll') {
        return {
          title: 'Asansörden geri dönme diye… 👀',
          body: 'Evden uzaklaştın ama kontrol listesi boş! Kapı kilitli, ocak kapalı mı gerçekten?',
        };
      }
      if (tone === 'calm') {
        return {
          title: 'Evden ayrıldın — emin misin?',
          body: 'Çıkış listeni henüz tamamlamadın. Hızlıca göz atmak ister misin?',
        };
      }
      return {
        title: 'Evden çıktın, bir kontrol et! 🚪',
        body: 'Bugün çıkış kontrolünü henüz işaretlemedin — 5 saniyede kafanı rahatlat.',
      };
    },
    worryReport: {
      ranks: {
        rookie: 'Çaylak Kontrolcü 🌱',
        cautious: 'Temkinli Kaşif 🧭',
        master: 'Kaygı Savar Ustası 🛡️',
        zen: 'İç Huzuru Efsanesi ✨',
      },
      subtitleZero: 'İlk çıkışını tamamla, Kaygı Karnen dolmaya başlasın.',
      subtitleActive: (c) => `Toplam ${c} kaygıyı yola çıkmadan kapattın.`,
      highlightPhoto: (title, c) => `En çok fotoğrafladığın: ${title} (${c} kez)`,
      highlightParking: (c) => `${c} kez park konumunu otomatik kaydettin 🅿️`,
      highlightStreak: (d) => `${d} günlük huzur serin devam ediyor 🔥`,
      highlightDefault: 'Her tik, yolda bir “acaba?”yı susturur.',
    },
    parkingAge: {
      earlier: 'daha önce',
      yesterday: (hhmm) => `dün ${hhmm}`,
      hoursAgo: (h, hhmm) => `${h} sa önce (${hhmm})`,
    },
    misc: {
      allDoneLabel: 'Tüm kaygılar kapandı ✓',
      rushBanner: (c) => `Acele Modu · Sadece kritik kaygılar (${c})`,
      showAll: 'Tümü',
      countdownDone: 'Süre doldu!',
      countdownLeft: 'kaldı',
      setTimer: 'Geri sayım kur',
      setHourlyReminder: 'Saatlik hatırlatma kur',
      sendQuickText: 'Tek tık mesaj at',
      openMap: 'Haritada aç ↗',
      savingParkingGps: 'Park konumu kaydediliyor...',
      locationDeniedRetry: 'Konum izni gerekli · Tekrar dene',
      locationErrorRetry: 'Konum alınamadı · Tekrar dene',
      customDefaultSubtitle: 'İçin rahat olsun diye hızlı kontrol.',
      customOptionalSubtitle: 'Kişisel opsiyonel kontrolün.',
      radarActive: (r) => `● Aktif · ${r}m`,
      radarOff: '○ Kapalı',
      homeRadarEyebrow: 'EV RADARI',
      photoProofEyebrow: 'FOTOĞRAF KANIT',
      photosSaved: (c) => `${c} Görsel Kayıtlı`,
      temperatureUnitLabel: 'Sıcaklık birimi',
      worryReportTitle: 'KAYGI KARNESİ',
      worryReportChecked: 'Kapanan kaygı',
      worryReportPhotos: 'Fotoğraf kanıt',
      worryReportParking: 'Park kaydı',
    },
  },
};

export const EN_LOCALE_PACK: LocalePack = {
  ui: BASE_TRANSLATIONS.en,
  scenarios: buildScenariosMap('en'),
  items: buildItemsFromDefaults('en'),
  hiddenItemIds: ['opt-holiday-cash-treats'],
  weatherJokes: {
    rain: WEATHER_JOKE_POOLS.rain.en,
    'cold-evening': WEATHER_JOKE_POOLS['cold-evening'].en,
    wind: WEATHER_JOKE_POOLS.wind.en,
    sun: WEATHER_JOKE_POOLS.sun.en,
  },
  customFallbacks: CUSTOM_FALLBACK_POOL.en,
  routineJokes: [
    '10-second check before bolting: door, stove, keys — no walking back two blocks!',
    'Quick scan before leaving: stove off, keys jingling, wallet packed?',
    'Future-you is begging: tap the checks now so your brain stays chill later.',
    'Last call before the elevator! Door, stove, and wallet ready?',
    'Five seconds now keeps locksmiths and anxiety away all day.',
  ],
  peaceQuips: (time, count) => [
    `You logged all ${count} checks at ${time}. If your brain whispers “wait, is the stove on?” show it this screen.`,
    `All ${count} checks sealed at ${time}! Elevator U-turns are officially cancelled today.`,
    `${count} items confirmed at ${time}. Random sidewalk panic is banned for the rest of the day.`,
    `Logged ${count} checks at ${time}. Zero locksmiths, zero drama — go enjoy your day.`,
  ],
  trollPools: {
    rain: [
      {
        title: 'As every mom says… 🌧️',
        body: "You didn't check in today and it's pouring! You're gonna catch a cold without an umbrella — don't say I didn't warn you.",
      },
      {
        title: 'Wet pigeon alert ☔',
        body: 'Zero checks logged today and it is pouring outside. Your hairstyle lasts roughly 3 minutes in this rain!',
      },
      {
        title: 'Famous last words 🌧️',
        body: '“It probably will not rain” — said everyone who skipped the checklist today. Hope your socks survive!',
      },
    ],
    'cold-evening': [
      {
        title: 'As every mom says… 🧥',
        body: "It's dropping cold tonight and you left without checking in — you're going to freeze out there!",
      },
      {
        title: 'Bus-stop shiver warning 🥶',
        body: 'Trusted the noon sun without a jacket? Future-you will be negotiating for sleeves by 7 PM.',
      },
      {
        title: '“I never get cold” club 🧣',
        body: 'No check-in today and tonight is getting chilly. Tell me you at least threw a hoodie in your bag!',
      },
    ],
    wind: [
      {
        title: 'Curtain rave warning 💨',
        body: 'Super gusty today! If you left a window cracked open, your curtains are throwing a full-blown party right now.',
      },
      {
        title: 'Wind-tunnel check 🌪️',
        body: 'Skipped the checklist on a windy day — please tell me the balcony door is latched tight!',
      },
      {
        title: 'Hold onto your hat 💨',
        body: 'Gusts are wild out there — double-check every window before your living room turns into an airstrip.',
      },
    ],
    sun: [
      {
        title: 'Squint-photo alert 🕶️',
        body: "It's blazing out and you skipped check-in! No sunglasses means squinting through every single photo today.",
      },
      {
        title: 'Hydration check ☀️',
        body: 'The sun is working overtime today — grab water before the afternoon headache moves in.',
      },
      {
        title: 'Shade-hunting mode ☀️',
        body: 'Left without a single tap while UV is peaking — tell me you at least grabbed sunglasses and water!',
      },
    ],
    inactive: [
      {
        title: 'No elevator U-turns today 🚪',
        body: "Zero checks logged today! Door locked, stove off, keys jingling — or is your brain about to panic in 10 minutes?",
      },
      {
        title: 'Keep the locksmith bored 🔑',
        body: 'You bolted out without checking a single box. Quick glance now beats walking back two blocks later!',
      },
      {
        title: 'Your brain will ask later 👀',
        body: 'Tap the list before the random “wait, did I turn off the stove?” spiral kicks in.',
      },
    ],
  },
  sounds: buildSoundsMap('en'),
  dynamic: {
    rainUmbrella: (pct) => ({
      title: 'Did you grab your umbrella?',
      subtitle: `${pct}% chance of rain today`,
      pastLabel: 'Umbrella taken',
    }),
    rainLaundry: (pct) => ({
      title: 'Brought in the balcony laundry?',
      subtitle: `${pct}% rain expected`,
      pastLabel: 'Balcony laundry brought inside',
    }),
    stormPlugs: () => ({
      title: 'Storm ahead — plugs & balcony gear secure?',
      subtitle: 'Thunderstorm alert today',
      pastLabel: 'Home secured for storm',
    }),
    freezeAlert: (tempStr, isSnow) => ({
      title: `Freeze alert (${tempStr}) — boots, heater & pipes OK?`,
      subtitle: isSnow ? `Snow / frost (${tempStr})` : `Freezing low (${tempStr})`,
      pastLabel: 'Freeze precautions checked',
    }),
    tempSwing: (deltaStr, maxStr, minStr) => ({
      title: `${deltaStr} temperature swing today — dressed in layers?`,
      subtitle: `${maxStr} → ${minStr}`,
      pastLabel: 'Dressed in layers',
    }),
    coldJacket: (minStr) => ({
      title: 'Did you grab a jacket?',
      subtitle: `Drops to ${minStr} tonight`,
      pastLabel: 'Jacket taken',
    }),
    strongWind: (windStr) => ({
      title: 'Are all windows latched?',
      subtitle: `Strong wind (${windStr})`,
      pastLabel: 'Windows checked against wind',
    }),
    strongSun: (maxStr) => ({
      title: 'Sunglasses & water ready?',
      subtitle: `Strong sun (${maxStr})`,
      pastLabel: 'Sunglasses & water taken',
    }),
    heatCar: (maxStr, uv) => ({
      title: 'No powerbanks, perfume, or meds left inside a hot car!',
      subtitle: `${maxStr} heat · UV ${uv}`,
      pastLabel: 'Heat-sensitive items checked',
    }),
    pollenAlert: (aqi) => ({
      title: 'High pollen / dust today — allergy meds or mask packed?',
      subtitle: typeof aqi === 'number' ? `AQI ${aqi}` : 'High pollen alert',
      pastLabel: 'Allergy / pollen prep ready',
    }),
    batteryLow: (pct) => ({
      title: `Phone at ${pct}% battery — grabbed a powerbank or cable?`,
      subtitle: `Live battery ${pct}%`,
      pastLabel: 'Powerbank / cable packed',
    }),
    sunsetApproaching: (hhmm) => ({
      title: `Sunset at ${hhmm} — keys, lights & return plan ready?`,
      subtitle: `Sunset ${hhmm}`,
      pastLabel: 'Sunset prep checked',
    }),
    sundayEvening: () => ({
      title: 'Monday tomorrow — alarm, outfit & bag all ready?',
      subtitle: 'Sunday evening shield',
      pastLabel: 'Monday prep ready',
    }),
    monthEndBills: () => ({
      title: 'Month-end check — any bill or rent due soon?',
      subtitle: 'Month-end bill radar',
      pastLabel: 'Month-end bills checked',
    }),
    lateNight: () => ({
      title: 'Getting late — door, stove & alarm all set?',
      subtitle: 'Late-night safety sweep',
      pastLabel: 'Late-night sweep done',
    }),
    staleParking: (ageLabel) => ({
      title: `You parked ${ageLabel} — car still at that spot?`,
      subtitle: 'Saved parking memory',
      pastLabel: 'Parking spot confirmed',
    }),
    tomorrowWeather: (pct, rainFocus, minStr) => ({
      title: rainFocus
        ? `${pct}% rain tomorrow morning — set umbrella & boots by the door!`
        : `${minStr} tomorrow morning — lay out warm coat & gloves tonight!`,
      subtitle: rainFocus ? `${pct}% rain tomorrow` : `${minStr} tomorrow`,
      pastLabel: 'Tomorrow’s weather gear ready',
    }),
    weatherCodes: {
      storm: 'Thunderstorm',
      snow: 'Snowy',
      rain: 'Rainy',
      clear: 'Clear sky',
      partlyCloudy: 'Partly cloudy',
      foggy: 'Foggy',
      mild: 'Mild',
    },
    compactHints: {
      calm: (t) => `☀️ ${t} • Clear skies today`,
      rain: (p) => `🌧️ ${p}% rain • Umbrella`,
      cold: (t) => `🧥 ${t} tonight • Jacket`,
      wind: (w) => `💨 ${w} wind • Windows`,
      sun: (t) => `🕶️ ${t} • Sunglasses`,
      storm: '⛈️ Storm alert • Plugs',
      freeze: (t) => `🥶 ${t} • Freeze alert`,
      tempSwing: (d) => `🧅 ${d} swing • Layers`,
      pollen: '🌾 High pollen • Allergy',
    },
    quickMessages: (greet) => [
      {
        id: 'left-safe',
        label: '🚪 Left home',
        text: `${greet}just headed out! Everything is locked and checked ✓`,
      },
      {
        id: 'arrived-safe',
        label: '✅ Arrived safely',
        text: `${greet}made it here safely! No need to worry ✓`,
      },
      {
        id: 'on-my-way',
        label: '🚗 On my way',
        text: `${greet}on my way now, see you soon!`,
      },
      {
        id: 'checked-home',
        label: '🔐 House sealed',
        text: `${greet}door locked, stove off, keys in hand — heading out!`,
      },
    ],
    medReminderBadge: {
      hourly: (h) => `Every ${h}h`,
      off: 'Off',
    },
    medReminderCopy: (note) => [
      {
        title: `Time for ${note}! 💊`,
        body: 'Quick sip of water, one tap, zero “did I already take it?” confusion.',
      },
      {
        title: `Friendly reminder: ${note} ⏰`,
        body: 'Take it now so you do not remember 3 hours later.',
      },
      {
        title: `Don’t skip ${note} 💧`,
        body: 'Two seconds now keeps the whole day worry-free.',
      },
    ],
    geofenceCopy: (tone, checked, time, checkedCount, totalCount) => {
      if (checked) {
        if (tone === 'calm') {
          return {
            title: 'Peace of mind ✓',
            body: `You checked everything (${checkedCount}/${totalCount}) at ${time ?? 'just now'}.`,
          };
        }
        return {
          title: 'No need to turn back ✨',
          body: `All ${checkedCount}/${totalCount} checks sealed at ${time ?? 'just now'}. Enjoy your day!`,
        };
      }
      if (tone === 'troll') {
        return {
          title: 'No elevator U-turns today 👀',
          body: 'You left home with zero checks logged! Door locked, stove off — are you sure?',
        };
      }
      if (tone === 'calm') {
        return {
          title: 'Left home — are you sure?',
          body: 'Your departure checklist is still open. Want a quick glance?',
        };
      }
      return {
        title: 'Left home — quick check! 🚪',
        body: 'You have not checked off your departure list yet — 5 seconds for peace of mind.',
      };
    },
    worryReport: {
      ranks: {
        rookie: 'Worry Rookie 🌱',
        cautious: 'Mindful Explorer 🧭',
        master: 'Worry-Buster Pro 🛡️',
        zen: 'Peace-of-Mind Legend ✨',
      },
      subtitleZero: 'Complete your first departure to unlock your Worry Report Card.',
      subtitleActive: (c) => `You silenced ${c} worries before heading out.`,
      highlightPhoto: (title, c) => `Most photographed check: ${title} (${c}x)`,
      highlightParking: (c) => `Auto-saved your parking GPS ${c} times 🅿️`,
      highlightStreak: (d) => `${d}-day peace-of-mind streak going strong 🔥`,
      highlightDefault: 'Every tap silences a “wait, did I?” later.',
    },
    parkingAge: {
      earlier: 'earlier',
      yesterday: (hhmm) => `yesterday ${hhmm}`,
      hoursAgo: (h, hhmm) => `${h}h ago (${hhmm})`,
    },
    misc: {
      allDoneLabel: 'All worries cleared ✓',
      rushBanner: (c) => `Rush Mode · Critical worries only (${c})`,
      showAll: 'Show all',
      countdownDone: 'Done!',
      countdownLeft: 'left',
      setTimer: 'Set timer',
      setHourlyReminder: 'Set hourly reminder',
      sendQuickText: 'Send quick text',
      openMap: 'Open map ↗',
      savingParkingGps: 'Saving parking GPS...',
      locationDeniedRetry: 'Location permission needed · Retry',
      locationErrorRetry: 'Could not get GPS · Retry',
      customDefaultSubtitle: 'One quick check for peace of mind.',
      customOptionalSubtitle: 'Your personal optional check.',
      radarActive: (r) => `● Active · ${r}m`,
      radarOff: '○ Inactive',
      homeRadarEyebrow: 'HOME RADAR',
      photoProofEyebrow: 'PHOTO PROOF',
      photosSaved: (c) => `${c} Saved`,
      temperatureUnitLabel: 'Temperature unit',
      worryReportTitle: 'WORRY REPORT CARD',
      worryReportChecked: 'Worries cleared',
      worryReportPhotos: 'Photo proofs',
      worryReportParking: 'Parking saves',
    },
  },
};
