import type {
  CheckSession,
  ItemCountdownTimer,
  Language,
  SavedLocationProof,
} from '../types/models';
import { getLocalePack, resolveLocalizedItemTitle } from '../i18n/localeRegistry.ts';
import { isSessionComplete } from './logic.ts';
import { getItemEmoji } from './wittyCopy.ts';

// === 1. APPLIANCE / COOKING COUNTDOWN TIMER ===
export const COUNTDOWN_MINUTE_PRESETS = [5, 10, 15, 30, 45, 60, 90, 120] as const;

const COUNTDOWN_ITEM_IDS = new Set([
  'stove-off',
  'bed-stove',
  'opt-appliances-off',
  'opt-airfryer-toaster',
  'opt-kettle-teapot',
  'opt-wet-laundry',
]);

export function isCountdownSupportedItem(item: {
  id: string;
  supportsCountdown?: boolean;
}): boolean {
  return Boolean(item.supportsCountdown || COUNTDOWN_ITEM_IDS.has(item.id));
}

export function getRemainingCountdownMs(
  timer: ItemCountdownTimer | undefined,
  nowMs: number = Date.now()
): number {
  if (!timer) return 0;
  const end = new Date(timer.endsAt).getTime();
  if (!Number.isFinite(end)) return 0;
  // Before the next clock tick, a newly created timer may have a newer start time.
  return Math.max(0, Math.min(end - nowMs, timer.durationMinutes * 60_000));
}

export function formatCountdownRemaining(ms: number, lang: Language): string {
  if (ms <= 0) return getLocalePack(lang).dynamic.misc.countdownDone;
  const totalSec = Math.ceil(ms / 1000);
  const hours = Math.floor(totalSec / 3600);
  const mins = Math.floor((totalSec % 3600) / 60);
  const secs = totalSec % 60;
  const pad = (n: number) => String(n).padStart(2, '0');
  if (hours > 0) {
    return `${hours}:${pad(mins)}:${pad(secs)}`;
  }
  return `${pad(mins)}:${pad(secs)}`;
}

// === 2. QUICK "I LEFT / ARRIVED" CHECK-IN MESSAGE ===
export const CHECK_IN_MESSAGE_ITEM_ID = 'opt-check-in-message';

export function isQuickMessageItem(item: {
  id: string;
  supportsQuickMessage?: boolean;
}): boolean {
  return Boolean(
    item.supportsQuickMessage ||
      item.id === CHECK_IN_MESSAGE_ITEM_ID ||
      item.id === 'visit-message' ||
      item.id === 'opt-night-safe-return' ||
      item.id === 'opt-birthday-anniversary' ||
      item.id === 'smart-sunset-approaching'
  );
}

export interface QuickMessageTemplate {
  id: string;
  label: string;
  text: string;
}

export function getQuickMessageTemplates(
  lang: Language,
  contactName?: string
): QuickMessageTemplate[] {
  const greet = contactName?.trim() ? `${contactName.trim()}, ` : '';
  return getLocalePack(lang).dynamic.quickMessages(greet);
}

/**
 * Strips formatting from phone numbers and normalizes Turkish local 05XX numbers to 905XX
 * ONLY when the active locale is Turkish (preserving international prefixes for all other locales).
 */
export function normalizePhoneForWhatsApp(
  raw: string,
  lang: Language = 'tr'
): string {
  const digits = raw.replace(/\D/g, '');
  if (!digits) return '';
  if (digits.startsWith('00')) return digits.slice(2);
  if (lang === 'tr') {
    if (digits.length === 11 && digits.startsWith('05')) {
      return `90${digits.slice(1)}`;
    }
    if (digits.length === 10 && digits.startsWith('5')) {
      return `90${digits}`;
    }
  }
  return digits;
}

export function buildWhatsAppUrl(
  phone: string,
  text: string,
  lang: Language = 'tr'
): string {
  const cleaned = normalizePhoneForWhatsApp(phone, lang);
  const encoded = encodeURIComponent(text);
  return cleaned
    ? `https://wa.me/${cleaned}?text=${encoded}`
    : `https://wa.me/?text=${encoded}`;
}

