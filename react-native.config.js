// Exclude iOS in both Expo autolinking and React Native code generation.
module.exports = {
  dependencies: {
    'react-native-google-mobile-ads': {
      platforms: {
        ios: null,
        ...(process.env.ADMOB_MODE === 'off' ? { android: null } : {}),
      },
    },
  },
};
