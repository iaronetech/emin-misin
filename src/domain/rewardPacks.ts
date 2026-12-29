import type { NotificationSoundId, UserPreferences } from '../types/models';

export const REWARD_PACKS = [
  'lagoon', 'sunset', 'aurora',
  'blossom', 'forest', 'harbor',
  'dunes', 'neon', 'lavender',
  'reef', 'alpine', 'cappadocia',
] as const;
export type RewardPack = (typeof REWARD_PACKS)[number];
export type RewardTier = 'standard' | 'special' | 'legendary';

export const rewardTiers: Record<RewardPack, RewardTier> = {
  lagoon: 'standard', sunset: 'standard', aurora: 'legendary',
  blossom: 'special', forest: 'standard', harbor: 'special',
  dunes: 'special', neon: 'legendary', lavender: 'standard',
  reef: 'special', alpine: 'legendary', cappadocia: 'legendary',
};
const requiredByTier = { standard: 1, special: 2, legendary: 4 };

export function isRewardPack(value: unknown): value is RewardPack {
  return REWARD_PACKS.some((id) => id === value);
}

// Reaching the threshold is recorded only in unlockedPacks. A corrupt counter
// must never become an unlock or put a pack one reward away from unlocking.
function partialCount(progress: unknown, pack: RewardPack): number {
  if (!progress || typeof progress !== 'object' || Array.isArray(progress) ||
      !Object.prototype.hasOwnProperty.call(progress, pack)) return 0;
  const value = (progress as Record<string, unknown>)[pack];
  return typeof value === 'number' && Number.isInteger(value) &&
    value > 0 && value < requiredByTier[rewardTiers[pack]] ? value : 0;
}

export function rewardProgress(prefs: UserPreferences, pack: RewardPack) {
  const required = requiredByTier[rewardTiers[pack]];
  const unlocked = !!prefs.unlockedPacks?.includes(pack);
  const earned = unlocked ? required : partialCount(prefs.rewardProgress, pack);
  return { earned, required, unlocked };
}

export function soundAvailable(prefs: UserPreferences, sound: NotificationSoundId) {
  return !isRewardPack(sound) || !!prefs.unlockedPacks?.includes(sound);
}

// Only this installation's record can grant a pack. JSON imports and undo
// carry choices, never the authority to add or remove rewards.
export function withDevicePacks(
  prefs: UserPreferences,
  local: unknown,
  localProgress?: unknown
): UserPreferences {
  const packs = Array.isArray(local) ? REWARD_PACKS.filter((id) => local.includes(id)) : [];
  const result = { ...prefs, unlockedPacks: packs };
  const progress: Partial<Record<RewardPack, number>> = {};
  for (const id of REWARD_PACKS) {
    const count = partialCount(localProgress, id);
    if (count && !packs.includes(id)) progress[id] = count;
  }
  if (Object.keys(progress).length) result.rewardProgress = progress;
  else delete result.rewardProgress;
  if (!isRewardPack(result.themePack) || !packs.includes(result.themePack)) {
    delete result.themePack;
  }
  if (!soundAvailable(result, result.notificationSound)) result.notificationSound = 'door-lock';
  return result;
}

/** Credit one completed reward and unlock only when its tier is complete. */
export function unlockPack(prefs: UserPreferences, pack: RewardPack): UserPreferences {
  if (!isRewardPack(pack)) return prefs;
  const { earned, required, unlocked } = rewardProgress(prefs, pack);
  if (unlocked) return prefs;
  const packs = prefs.unlockedPacks ?? [];
  if (earned + 1 === required) {
    return withDevicePacks(prefs, [...packs, pack], prefs.rewardProgress);
  }
  return withDevicePacks(prefs, packs, { ...prefs.rewardProgress, [pack]: earned + 1 });
}

export function selectTheme(prefs: UserPreferences, pack?: RewardPack): UserPreferences {
  if (pack && !prefs.unlockedPacks?.includes(pack)) return prefs;
  return { ...prefs, themePack: pack };
}