export function buildSmsUrl(
  phone: string,
  text: string,
  platform: 'ios' | 'android' | 'web' = 'web'
): string {
  const cleaned = phone.replace(/[^\d+]/g, '');
  const sep = platform === 'ios' ? '&' : '?';
  return `sms:${cleaned}${sep}body=${encodeURIComponent(text)}`;
}

// === 3. WORRY REPORT CARD ("KAYGI KARNESİ") ===
export interface WorryLeaderboardEntry {
  itemId: string;
  isUserEdited?: boolean;
  title: string;
  emoji: string;
  count: number;
}

export interface WorryReportCard {
  rankEmoji: string;
  rankTitle: string;
  rankSubtitle: string;
  totalWorriesSilenced: number;
  totalDepartures: number;
  parkingSavesCount: number;
  topWorry: WorryLeaderboardEntry | null;
  topPhotoWorry: WorryLeaderboardEntry | null;
  highlights: string[];
}

export function computeWorryReportCard(
  history: CheckSession[],
  lastParkedLocation: SavedLocationProof | null | undefined,
  lang: Language
): WorryReportCard {
  const sessions = history.filter(isSessionComplete);
  const checkCounts = new Map<string, WorryLeaderboardEntry>();
  const photoCounts = new Map<string, WorryLeaderboardEntry>();
  let totalWorriesSilenced = 0;
  let parkingSavesCount = 0;

  for (const s of sessions) {
    for (const ev of s.events) {
      totalWorriesSilenced += 1;
      const title = resolveLocalizedItemTitle({ ...ev, id: ev.itemId }, lang);
      const emoji = getItemEmoji(ev);
      const key = ev.isUserEdited ? JSON.stringify([ev.itemId, ev.title]) : ev.itemId;
      const prev = checkCounts.get(key);
      checkCounts.set(key, {
        itemId: ev.itemId,
        isUserEdited: ev.isUserEdited,
        title,
        emoji,
        count: (prev?.count ?? 0) + 1,
      });

      if (ev.photoUri) {
        const pPrev = photoCounts.get(key);
        photoCounts.set(key, {
          itemId: ev.itemId,
          isUserEdited: ev.isUserEdited,
          title,
          emoji,
          count: (pPrev?.count ?? 0) + 1,
        });
      }

      if (ev.location) {
        parkingSavesCount += 1;
      }
    }
  }

  if (parkingSavesCount === 0 && sessions.length > 0 && lastParkedLocation) {
    parkingSavesCount = 1;
  }

  const topWorry =
    Array.from(checkCounts.values()).sort((a, b) => b.count - a.count)[0] ?? null;
  const topPhotoWorry =
    Array.from(photoCounts.values()).sort((a, b) => b.count - a.count)[0] ?? null;

  if (lang !== 'tr' && lang !== 'en') {
    const wr = getLocalePack(lang).dynamic.worryReport;
    let rankEmoji = '🐣';
    let rankTitle = wr.ranks.rookie;
    const rankSubtitle =
      totalWorriesSilenced > 0 ? wr.subtitleActive(totalWorriesSilenced) : wr.subtitleZero;

    if (totalWorriesSilenced >= 50) {
      rankEmoji = '🏆';
      rankTitle = wr.ranks.zen;
    } else if (totalWorriesSilenced >= 15) {
      rankEmoji = '🛡️';
      rankTitle = wr.ranks.master;
    } else if (totalWorriesSilenced > 0) {
      rankEmoji = '✨';
      rankTitle = wr.ranks.cautious;
    }

    const highlights: string[] = [];
    if (topPhotoWorry) {
      highlights.push(`📸 ${wr.highlightPhoto(topPhotoWorry.title, topPhotoWorry.count)}`);
    }
    if (parkingSavesCount > 0) {
      highlights.push(wr.highlightParking(parkingSavesCount));
    }
    if (highlights.length === 0) {
      highlights.push(
        topWorry
          ? `${topWorry.emoji} ${topWorry.title} (${topWorry.count}×)`
          : wr.highlightDefault
      );
    }

    return {
      rankEmoji,
      rankTitle,
      rankSubtitle,
      totalWorriesSilenced,
      totalDepartures: sessions.length,
      parkingSavesCount,
      topWorry,
      topPhotoWorry,
      highlights,
    };
  }

  // Assign a witty persona rank
  let rankEmoji = '🐣';
  let rankTitle = lang === 'en' ? 'Rookie Worry Buster' : 'Şüphe Savar Çaylak';
  let rankSubtitle =
    lang === 'en'
      ? 'Log your first departure to unlock your official worry title!'
      : 'İlk çıkışını kaydet, resmi kaygı unvanın anında açılsın!';

  if (totalWorriesSilenced >= 50) {
    rankEmoji = '🏆';
    rankTitle = lang === 'en' ? 'Zen Departure Grandmaster' : 'Huzur Şampiyonu';
    rankSubtitle =
      lang === 'en'
        ? 'Your brain tried to panic — you brought receipts every time.'
        : 'Beynin her “acaba?” dediğinde önüne saat damgalı delil koydun.';
  } else if (topWorry?.itemId.includes('stove') && !topWorry.isUserEdited) {
    rankEmoji = '🔥';
    rankTitle = lang === 'en' ? 'Stove Knob Detective' : 'Ocak Dedektifi';
    rankSubtitle =
      lang === 'en'
        ? 'Firefighters have officially crossed your street off their list.'
        : 'İtfaiye senin mahalleyi listeden çıkardı, gönlün rahat olsun.';
  } else if (topWorry?.itemId.includes('door') && !topWorry.isUserEdited) {
    rankEmoji = '🔐';
    rankTitle = lang === 'en' ? 'Door Handle Inspector' : 'Kapı Kolu Müfettişi';
    rankSubtitle =
      lang === 'en'
        ? 'Zero elevator U-turns on your watch.'
        : 'Asansörden geri dönme devrini resmen kapattın.';
  } else if (totalWorriesSilenced >= 10) {
    rankEmoji = '🛡️';
    rankTitle = lang === 'en' ? 'Certified Calm Leaver' : 'Tescilli Rahat Çıkıcı';
    rankSubtitle =
      lang === 'en'
        ? 'Turning everyday “wait, did I?” spirals into green checkmarks.'
        : 'Günlük “acaba?” krizlerini tek tek yeşil tike çeviriyorsun.';
  } else if (totalWorriesSilenced > 0) {
    rankEmoji = '✨';
    rankTitle = lang === 'en' ? 'Rising Worry Tamer' : 'Yükselen Kaygı Avcısı';
    rankSubtitle =
      lang === 'en'
        ? 'First worries silenced — keep the streak rolling!'
        : 'İlk kaygılar bertaraf edildi — seri güzel başladı!';
  }

  const highlights: string[] = [];
  if (topWorry) {
    highlights.push(
      lang === 'en'
        ? `${topWorry.emoji} Top conquered worry: ${topWorry.title} (${topWorry.count}×)`
        : `${topWorry.emoji} En çok yendiğin kaygı: ${topWorry.title} (${topWorry.count} kez)`
    );
  }
  if (topPhotoWorry) {
    highlights.push(
      lang === 'en'
        ? `📸 Most photographed proof: ${topPhotoWorry.title} (${topPhotoWorry.count} photos)`
        : `📸 En çok delil topladığın: ${topPhotoWorry.title} (${topPhotoWorry.count} foto)`
    );
  }
  if (parkingSavesCount > 0) {
    highlights.push(
      lang === 'en'
        ? `🅿️ Parking spot rescued ${parkingSavesCount} ${parkingSavesCount === 1 ? 'time' : 'times'}`
        : `🅿️ Park yerini ${parkingSavesCount} kez garantiye aldın`
    );
  }

  return {
    rankEmoji,
    rankTitle,
    rankSubtitle,
    totalWorriesSilenced,
    totalDepartures: sessions.length,
    parkingSavesCount,
    topWorry,
    topPhotoWorry,
    highlights,
  };
}
