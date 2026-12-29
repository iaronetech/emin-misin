// These are public AdMob placement identifiers. Credentials do not belong in Expo config.
const TEST_APP_ID = 'ca-app-pub-3940256099942544~3347511713';

module.exports = ({ config }) => {
  const mode = process.env.ADMOB_MODE || 'test';
  if (!['test', 'live', 'off'].includes(mode)) {
    throw new Error('ADMOB_MODE must be test, live or off.');
  }
  // A sideloaded test build must not replace a Play installation or share its data.
  if (process.env.EMIN_ANDROID_PREVIEW === '1') {
    if (mode === 'live') throw new Error('Preview APKs cannot use live ads.');
    const locales = Object.entries(config.locales ?? {}).map(([lang, file]) => {
      const locale = typeof file === 'string' ? require(file) : file;
      const appName = locale.android?.app_name ?? config.name;
      return [lang, { ...locale, android: { ...locale.android, app_name: appName + ' Test' } }];
    });
    config = {
      ...config,
      name: config.name + ' Test',
      scheme: config.scheme + 'test',
      android: { ...config.android, package: config.android.package + '.preview' },
      locales: Object.fromEntries(locales),
    };
  }

  const rewardedAds = { mode };
  let androidAppId = TEST_APP_ID;
  if (mode === 'live') {
    const app = process.env.ADMOB_ANDROID_APP_ID ?? '';
    const unit = process.env.ADMOB_ANDROID_REWARDED_ID ?? '';
    const publisher = /^ca-app-pub-(\d{16})~\d{10}$/.exec(app)?.[1];
    if (
      !publisher ||
      publisher === '3940256099942544' ||
      publisher !== /^ca-app-pub-(\d{16})\/\d{10}$/.exec(unit)?.[1]
    ) {
      throw new Error(
        'Live ads require ADMOB_ANDROID_APP_ID and ADMOB_ANDROID_REWARDED_ID from the same non-test publisher.'
      );
    }
    androidAppId = app;
    rewardedAds.unitId = unit;
  }

  return {
    ...config,
    extra: { ...config.extra, rewardedAds },
    plugins: mode === 'off' ? config.plugins : [
      ...(config.plugins ?? []),
      ['./plugins/withAndroidRewardedAds.js', { androidAppId }],
    ],
  };
};
