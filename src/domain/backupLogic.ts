import type { AppPersistedState } from '../types/models';

export const BACKUP_FORMAT_ID = 'emin-misin-backup-v1';

export interface AppBackupEnvelope {
  format: typeof BACKUP_FORMAT_ID;
  exportedAt: string;
  appVersion: string;
  state: AppPersistedState;
}

export interface BackupParseResult {
  ok: boolean;
  state?: AppPersistedState;
  summary?: {
    scenariosCount: number;
    sessionsCount: number;
    customItemsCount: number;
  };
  errorCode?: 'empty' | 'invalid-json' | 'invalid-schema';
}

/**
 * Serializes the full local app state into a portable, human-readable JSON backup.
 * Strips ephemeral in-flight capture flags so restored state is always clean.
 */
export function serializeAppBackup(
  state: AppPersistedState,
  now: Date = new Date()
): string {
  const cleanActiveEntries = Object.fromEntries(
    Object.entries(state.active.entries).map(([id, entry]) => [
      id,
      entry.locationStatus === 'capturing'
        ? { ...entry, locationStatus: undefined }
        : entry,
    ])
  );

  const envelope: AppBackupEnvelope = {
    format: BACKUP_FORMAT_ID,
    exportedAt: now.toISOString(),
    appVersion: '1.0.0',
    state: {
      ...state,
      active: {
        ...state.active,
        entries: cleanActiveEntries,
      },
    },
  };

  return JSON.stringify(envelope, null, 2);
}

/**
 * Validates and parses a JSON backup string without risking state corruption.
 * Merges missing fields safely against `fallback` so older backups stay forward-compatible.
 */
export function parseAppBackup(
  rawJson: string,
  fallback: AppPersistedState
): BackupParseResult {
  const trimmed = rawJson.trim();
  if (!trimmed) {
    return { ok: false, errorCode: 'empty' };
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(trimmed);
  } catch {
    return { ok: false, errorCode: 'invalid-json' };
  }

  if (!parsed || typeof parsed !== 'object') {
    return { ok: false, errorCode: 'invalid-schema' };
  }

  const obj = parsed as Partial<AppBackupEnvelope> & Partial<AppPersistedState>;
  const candidate: Partial<AppPersistedState> | undefined =
    obj.format === BACKUP_FORMAT_ID && obj.state && typeof obj.state === 'object'
      ? obj.state
      : Array.isArray(obj.scenarios)
        ? obj
        : undefined;

  if (
    !candidate ||
    !Array.isArray(candidate.scenarios) ||
    candidate.scenarios.length === 0
  ) {
    return { ok: false, errorCode: 'invalid-schema' };
  }

  const validScenarios = candidate.scenarios.filter(
    (s) =>
      s &&
      typeof s.id === 'string' &&
      typeof s.name === 'string' &&
      Array.isArray(s.items)
  );
  if (validScenarios.length === 0) {
    return { ok: false, errorCode: 'invalid-schema' };
  }

  const activeScenarioId = validScenarios.some(
    (s) => s.id === candidate.active?.scenarioId
  )
    ? candidate.active!.scenarioId
    : validScenarios[0].id;

  const restored: AppPersistedState = {
    version: Math.max(fallback.version, candidate.version ?? fallback.version),
    preferences: {
      ...fallback.preferences,
      ...(candidate.preferences ?? {}),
    },
    scenarios: validScenarios,
    active: {
      ...fallback.active,
      ...(candidate.active ?? {}),
      scenarioId: activeScenarioId,
      entries:
        candidate.active?.entries && typeof candidate.active.entries === 'object'
          ? candidate.active.entries
          : {},
    },
    sessions: Array.isArray(candidate.sessions) ? candidate.sessions : [],
    routines: Array.isArray(candidate.routines)
      ? candidate.routines
      : fallback.routines,
    homeLocation: {
      ...fallback.homeLocation,
      ...(candidate.homeLocation ?? {}),
    },
    weather: {
      ...fallback.weather,
      ...(candidate.weather ?? {}),
      dismissedItemIds: Array.isArray(candidate.weather?.dismissedItemIds)
        ? candidate.weather.dismissedItemIds
        : [],
    },
    smartAlerts: {
      enabled: candidate.smartAlerts?.enabled ?? true,
      dismissedDateKey: candidate.smartAlerts?.dismissedDateKey ?? null,
      dismissedItemIds: Array.isArray(candidate.smartAlerts?.dismissedItemIds)
        ? candidate.smartAlerts.dismissedItemIds
        : [],
    },
    widget: {
      ...fallback.widget,
      ...(candidate.widget ?? {}),
    },
    trollReminders: {
      ...fallback.trollReminders,
      ...(candidate.trollReminders ?? {}),
    },
    customOptionalItems: Array.isArray(candidate.customOptionalItems)
      ? candidate.customOptionalItems
      : [],
    lastParkedLocation: candidate.lastParkedLocation ?? null,
    itemReminders:
      candidate.itemReminders && typeof candidate.itemReminders === 'object'
        ? candidate.itemReminders
        : {},
    itemCountdowns:
      candidate.itemCountdowns && typeof candidate.itemCountdowns === 'object'
        ? candidate.itemCountdowns
        : {},
    quickContact:
      candidate.quickContact && typeof candidate.quickContact === 'object'
        ? {
            name: candidate.quickContact.name ?? '',
            phone: candidate.quickContact.phone ?? '',
          }
        : { name: '', phone: '' },
    criticalOverrides:
      candidate.criticalOverrides &&
      typeof candidate.criticalOverrides === 'object'
        ? candidate.criticalOverrides
        : {},
  };

  return {
    ok: true,
    state: restored,
    summary: {
      scenariosCount: restored.scenarios.length,
      sessionsCount: restored.sessions.length,
      customItemsCount: restored.customOptionalItems.length,
    },
  };
}
