import type {
  CheckSession,
  Language,
  WeatherForecastSnapshot,
} from '../types/models';
import { formatLocalDateKey } from './logic.ts';
import { deriveWeatherSuggestions } from './weatherLogic.ts';

export type TrollContextKind = 'rain' | 'cold-evening' | 'wind' | 'sun' | 'inactive';

export interface TrollNotificationMessage {
  context: TrollContextKind;
  title: string;
  body: string;
}

const TR_POOL: Record<TrollContextKind, Array<{ title: string; body: string }>> = {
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
};

const EN_POOL: Record<TrollContextKind, Array<{ title: string; body: string }>> = {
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
};

export function hasCheckedInToday(
  sessions: CheckSession[],
  now: Date = new Date()
): boolean {
  const todayKey = formatLocalDateKey(now);
  return sessions.some(
    (s) => formatLocalDateKey(new Date(s.completedAt)) === todayKey
  );
}

/**
 * Resolves the highest-priority weather context for a troll notification.
 * Falls back to 'inactive' if weather is calm or unavailable.
 */
export function resolveTrollWeatherContext(
  forecast: WeatherForecastSnapshot | null
): TrollContextKind {
  if (!forecast) return 'inactive';
  const suggestions = deriveWeatherSuggestions(forecast, []);
  if (suggestions.length === 0) return 'inactive';
  const kind = suggestions[0].weatherKind;
  if (kind === 'rain' || kind === 'storm') return 'rain';
  if (kind === 'cold-evening' || kind === 'freeze' || kind === 'temp-swing') {
    return 'cold-evening';
  }
  if (kind === 'wind' || kind === 'pollen') return 'wind';
  if (kind === 'sun') return 'sun';
  return 'inactive';
}

/**
 * Picks a funny Mom-proverb / troll-proverb notification matching the context and language.
 * Pass `seedIndex` for deterministic testing or omit for random variety.
 */
export function pickTrollNotification(
  context: TrollContextKind,
  language: Language,
  forecast?: WeatherForecastSnapshot | null,
  seedIndex?: number
): TrollNotificationMessage {
  const pool = (language === 'en' ? EN_POOL : TR_POOL)[context];
  const idx =
    typeof seedIndex === 'number'
      ? Math.abs(seedIndex) % pool.length
      : Math.floor(Math.random() * pool.length);
  const picked = pool[idx];

  // Enrich cold-evening message with actual evening temp when available
  let body = picked.body;
  if (context === 'cold-evening' && forecast) {
    const temp = Math.round(forecast.eveningMinC);
    if (language === 'tr') {
      body = body.replace('buz gibi olacak', `${temp}°C'ye düşecek`);
    } else {
      body = body.replace('dropping cold tonight', `dropping to ${temp}°C tonight`);
    }
  }

  return {
    context,
    title: picked.title,
    body,
  };
}

/**
 * Computes the next Date when the "didn't open app today" troll notification should fire:
 * - If the user HAS NOT checked in today AND trigger time is still in the future today -> fires TODAY.
 * - Otherwise (already checked in today OR trigger hour already passed) -> fires TOMORROW at triggerHour:triggerMinute.
 */
export function computeNextInactiveTriggerDate(
  sessions: CheckSession[],
  triggerHour: number,
  triggerMinute: number,
  now: Date = new Date()
): Date {
  const checkedToday = hasCheckedInToday(sessions, now);
  const candidate = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate(),
    triggerHour,
    triggerMinute,
    0,
    0
  );

  if (!checkedToday && candidate.getTime() > now.getTime() + 60 * 1000) {
    return candidate;
  }

  // Schedule for tomorrow
  return new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate() + 1,
    triggerHour,
    triggerMinute,
    0,
    0
  );
}
