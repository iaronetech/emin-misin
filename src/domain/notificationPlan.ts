import type { ItemReminderConfig, RoutineReminder, Scenario } from '../types/models';

export function activeRoutines(routines: RoutineReminder[], scenarios: Scenario[]): RoutineReminder[] {
  const ids = new Set(scenarios.map((s) => s.id));
  return routines.filter((r) => r.enabled && r.weekdays.length > 0 && ids.has(r.scenarioId));
}

/** All supported intervals divide the day. Calendar slots keep the original
 * local reminder time even after a plan is restored or its wording changes. */
export function intervalSlots(reminder: ItemReminderConfig): string[] {
  const anchor = new Date(reminder.intervalStartedAt ?? '');
  const hours = reminder.intervalHours;
  if (!Number.isFinite(anchor.getTime()) || !Number.isInteger(hours) || hours <= 0 || 24 % hours) {
    return [];
  }
  const minute = String(anchor.getMinutes()).padStart(2, '0');
  return Array.from({ length: 24 / hours }, (_, index) => {
    const hour = anchor.getHours() % hours + index * hours;
    return String(hour).padStart(2, '0') + ':' + minute;
  });
}

export function withIntervalStart(
  config: ItemReminderConfig,
  current?: ItemReminderConfig,
  now: Date = new Date()
): ItemReminderConfig {
  if (!config.enabled || config.mode !== 'interval') {
    return { ...config, intervalStartedAt: undefined };
  }
  const unchanged = current?.enabled && current.mode === 'interval' &&
    config.intervalHours === current.intervalHours;
  return {
    ...config,
    intervalStartedAt: unchanged && current.intervalStartedAt
      ? current.intervalStartedAt
      : now.toISOString(),
  };
}

interface Alarm {
  identifier: string;
  trigger?: unknown;
  content: {
    title?: string | null;
    body?: string | null;
    data?: Record<string, unknown> | null;
  };
}

function ownedAlarm(alarm: Alarm) {
  const data = alarm.content.data;
  // The previous version used random identifiers. Only retire our own requests.
  return alarm.identifier.startsWith('emin:') || typeof data?.routineId === 'string' ||
    data?.kind === 'item-countdown' || data?.kind === 'item-reminder' ||
    data?.kind === 'troll-inactive-weather';
}

function matches(actual: Alarm | undefined, planned: Alarm) {
  return actual && actual.content.data?.schedule === planned.content.data?.schedule &&
    actual.content.title === planned.content.title && actual.content.body === planned.content.body;
}

function intervalSeconds(trigger: unknown) {
  if (trigger && typeof trigger === 'object' && 'type' in trigger &&
      trigger.type === 'timeInterval' && 'seconds' in trigger) return trigger.seconds;
  return null;
}

function isLegacyInterval(previous: Alarm, planned: Alarm) {
  // On first upgrade an existing repeating request is the only source of
  // truth about the next dose. Keep its OS identifier until the user edits it.
  return planned.content.data?.kind === 'item-reminder' &&
    previous.content.data?.kind === 'item-reminder' && !previous.content.data.schedule &&
    previous.content.data.itemId === planned.content.data.itemId &&
    intervalSeconds(planned.trigger) != null &&
    intervalSeconds(previous.trigger) === intervalSeconds(planned.trigger);
}

/** Reconcile by identifier. The Expo API returns different trigger shapes on
 * Android and iOS, so compare our own schedule metadata, then verify with the OS. */
export async function reconcileAlarms<T extends Alarm>(
  planned: T[],
  device: {
    list: () => Promise<Alarm[]>;
    cancel: (id: string) => Promise<void>;
    schedule: (alarm: T) => Promise<string>;
  }
) {
  const previous = await device.list();
  const existing = new Map(previous.map((a) => [a.identifier, a]));
  const desired = new Map<string, Alarm>();
  const changed: T[] = [];
  for (const request of planned) {
    const current = existing.get(request.identifier);
    const legacy = !current && previous.find((old) => isLegacyInterval(old, request));
    if (legacy) {
      desired.set(legacy.identifier, legacy);
    } else {
      desired.set(request.identifier, request);
      if (!matches(current, request)) changed.push(request);
    }
  }
  const stale = previous.filter((a) => ownedAlarm(a) && !desired.has(a.identifier));
  // One failed alarm must not prevent another from being scheduled.
  await Promise.allSettled(stale.map((a) => device.cancel(a.identifier)));
  await Promise.allSettled(changed.map((a) => device.schedule(a)));
  const after = changed.length || stale.length ? await device.list() : previous;
  const confirmed = new Set(after.filter((a) => {
    const target = desired.get(a.identifier);
    return target && matches(a, target);
  }).map((a) => a.identifier));
  return {
    confirmed,
    failed: confirmed.size !== desired.size ||
      after.some((a) => ownedAlarm(a) && !desired.has(a.identifier)),
  };
}
