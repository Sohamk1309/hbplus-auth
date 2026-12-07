import type { ConfigContext, ExpoConfig } from 'expo/config';

/**
 * Extends app.json with the Google Sign-In config plugin.
 *
 * iOS needs the *reversed* iOS OAuth client ID as a URL scheme. It is derived
 * from EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID so no IDs are hard-coded here.
 * Android does not use this value.
 */
function getIosUrlScheme(): string {
  const iosClientId = process.env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID;

  if (!iosClientId) {
    return 'com.googleusercontent.apps.not-configured';
  }

  const id = iosClientId.replace('.apps.googleusercontent.com', '');
  return `com.googleusercontent.apps.${id}`;
}

export default ({ config }: ConfigContext): ExpoConfig => ({
  ...(config as ExpoConfig),
  plugins: [
    ...(config.plugins ?? []),
    [
      '@react-native-google-signin/google-signin',
      { iosUrlScheme: getIosUrlScheme() },
    ],
  ],
});
