import type {
  CheckSession,
  Language,
  WeatherForecastSnapshot,
  WeatherSuggestionKind,
} from '../types/models';
import { formatLocalDateKey } from './logic.ts';
import { deriveWeatherSuggestions } from './weatherLogic.ts';

export type TrollContextKind = WeatherSuggestionKind | 'inactive';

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
      title: 'Eski bir atasözü der ki… ☔',
      body: 'Sakla şemsiyeyi, gelir yağmurlu günü. Bugün kontrol yapmadın, sırılsıklam dönüyorsun gibi hissediyorum.',
    },
    {
      title: 'Atalarımız boşuna dememiş 🌧️',
      body: 'Yağmurda şemsiyesini evde unutanın saç fönü 3 dakika dayanır. Çıkmadan Emin misin?’e bir uğrasaydın keşke!',
    },
    {
      title: 'Anne radarı devrede 👀🌧️',
      body: 'Yağmur yağıyor, sen bugün tek tik bile atmamışsın. Bari çorapların ıslanınca eve gidip hemen değiştir!',
    },
  ],
  'cold-evening': [
    {
      title: 'Bir anne sözü der ki… 🧥',
      body: 'Yavrum akşam hava buz gibi olacak, incecik çıkmışsın — üşüteceksin! Atlet giydin mi bari?',
    },
    {
      title: 'Modern Türk atasözü 🥶',
      body: 'Gündüz güneşine aldanıp ceketsiz çıkan, akşam otobüs durağına sarılarak ısınır. Bugün kontrol etmedin!',
    },
    {
      title: 'Bir anne sözü der ki… 🧣',
      body: 'Sırtın açık kalmış, böbreklerini üşüteceksin! Bugün Emin misin?’e uğramamışsın, bari ceketini aldıysan ses ver.',
    },
  ],
  wind: [
    {
      title: 'Bir anne sözü der ki… 💨',
      body: 'Dışarıda fırtına var! Pencereyi açık bıraktıysan eve dönünce perdeler salonda halay çekiyordur.',
    },
    {
      title: 'Troll atasözü 🌪️',
      body: 'Rüzgar eken fırtına biçer; balkon kapısını kontrol etmeden çıkan, eve dönünce salonu süpürür.',
    },
  ],
  sun: [
    {
      title: 'Bir anne sözü der ki… ☀️',
      body: 'Güneş tepende yavrum! Su içmeden, güneş gözlüksüz çıkmışsın — akşama başın ağrıyacak.',
    },
    {
      title: 'Eski bir atasözü (güncel) 🕶️',
      body: 'Güneş girmeyen eve doktor girer; gözlüksüz dışarı çıkana kısık gözlü fotoğraf kalır. Bugün uğramadın!',
    },
  ],
  inactive: [
    {
      title: 'Bir anne sözü der ki… 🚪',
      body: 'Bugün hiç uğramadın yavrum! Kapıyı kilitledin mi, ocağın altı kısık kalmasın sakın?',
    },
    {
      title: 'Atasözü der ki… 🔑',
      body: 'Kapıyı kilitleyip kilitlemediğini hatırlamayan, 2 durak sonra nefes nefese geri yürür. Bugün kontrol yapmadın!',
    },
    {
      title: 'Troll atasözü 🚰',
      body: 'Damlaya damlaya göl olur; kontrol etmeden çıktığın evden ay sonu fatura şelale olur.',
    },
    {
      title: 'Anne kıyaslaması geldi 👀',
      body: 'Elalem her gün kapısını ocağını kontrol ediyor, sen bugün uygulamayı bile açmamışsın.',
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
      title: 'Ancient rainy-day proverb ☔',
      body: 'He who skips the checklist on a rainy morning returns home looking like a wet pigeon.',
    },
    {
      title: 'Mom radar activated 👀🌧️',
      body: 'Zero checks logged today and rain is outside. Please tell me you at least grabbed a jacket!',
    },
  ],
  'cold-evening': [
    {
      title: 'As every mom says… 🧥',
      body: "It's dropping cold tonight and you left without checking in — you're going to freeze out there!",
    },
    {
      title: 'Modern proverb 🥶',
      body: 'Trust the noon sun without a jacket, and you shall shiver at the bus stop by 7 PM.',
    },
  ],
  wind: [
    {
      title: 'As every mom says… 💨',
      body: 'It is super windy today! If you left a window cracked open, your curtains are throwing a party right now.',
    },
    {
      title: 'Windy proverb 🌪️',
      body: 'Sow the wind, reap the whirlwind — skip the window check, sweep the living room.',
    },
  ],
  sun: [
    {
      title: 'As every mom says… ☀️',
      body: "It's blazing hot and you didn't check in today! Drink water and grab your sunglasses before you get a headache.",
    },
  ],
  inactive: [
    {
      title: 'As every mom says… 🚪',
      body: "You didn't stop by today! Did you at least lock the door and turn off the stove, sweetheart?",
    },
    {
      title: 'Ancient departure proverb 🔑',
      body: 'He who forgets to log the door lock shall walk back two blocks in quiet shame.',
    },
    {
      title: 'Gentle mom guilt 👀',
      body: "Everyone else checked their locks today and you didn't even open the app once.",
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
  return suggestions[0].weatherKind ?? 'inactive';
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
