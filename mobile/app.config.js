const localHttp = process.env.INTEGRASUS_ALLOW_LOCAL_HTTP === '1';

module.exports = {
  name: 'IntegraSUS',
  slug: 'integrasus-mobile',
  version: '1.0.0',
  platforms: ['android', 'ios', 'web'],
  web: { bundler: 'metro', output: 'single', favicon: './assets/favicon.png' },
  userInterfaceStyle: 'light',
  ios: {
    bundleIdentifier: 'com.integrasus.mobile',
    ...(localHttp && {
      infoPlist: {
        NSAppTransportSecurity: { NSAllowsLocalNetworking: true },
        NSLocalNetworkUsageDescription: 'Conectar à API do IntegraSUS na rede local.',
      },
    }),
  },
  android: { package: 'com.integrasus.mobile' },
  plugins: [
    'expo-secure-store',
    'expo-font',
    'expo-sharing',
    ...(localHttp ? [['expo-build-properties', { android: { usesCleartextTraffic: true } }]] : []),
  ],
};
