import type {
  ActiveDepartureState,
  AppPersistedState,
  CheckEvent,
  CheckSession,
  ChecklistItem,
  Language,
  MissedCheck,
  NotificationTone,
  PeaceStats,
  PhotoRetentionDays,
  Scenario,
} from '../types/models';
import { getLocaleTag } from '../i18n/languages.ts';
import {
  getLocalePack,
  isItemRelevantForLanguage,
  resolveLocalizedItemSubtitle,
  resolveLocalizedItemTitle,
  resolveLocalizedPastLabel,
  resolveLocalizedScenarioName,
} from '../i18n/localeRegistry.ts';

export const RECENT_CHECK_WINDOW_MINUTES = 20;

export function formatLocalDateKey(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getLocalizedScenarioName(scenario: Scenario, language: Language): string {
  return resolveLocalizedScenarioName(scenario, language);
}

export function getLocalizedItemTitle(item: ChecklistItem, language: Language): string {
  return resolveLocalizedItemTitle(item, language);
}

export function getLocalizedItemSubtitle(item: ChecklistItem, language: Language): string {
  return resolveLocalizedItemSubtitle(item, language);
}

export function getLocalizedPastLabel(
  item: Pick<ChecklistItem, 'pastLabel' | 'pastLabelEn' | 'title' | 'titleEn'> & {
    id?: string;
    itemId?: string;
    isUserEdited?: boolean;
    isWeatherSuggestion?: boolean;
    isSmartAlert?: boolean;
  },
  language: Language
): string {
  return resolveLocalizedPastLabel(item, language);
}

export function formatTimeHHMM(isoString: string): string {
  const d = new Date(isoString);
  if (Number.isNaN(d.getTime())) return '--:--';
  const hh = String(d.getHours()).padStart(2, '0');
  const mm = String(d.getMinutes()).padStart(2, '0');
  return `${hh}:${mm}`;
}

/**
 * Automatically resets the active departure checklist when a new calendar day starts.
 * Completed sessions remain permanently preserved in `sessions` history.
 */
export function shouldAutoResetForNewDay(
  active: ActiveDepartureState,
  now: Date = new Date()
): boolean {
  const todayKey = formatLocalDateKey(now);
  return active.lastActiveDate !== todayKey;
}

export function resetActiveDeparture(
  active: ActiveDepartureState,
  scenarioId?: string,
  now: Date = new Date()
): ActiveDepartureState {
  return {
    scenarioId: scenarioId ?? active.scenarioId,
    entries: {},
    completedSessionId: null,
    completedAt: null,
    lastActiveDate: formatLocalDateKey(now),
  };
}

/** Folding alerts or turning on rush mode changes presentation only. */
export function getChecklistItems(
  scenario: Scenario,
  language: Language,
  alerts: ChecklistItem[] = []
): ChecklistItem[] {
  return [...alerts, ...scenario.items].filter(
    (item) => item.enabled && isItemRelevantForLanguage(item.id, language)
  );
}

export function hasUnsavedChecks(active: ActiveDepartureState): boolean {
  return !active.completedSessionId && Object.keys(active.entries).length > 0;
}

export function buildCheckEvents(
  items: ChecklistItem[],
  entries: ActiveDepartureState['entries'],
  makeEventId: () => string
): CheckEvent[] {
  return items.filter((it) => Boolean(entries[it.id])).map((it) => ({
    id: makeEventId(),
    itemId: it.id,
    isUserEdited: it.isUserEdited,
    title: it.title,
    titleEn: it.titleEn,
    pastLabel: it.pastLabel,
    pastLabelEn: it.pastLabelEn,
    icon: it.icon,
    isCritical: it.isCritical,
    checkedAt: entries[it.id].checkedAt,
    photoUri: entries[it.id].photoUri,
    location: entries[it.id].location,
  }));
}

export function buildMissedChecks(
  items: ChecklistItem[],
  entries: ActiveDepartureState['entries']
): MissedCheck[] {
  return items
    .filter((it) => !entries[it.id])
    .map((it) => ({
      itemId: it.id,
      isUserEdited: it.isUserEdited,
      title: it.title,
      titleEn: it.titleEn,
      isCritical: it.isCritical,
    }));
}

/** 1 = wide open, 0 = shut. Stays visibly ajar until every item is checked. */
export function doorOpenness(checked: number, total: number): number {
  if (total <= 0) return 1;
  if (checked >= total) return 0;
  return 0.2 + 0.8 * (1 - checked / total);
}

/** A session is complete only when we know that nothing was left unchecked. */
export function isSessionComplete(session: CheckSession): boolean {
  return session.missed !== undefined && session.missed.length === 0;
}

export function formatMissedTitles(session: CheckSession, language: Language): string {
  return [...(session.missed ?? [])]
    .sort((a, b) => Number(b.isCritical) - Number(a.isCritical))
    .map((m) =>
      resolveLocalizedItemTitle(
        { ...m, id: m.itemId },
        language
      )
    )
    .join(' • ');
}

export interface PendingGeofenceEvent {
  type: 'enter' | 'exit';
  at: string;
  outcome: 'reminded' | 'reassured' | 'reset';
  radarGeneration?: string;
  regionId?: string;
}

/** Merges events recorded by the background task into the live app state. */
export function applyGeofenceEvents(
  state: AppPersistedState,
  events: PendingGeofenceEvent[]
): AppPersistedState {
  let next = state;
  for (const ev of events) {
    if (ev.radarGeneration !== state.homeLocation.radarGeneration) continue;
    const at = Date.parse(ev.at);
    if (!Number.isFinite(at)) continue;
    let { active } = next;
    const homeLocation = { ...next.homeLocation };
    const lastEntry = homeLocation.lastEnteredAt ??
      (homeLocation.lastEvent?.type === 'enter' ? homeLocation.lastEvent.at : undefined);
    if (lastEntry) homeLocation.lastEnteredAt = lastEntry;
    if (ev.type === 'enter' && (!lastEntry || at > Date.parse(lastEntry))) {
      homeLocation.lastEnteredAt = ev.at;
      // A delayed background event can arrive after a new check has started.
      const entries = Object.fromEntries(
        Object.entries(active.entries).filter(([, entry]) => Date.parse(entry.checkedAt) > at)
      );
      active = active.completedAt && Date.parse(active.completedAt) > at
        ? { ...active, entries }
        : { ...active, entries, completedSessionId: null, completedAt: null };
    }
    if (!homeLocation.lastEvent || at >= Date.parse(homeLocation.lastEvent.at)) {
      homeLocation.lastEvent = {
        type: ev.type, at: ev.at, outcome: ev.outcome,
        ...(ev.regionId && { regionId: ev.regionId }),
      };
    }
    next = { ...next, active, homeLocation };
  }
  return next;
}

/**
 * Decides what notification to show when the user leaves the home geofence:
 * - If a departure was saved with unchecked items, name what is missing.
 * - If a checklist session was fully completed within `windowMinutes` (default 20m), send a reassuring confirmation.
 * - Otherwise, send a gentle reminder to verify doors/appliances.
 */
export interface GeofenceExitDecision {
  kind: 'reassure' | 'remind' | 'partial';
  minutesSinceLastCheck: number | null;
  lastSession: CheckSession | null;
}

export function evaluateGeofenceExit(
  sessions: CheckSession[],
  now: Date = new Date(),
  windowMinutes: number = RECENT_CHECK_WINDOW_MINUTES,
  lastEnteredAt?: string
): GeofenceExitDecision {
  // A bedtime check says nothing about having left the house safely.
  const after = lastEnteredAt ? Date.parse(lastEnteredAt) : -Infinity;
  const departures = sessions.filter(
    (s) => s.scenarioId !== 'before-bed' && Date.parse(s.completedAt) > after
  );
  if (departures.length === 0) {
    return { kind: 'remind', minutesSinceLastCheck: null, lastSession: null };
  }

  const sorted = [...departures].sort(
    (a, b) => new Date(b.completedAt).getTime() - new Date(a.completedAt).getTime()
  );
  const latest = sorted[0];
  const diffMs = now.getTime() - new Date(latest.completedAt).getTime();
  const diffMin = Math.max(0, Math.round(diffMs / 60000));

  if (diffMs >= 0 && diffMs <= windowMinutes * 60 * 1000) {
    return {
      kind:
        latest.missed === undefined
          ? 'remind'
          : isSessionComplete(latest)
            ? 'reassure'
            : 'partial',
      minutesSinceLastCheck: diffMin,
      lastSession: latest,
    };
  }

  return {
    kind: 'remind',
    minutesSinceLastCheck: diffMin,
    lastSession: latest,
  };
}

/** Look at queued returns without consuming them ahead of the foreground merge. */
export function decideHomeExit(
  state: AppPersistedState,
  now: Date,
  pending: PendingGeofenceEvent[] = []
): GeofenceExitDecision {
  const { homeLocation, sessions } = applyGeofenceEvents(state, pending);
  const enteredAt = homeLocation.lastEnteredAt ??
    (homeLocation.lastEvent?.type === 'enter' ? homeLocation.lastEvent.at : undefined);
  return evaluateGeofenceExit(sessions, now, RECENT_CHECK_WINDOW_MINUTES, enteredAt);
}

export function buildGeofenceNotificationCopy(
  decision: GeofenceExitDecision,
  language: Language,
  tone: NotificationTone,
  seed: number = Date.now()
): { title: string; body: string } {
  if (language !== 'tr' && language !== 'en') {
    const pack = getLocalePack(language);
    if (decision.kind === 'partial' && decision.lastSession) {
      const missed = formatMissedTitles(decision.lastSession, language);
      return {
        title: `${pack.ui.appName} 👀`,
        body: pack.ui.home.missedLabel(missed),
      };
    }
    const checked = decision.kind === 'reassure' && Boolean(decision.lastSession);
    const timeStr = decision.lastSession
      ? formatTimeHHMM(decision.lastSession.completedAt)
      : null;
    const count = decision.lastSession?.events.length ?? 0;
    const missedLen = decision.lastSession?.missed?.length ?? 0;
    return pack.dynamic.geofenceCopy(tone, checked, timeStr, count, count + missedLen);
  }

  const appTitle = language === 'en' ? 'Are You Sure?' : 'Emin misin?';
  const pick = <T,>(arr: T[]): T => arr[Math.abs(seed) % arr.length];

  if (decision.kind === 'partial' && decision.lastSession) {
    const missed = formatMissedTitles(decision.lastSession, language);
    return language === 'en'
      ? { title: `${appTitle} Hold up, you skipped something 👀`, body: `Not checked: ${missed}` }
      : { title: `${appTitle} Bir saniye şampiyon 👀`, body: `İşaretlenmedi: ${missed}` };
  }

  if (decision.kind === 'reassure' && decision.lastSession) {
    const timeStr = formatTimeHHMM(decision.lastSession.completedAt);
    const count = decision.lastSession.events.length;

    if (language === 'en') {
      if (tone === 'troll') {
        return {
          title: `Mom approves! ✓`,
          body: pick([
            `Look at you checking all ${count} items at ${timeStr}. Elevator U-turns are officially cancelled!`,
            `All ${count} checks done at ${timeStr}. If your brain panics in 10 minutes, tell it to hush.`,
            `Logged ${count} checks at ${timeStr}. Locksmiths and firefighters get the day off!`,
          ]),
        };
      }
      if (tone === 'friendly') {
        return {
          title: `Relax, you nailed it! ✓`,
          body: pick([
            `Yes friend — you checked all ${count} items at ${timeStr}. Don't even think about turning back!`,
            `All ${count} checks sealed at ${timeStr}. Your brain has zero reason to panic today!`,
            `Done and dusted: ${count} checks at ${timeStr}. Walk away like an action hero.`,
          ]),
        };
      }
      return {
        title: `${appTitle} You're all set ✓`,
        body: `All ${count} checks were logged at ${timeStr}. Have a peaceful day ahead.`,
      };
    }

    if (tone === 'troll') {
      return {
        title: `Anne onaylı çıkış ✓`,
        body: pick([
          `Aferin yavrum, saat ${timeStr}'de ${count} kontrolün hepsini yapmışsın. Asansörden geri dönmek bugün yasak!`,
          `Saat ${timeStr}'de ${count} kaygıya tek tek baktın. Beynin 10 dakika sonra "ya açıksa?" derse inanma!`,
          `${count} kontrol ${timeStr}'de mühürlendi. Çilingir ve itfaiye bugün sensiz kalıyor, yürü!`,
        ]),
      };
    }
    if (tone === 'friendly') {
      return {
        title: `İçin rahat olsun kardeşim ✓`,
        body: pick([
          `Evet, saat ${timeStr} itibarıyla ${count} kontrolün hepsini yaptın. Arkana bile bakma!`,
          `Saat ${timeStr}'de ${count} kaygının tamamı onaylandı. İki durak sonra durup boşluğa dalmana gerek yok!`,
          `${count} kontrol saat ${timeStr}'de kayıtta. Kafa rahat, gün senin!`,
        ]),
      };
    }
    return {
      title: `${appTitle} Her şey kontrol altında ✓`,
      body: `Saat ${timeStr}'de ${count} kontrolünü kaydettin. Huzurlu bir gün seni bekliyor.`,
    };
  }

  if (language === 'en') {
    if (tone === 'troll') {
      return {
        title: `As every mom says… 👀`,
        body: pick([
          `You left home without checking a single thing! Did you lock the door or is the stove still gossiping with the kettle?`,
          `Zero checks before bolting! Hope you didn't just invite the whole neighborhood over.`,
          `You walked out with 0 checks — future-you is already sweating at the bus stop.`,
        ]),
      };
    }
    if (tone === 'friendly') {
      return {
        title: `Hold on — Are You Sure? 👀`,
        body: pick([
          `You just left home without logging a check. Door locked, stove off, keys in pocket?`,
          `Left without tapping a single check! Walking back from the corner does not count as cardio.`,
          `Quick brain check: door locked, AC off, wallet actually in your pocket?`,
        ]),
      };
    }
    return {
      title: `${appTitle} Leaving home?`,
      body: `A quick check before heading far: door, stove, AC, and keys.`,
    };
  }

  if (tone === 'troll') {
    return {
      title: `Bir anne sözü der ki… 👀`,
      body: pick([
        `Yavrum hiçbir şeye bakmadan fırladın! Kapı kilitli mi, ocağın altı kapalı mı? 2 durak sonra geri yürüme!`,
        `Sıfır kontrolle evden çıktın şampiyon! İtfaiyeyi sadece belgesellerde görelim, bir göz at!`,
        `Tek tik bile atmadan uzaklaştın — 10 dakika sonra beynin sorguya çekmeden kontrol et!`,
      ]),
    };
  }
  if (tone === 'friendly') {
    return {
      title: `Dur bir saniye — Emin misin? 👀`,
      body: pick([
        `Evden çıktın ama kontrol kaydı yok! Kapı, ocak, anahtar tamam mı?`,
        `Hiçbir şeye bakmadan fırladın — köşeden geri dönmek kardiyo sayılmaz!`,
        `Evden uzaklaştın: klima boş odaya çalışmıyor değil mi, kapı çift kilit mi?`,
      ]),
    };
  }
  return {
    title: `${appTitle} Kapıyı kilitledin mi?`,
    body: `Evden ayrıldın. Küçük bir kontrol, daha huzurlu bir gün.`,
  };
}

/**
 * Removes expired photoUri references older than `retentionDays` from sessions and returns
 * both updated sessions and the URIs that should be deleted from local storage.
 */
export function pruneExpiredPhotoProofs(
  sessions: CheckSession[],
  retentionDays: PhotoRetentionDays,
  now: Date = new Date()
): { updatedSessions: CheckSession[]; expiredUris: string[] } {
  if (retentionDays === 0) {
    return { updatedSessions: sessions, expiredUris: [] };
  }

  const cutoffMs = now.getTime() - retentionDays * 24 * 60 * 60 * 1000;
  const expiredUris: string[] = [];

  const updatedSessions = sessions.map((session) => {
    let changed = false;
    const events = session.events.map((event) => {
      if (event.photoUri && new Date(event.checkedAt).getTime() < cutoffMs) {
        expiredUris.push(event.photoUri);
        changed = true;
        const { photoUri: _removed, ...rest } = event;
        return rest;
      }
      return event;
    });
    return changed ? { ...session, events } : session;
  });

  return { updatedSessions, expiredUris };
}

/**
 * Computes calm, encouraging peace statistics from session history.
 */
export function computePeaceStats(
  sessions: CheckSession[],
  now: Date = new Date()
): PeaceStats {
  const todayKey = formatLocalDateKey(now);
  let totalChecks = 0;
  let photoProofsCount = 0;
  let todayDepartures = 0;
  let totalDepartures = 0;
  let partialDepartures = 0;
  const uniqueDays = new Set<string>();

  for (const session of sessions) {
    if (isSessionComplete(session)) {
      const dayKey = formatLocalDateKey(new Date(session.completedAt));
      uniqueDays.add(dayKey);
      if (dayKey === todayKey) todayDepartures += 1;
      totalDepartures += 1;
    } else if (session.missed?.length) {
      partialDepartures += 1;
    }
    for (const ev of session.events) {
      totalChecks += 1;
      if (ev.photoUri) photoProofsCount += 1;
    }
  }

  // Consecutive days streak counting backwards from today (or yesterday if not checked yet today)
  let currentStreakDays = 0;
  const cursor = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  if (!uniqueDays.has(formatLocalDateKey(cursor))) {
    cursor.setDate(cursor.getDate() - 1);
  }
  while (uniqueDays.has(formatLocalDateKey(cursor))) {
    currentStreakDays += 1;
    cursor.setDate(cursor.getDate() - 1);
  }

  return {
    totalDepartures,
    partialDepartures,
    totalChecks,
    photoProofsCount,
    currentStreakDays,
    todayDepartures,
  };
}

export interface HistoryDayGroup {
  dateKey: string;
  relativeKind: 'today' | 'yesterday' | 'older';
  displayDate: string;
  sessions: CheckSession[];
  totalChecks: number;
}

export function groupSessionsByDay(
  sessions: CheckSession[],
  language: Language,
  now: Date = new Date()
): HistoryDayGroup[] {
  const todayKey = formatLocalDateKey(now);
  const yesterday = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1);
  const yesterdayKey = formatLocalDateKey(yesterday);

  const sorted = [...sessions].sort(
    (a, b) => new Date(b.completedAt).getTime() - new Date(a.completedAt).getTime()
  );

  const map = new Map<string, CheckSession[]>();
  for (const s of sorted) {
    const key = formatLocalDateKey(new Date(s.completedAt));
    const existing = map.get(key) ?? [];
    existing.push(s);
    map.set(key, existing);
  }

  const locale = getLocaleTag(language);
  const result: HistoryDayGroup[] = [];

  for (const [dateKey, daySessions] of map.entries()) {
    const sampleDate = new Date(daySessions[0].completedAt);
    const relativeKind: HistoryDayGroup['relativeKind'] =
      dateKey === todayKey
        ? 'today'
        : dateKey === yesterdayKey
          ? 'yesterday'
          : 'older';

    const displayDate = sampleDate.toLocaleDateString(locale, {
      day: 'numeric',
      month: 'long',
    });

    const totalChecks = daySessions.reduce((acc, s) => acc + s.events.length, 0);
    result.push({
      dateKey,
      relativeKind,
      displayDate,
      sessions: daySessions,
      totalChecks,
    });
  }

  return result;
}

export interface ProofGalleryItem {
  id: string;
  event: CheckEvent;
  sessionId: string;
  scenarioName: string;
  scenarioNameEn?: string;
}

export function extractRecentProofPhotos(
  sessions: CheckSession[],
  limit = 12
): ProofGalleryItem[] {
  const items: ProofGalleryItem[] = [];
  const sorted = [...sessions].sort(
    (a, b) => new Date(b.completedAt).getTime() - new Date(a.completedAt).getTime()
  );

  for (const session of sorted) {
    for (const ev of session.events) {
      if (ev.photoUri) {
        items.push({
          id: `${session.id}_${ev.id}`,
          event: ev,
          sessionId: session.id,
          scenarioName: session.scenarioName,
          scenarioNameEn: session.scenarioNameEn,
        });
      }
      if (items.length >= limit) return items;
    }
  }
  return items;
}
