import { Platform } from 'react-native';
import type { RewardMode, RewardResult } from './rewardedAdFlow';

export type { RewardMode, RewardResult } from './rewardedAdFlow';

export const rewardMode: RewardMode = Platform.OS === 'web' ? 'preview' : 'unavailable';

// Web preview belongs to the UI. A simulated ad never produces an SDK reward.
export async function showRewardedAd(signal?: AbortSignal, _onEarned?: () => void): Promise<RewardResult> {
  return signal?.aborted ? 'closed' : 'unavailable';
}

export async function openAdPrivacyOptions(_signal?: AbortSignal): Promise<boolean> {
  return false;
}
