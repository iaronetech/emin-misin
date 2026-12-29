import type { RewardPack } from '../domain/rewardPacks';

export type RewardMode = 'test' | 'live' | 'preview' | 'unavailable';
export type RewardResult = 'earned' | 'closed' | 'failed' | 'unavailable' | 'consent';
type AdsSdk = typeof import('react-native-google-mobile-ads');

const REQUEST_TIMEOUT = 20_000;
const PRESENTATION_TIMEOUT = 5 * 60_000;

// An update may turn off ads while this installation still owns themes and sounds.
export function canOpenRewards(mode: RewardMode, unlockedPacks?: readonly RewardPack[]): boolean {
  return mode !== 'unavailable' || !!unlockedPacks?.length;
}

// Bound each native call separately. A late response must never advance to
// another step, especially presenting a form or ad after the user left.
async function waitFor<T>(start: () => Promise<T>, timeout: number, signal?: AbortSignal) {
  if (signal?.aborted) throw new Error('Cancelled');
  let timer: ReturnType<typeof setTimeout> | undefined;
  let cancel: () => void;
  const deadline = new Promise<never>((_, reject) => {
    cancel = () => reject(new Error('Cancelled'));
    signal?.addEventListener('abort', cancel);
    timer = setTimeout(() => reject(new Error('Timed out')), timeout);
  });
  try {
    return await Promise.race([start(), deadline]);
  } finally {
    clearTimeout(timer);
    signal?.removeEventListener('abort', cancel!);
  }
}

function present(
  sdk: AdsSdk,
  unitId: string,
  isActive: () => boolean,
  signal?: AbortSignal,
  onEarned?: () => void
): Promise<RewardResult> {
  if (signal?.aborted || !isActive()) return Promise.resolve('closed');
  const ad = sdk.RewardedAd.createForAdRequest(unitId, { requestNonPersonalizedAdsOnly: true });
  return new Promise((resolve) => {
    let showing = false;
    let earned = false;
    let finished = false;
    let timer = setTimeout(() => finish('failed'), REQUEST_TIMEOUT);

    function cancel() {
      if (!showing) finish('closed');
    }

    function finish(result: RewardResult) {
      if (finished) return;
      finished = true;
      clearTimeout(timer);
      signal?.removeEventListener('abort', cancel);
      try {
        // v17 destroy removes both JS and native subscriptions and releases inventory.
        ad.destroy();
      } catch {
        // Cleanup failures must not discard a reward the SDK already confirmed.
      }
      resolve(earned ? 'earned' : result);
    }

    try {
      signal?.addEventListener('abort', cancel);
      ad.addAdEventListener(sdk.AdEventType.ERROR, () => finish('failed'));
      ad.addAdEventListener(sdk.AdEventType.CLOSED, () => finish('closed'));
      ad.addAdEventListener(sdk.RewardedAdEventType.EARNED_REWARD, () => {
        if (finished || !showing || earned) return;
        // The user may leave the app from the end card. Credit now, but keep
        // the presentation lock and listeners until close, failure or timeout.
        earned = true;
        onEarned?.();
      });
      ad.addAdEventListener(sdk.RewardedAdEventType.LOADED, () => {
        if (finished || showing) return;
        if (signal?.aborted || !isActive()) return finish('closed');
        showing = true;
        clearTimeout(timer);
        timer = setTimeout(() => finish('failed'), PRESENTATION_TIMEOUT);
        try {
          void ad.show().catch(() => finish('failed'));
        } catch {
          finish('failed');
        }
      });
      ad.load();
    } catch {
      finish('failed');
    }
  });
}

export function createRewardedAdFlow(
  mode: RewardMode,
  unitId: string | undefined,
  loadSdk: () => AdsSdk,
  isActive: () => boolean
) {
  let busy = false;
  let initialized = false;
  const available = mode === 'test' || (mode === 'live' && !!unitId);

  async function showRewardedAd(signal?: AbortSignal, onEarned?: () => void): Promise<RewardResult> {
    if (!available || busy) return 'unavailable';
    if (signal?.aborted || !isActive()) return 'closed';
    busy = true;
    let failure: RewardResult = 'unavailable';
    try {
      const sdk = loadSdk();
      const consent = sdk.AdsConsent;
      failure = 'consent';
      await waitFor(() => consent.requestInfoUpdate(), REQUEST_TIMEOUT, signal);
      if (!isActive()) return 'closed';
      const info = await waitFor(
        () => consent.loadAndShowConsentFormIfRequired(), PRESENTATION_TIMEOUT, signal
      );
      if (!info.canRequestAds) return 'consent';

      failure = 'failed';
      if (!initialized) {
        const ads = sdk.MobileAds();
        await waitFor(() => ads.setRequestConfiguration({
          maxAdContentRating: sdk.MaxAdContentRating.G,
        }), REQUEST_TIMEOUT, signal);
        await waitFor(() => ads.initialize(), REQUEST_TIMEOUT, signal);
        initialized = true;
      }
      return await present(sdk, mode === 'test' ? sdk.TestIds.REWARDED : unitId!, isActive, signal, onEarned);
    } catch {
      return signal?.aborted ? 'closed' : failure;
    } finally {
      busy = false;
    }
  }

  async function openAdPrivacyOptions(signal?: AbortSignal): Promise<boolean> {
    if (busy || !available || signal?.aborted || !isActive()) return false;
    busy = true;
    try {
      const sdk = loadSdk();
      const info = await waitFor(() => sdk.AdsConsent.requestInfoUpdate(), REQUEST_TIMEOUT, signal);
      if (signal?.aborted || !isActive() || info.privacyOptionsRequirementStatus !==
        sdk.AdsConsentPrivacyOptionsRequirementStatus.REQUIRED) return false;
      // Once presented, UMP owns the form. Keep other SDK calls blocked until it closes.
      await waitFor(() => sdk.AdsConsent.showPrivacyOptionsForm(), PRESENTATION_TIMEOUT);
      return true;
    } catch {
      return false;
    } finally {
      busy = false;
    }
  }

  return { showRewardedAd, openAdPrivacyOptions };
}
