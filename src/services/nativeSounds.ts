import type { NotificationSoundId } from '../types/models';

/** Web plays sounds through the browser; see nativeSounds.native.ts for iOS/Android. */
export async function playNativeSound(_soundId: NotificationSoundId): Promise<boolean> {
  return false;
}
