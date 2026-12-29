const { AndroidConfig, withAndroidManifest } = require('expo/config-plugins');

// The package's cross-platform plugin also modifies Info.plist. Apply only the
// Android metadata and override the library's default manifest placeholders.
module.exports = function withAndroidRewardedAds(config, { androidAppId }) {
  return withAndroidManifest(config, (mod) => {
    const { Manifest } = AndroidConfig;
    Manifest.ensureToolsAvailable(mod.modResults);
    const application = Manifest.getMainApplicationOrThrow(mod.modResults);
    for (const [key, value] of Object.entries({
      APPLICATION_ID: androidAppId,
      DELAY_APP_MEASUREMENT_INIT: 'true',
      'flag.OPTIMIZE_INITIALIZATION': 'true',
      'flag.OPTIMIZE_AD_LOADING': 'true',
    })) {
      const name = 'com.google.android.gms.ads.' + key;
      Manifest.addMetaDataItemToMainApplication(application, name, value);
      const entry = application['meta-data'].find((item) => item.$['android:name'] === name);
      entry.$['tools:replace'] = 'android:value';
    }
    return mod;
  });
};
