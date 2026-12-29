import Constants, { ExecutionEnvironment } from 'expo-constants';
import { AppState } from 'react-native';
import { createRewardedAdFlow, type RewardMode } from './rewardedAdFlow';

export type { RewardMode, RewardResult } from './rewardedAdFlow';

const config = Constants.expoConfig?.extra?.rewardedAds;
const unitId = config?.unitId;

function androidMode(): RewardMode {
  if (Constants.executionEnvironment === ExecutionEnvironment.StoreClient) return 'unavailable';
  if (config?.mode === 'test') return 'test';
  if (config?.mode !== 'live' || typeof unitId !== 'string' ||
    !/^ca-app-pub-\d{16}\/\d{10}$/.test(unitId)) return 'unavailable';
  return __DEV__ ? 'test' : 'live';
}

export const rewardMode = androidMode();
export const { showRewardedAd, openAdPrivacyOptions } = createRewardedAdFlow(
  rewardMode,
  unitId,
  // The package requires native TurboModules on import. Keep it out of Expo Go
  // and load only when a user explicitly requests a reward or privacy options.
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  () => require('react-native-google-mobile-ads'),
  () => AppState.currentState === 'active'
);
