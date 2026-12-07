
import { useState } from 'react';
import {
    ActivityIndicator,
        Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View,
    useWindowDimensions,
} from 'react-native';

import { DMSerifDisplay_400Regular } from '@expo-google-fonts/dm-serif-display';
import {
    Manrope_400Regular,
    Manrope_500Medium,
    Manrope_600SemiBold,
    Manrope_700Bold,
    Manrope_800ExtraBold,
} from '@expo-google-fonts/manrope';
import { useFonts } from 'expo-font';

import { ALLOWED_EMAIL_DOMAIN } from '@/constants/auth';
import { useAuth } from '@/contexts/auth-context';
import { signInWithGoogle } from '@/lib/google-auth';

function getSignInErrorMessage(error: unknown): string {
  const code = (error as { code?: string }).code;

  switch (code) {
    case 'auth/popup-blocked':
      return 'Your browser blocked the sign-in popup. Please allow popups and try again.';
    case 'auth/unauthorized-domain':
      return 'This website domain is not authorized in Firebase.';
    case 'auth/network-request-failed':
      return 'Network error. Check your connection and try again.';
    case 'app/play-services-unavailable':
      return 'Google Play Services is unavailable on this device.';
    case 'app/missing-google-config':
      return 'Google Sign-In is not configured for this build.';
    default:
      console.error('Google sign-in error:', error);
      return 'Unable to sign in right now. Please try again.';
  }
}

const COLORS = {
  petrol: '#19343B',
  teal: '#6D9990',
  ivory: '#F5F3EC',
  charcoal: '#252F30',
  sage: '#DFE9E2',
  white: '#FFFFFF',
  muted: '#78817D',
  border: '#E3E4DC',
  errorBackground: '#F9E9E7',
  errorText: '#963F38',
};

export default function SignInScreen() {
  const { width } = useWindowDimensions();
  const isWideScreen = width >= 850;

  const { accessError, clearAccessError, isVerifying } = useAuth();

  const [isSigningIn, setIsSigningIn] = useState(false);
  const isBusy = isSigningIn || isVerifying;
  const [localError, setLocalError] = useState<string | null>(null);

  const [fontsLoaded] = useFonts({
    Manrope_400Regular,
    Manrope_500Medium,
    Manrope_600SemiBold,
    Manrope_700Bold,
    Manrope_800ExtraBold,
    DMSerifDisplay_400Regular,
  });

  const handleGoogleSignIn = async () => {
    setLocalError(null);
    clearAccessError();

    try {
      setIsSigningIn(true);

      const result = await signInWithGoogle();

      if (result === 'cancelled') {
        setLocalError('Sign-in was cancelled. Please try again.');
      }

      // On success, AuthContext verifies the official email domain,
      // creates the Firestore profile and unlocks the protected routes.
    } catch (error) {
      setLocalError(getSignInErrorMessage(error));
    } finally {
      setIsSigningIn(false);
    }
  };

  if (!fontsLoaded) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color={COLORS.petrol} />
      </View>
    );
  }

  const displayedError = accessError || localError;

  return (
    <ScrollView
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
    >
      <View
        style={[
          styles.page,
          isWideScreen && styles.widePage,
        ]}
      >
        {/* Brand header */}

        <View style={styles.header}>
          <View style={styles.brand}>
            <View style={styles.brandMark}>
              <Text style={styles.brandMarkText}>HB</Text>
              <View style={styles.brandPlus} />
            </View>

            <View>
              <Text style={styles.brandName}>HB PLUS</Text>
              <Text style={styles.brandCaption}>
                HEALTH · PERFORMANCE
              </Text>
            </View>
          </View>

          <Text style={styles.headerLabel}>
            MEMBER ACCESS
          </Text>
        </View>

        {/* Main content */}

        <View
          style={[
            styles.main,
            isWideScreen && styles.wideMain,
          ]}
        >
          {/* Editorial introduction */}

          <View
            style={[
              styles.intro,
              isWideScreen && styles.wideIntro,
            ]}
          >
            <View style={styles.introTop}>
              <View style={styles.smallRule} />
              <Text style={styles.introEyebrow}>
                A HEALTHIER WAY FORWARD
              </Text>
            </View>

            <Text
              style={[
                styles.headline,
                isWideScreen && styles.wideHeadline,
              ]}
            >
              Better health.
              {'\n'}
              <Text style={styles.headlineAccent}>
                Better
              </Text>
              {'\n'}
              possibilities.
            </Text>

            <Text style={styles.introDescription}>
              A dedicated space for the people behind HB+.
              Sign in with your official account to continue
              your journey.
            </Text>

            <View style={styles.statement}>
              <View style={styles.statementLine} />
              <View style={styles.statementContent}>
                <Text style={styles.statementTitle}>
                  BUILT AROUND YOU
                </Text>
                <Text style={styles.statementText}>
                  Your work. Your wellbeing. Your potential.
                </Text>
              </View>
            </View>
          </View>

          {/* Sign-in section */}

          <View
            style={[
              styles.loginSection,
              isWideScreen && styles.wideLoginSection,
            ]}
          >
            <Text style={styles.loginEyebrow}>
              OFFICIAL HB+ ACCOUNT
            </Text>

            <Text style={styles.loginTitle}>
              Welcome back.
            </Text>

            <Text style={styles.loginDescription}>
              Sign in using your registered HB+ Google account.
            </Text>

            <View style={styles.accountNotice}>
              <View style={styles.noticeDot} />

              <View style={styles.noticeContent}>
                <Text style={styles.noticeTitle}>
                  Restricted access
                </Text>
                <Text style={styles.noticeDescription}>
                  Only official @{ALLOWED_EMAIL_DOMAIN} email addresses
                  are permitted.
                </Text>
              </View>
            </View>

            {displayedError ? (
              <View style={styles.errorBox} accessibilityRole="alert">
                <Text style={styles.errorText}>
                  {displayedError}
                </Text>
              </View>
            ) : null}

            <Pressable
              onPress={handleGoogleSignIn}
              disabled={isBusy}
              accessibilityRole="button"
              accessibilityLabel="Login with Google"
              accessibilityState={{ disabled: isBusy, busy: isBusy }}
              style={({ pressed }) => [
                styles.googleButton,
                pressed && styles.googleButtonPressed,
                isBusy && styles.disabledButton,
              ]}
            >
              {isBusy ? (
                <>
                  <ActivityIndicator color={COLORS.white} />
                  <Text style={styles.googleButtonText}>
                    {isVerifying ? 'Verifying your account…' : 'Signing in…'}
                  </Text>
                </>
              ) : (
                <>
                  <View style={styles.googleIconContainer}>
                    <Text style={styles.googleIcon}>G</Text>
                  </View>

                  <Text style={styles.googleButtonText}>
                    Continue with Google
                  </Text>

                  <Text style={styles.buttonArrow}>→</Text>
                </>
              )}
            </Pressable>

            <View style={styles.securityNote}>
              <Text style={styles.securitySymbol}>✓</Text>
              <Text style={styles.securityText}>
                Secure authentication powered by Google.
              </Text>
            </View>
          </View>
        </View>

        {/* Footer */}

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            © {new Date().getFullYear()} HB+ HEALTH & PERFORMANCE
          </Text>

          <Text style={styles.footerRight}>
            PRIVATE MEMBER ACCESS
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  loading: {
    flex: 1,
    backgroundColor: COLORS.ivory,
    alignItems: 'center',
    justifyContent: 'center',
  },

  scrollContent: {
    flexGrow: 1,
    backgroundColor: COLORS.ivory,
  },

  page: {
    flexGrow: 1,
    width: '100%',
    maxWidth: 1440,
    alignSelf: 'center',
    paddingHorizontal: 28,
    paddingTop: 28,
    paddingBottom: 22,
  },

  widePage: {
    paddingHorizontal: 76,
    paddingTop: 38,
    paddingBottom: 30,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBottom: 24,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },

  brand: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },

  brandMark: {
    width: 43,
    height: 43,
    backgroundColor: COLORS.petrol,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },

  brandMarkText: {
    color: COLORS.white,
    fontFamily: 'Manrope_800ExtraBold',
    fontSize: 17,
    letterSpacing: -1,
  },

  brandPlus: {
    position: 'absolute',
    width: 7,
    height: 7,
    backgroundColor: COLORS.teal,
    right: 5,
    top: 5,
  },

  brandName: {
    color: COLORS.petrol,
    fontFamily: 'Manrope_800ExtraBold',
    fontSize: 15,
    letterSpacing: 2,
  },

  brandCaption: {
    color: COLORS.muted,
    fontFamily: 'Manrope_600SemiBold',
    fontSize: 8,
    letterSpacing: 1.3,
    marginTop: 3,
  },

  headerLabel: {
    color: COLORS.muted,
    fontFamily: 'Manrope_700Bold',
    fontSize: 9,
    letterSpacing: 1.7,
  },

  main: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingTop: 64,
    paddingBottom: 64,
    gap: 54,
  },

  wideMain: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 80,
    paddingTop: 90,
    paddingBottom: 110,
  },

  intro: {
    width: '100%',
  },

  wideIntro: {
    flex: 1,
    maxWidth: 650,
  },

  introTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 24,
  },

  smallRule: {
    width: 27,
    height: 2,
    backgroundColor: COLORS.teal,
  },

  introEyebrow: {
    color: COLORS.teal,
    fontFamily: 'Manrope_700Bold',
    fontSize: 10,
    letterSpacing: 2,
  },

  headline: {
    color: COLORS.petrol,
    fontFamily: 'DMSerifDisplay_400Regular',
    fontSize: 53,
    lineHeight: 62,
    letterSpacing: -1,
  },

  wideHeadline: {
    fontSize: 76,
    lineHeight: 86,
  },

  headlineAccent: {
    color: COLORS.teal,
  },

  introDescription: {
    color: COLORS.muted,
    fontFamily: 'Manrope_400Regular',
    fontSize: 14,
    lineHeight: 25,
    maxWidth: 450,
    marginTop: 22,
  },

  statement: {
    flexDirection: 'row',
    gap: 15,
    marginTop: 38,
    alignItems: 'stretch',
  },

  statementLine: {
    width: 2,
    backgroundColor: COLORS.teal,
  },

  statementContent: {
    gap: 5,
  },

  statementTitle: {
    color: COLORS.petrol,
    fontFamily: 'Manrope_800ExtraBold',
    fontSize: 9,
    letterSpacing: 1.6,
  },

  statementText: {
    color: COLORS.muted,
    fontFamily: 'Manrope_400Regular',
    fontSize: 12,
  },

  loginSection: {
    width: '100%',
    padding: 25,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  wideLoginSection: {
    width: 410,
    padding: 34,
  },

  loginEyebrow: {
    color: COLORS.teal,
    fontFamily: 'Manrope_800ExtraBold',
    fontSize: 9,
    letterSpacing: 1.8,
  },

  loginTitle: {
    color: COLORS.petrol,
    fontFamily: 'DMSerifDisplay_400Regular',
    fontSize: 36,
    marginTop: 12,
  },

  loginDescription: {
    color: COLORS.muted,
    fontFamily: 'Manrope_400Regular',
    fontSize: 12,
    lineHeight: 21,
    marginTop: 8,
  },

  accountNotice: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    backgroundColor: COLORS.sage,
    padding: 15,
    marginTop: 28,
    marginBottom: 23,
  },

  noticeDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.teal,
    marginTop: 5,
  },

  noticeContent: {
    flex: 1,
    gap: 5,
  },

  noticeTitle: {
    color: COLORS.petrol,
    fontFamily: 'Manrope_700Bold',
    fontSize: 11,
  },

  noticeDescription: {
    color: COLORS.charcoal,
    fontFamily: 'Manrope_400Regular',
    fontSize: 11,
    lineHeight: 18,
  },

  errorBox: {
    backgroundColor: COLORS.errorBackground,
    padding: 13,
    marginBottom: 18,
    borderLeftWidth: 3,
    borderLeftColor: COLORS.errorText,
  },

  errorText: {
    color: COLORS.errorText,
    fontFamily: 'Manrope_600SemiBold',
    fontSize: 11,
    lineHeight: 18,
  },

  googleButton: {
    minHeight: 54,
    backgroundColor: COLORS.petrol,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 15,
    gap: 12,
  },

  googleButtonPressed: {
    opacity: 0.85,
  },

  disabledButton: {
    opacity: 0.65,
  },

  googleIconContainer: {
    width: 23,
    height: 23,
    borderRadius: 12,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
  },

  googleIcon: {
    color: '#4285F4',
    fontFamily: 'Manrope_800ExtraBold',
    fontSize: 15,
  },

  googleButtonText: {
    color: COLORS.white,
    fontFamily: 'Manrope_700Bold',
    fontSize: 12,
    flex: 1,
  },

  buttonArrow: {
    color: COLORS.white,
    fontSize: 19,
  },

  securityNote: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
    marginTop: 20,
  },

  securitySymbol: {
    color: COLORS.teal,
    fontFamily: 'Manrope_800ExtraBold',
    fontSize: 13,
  },

  securityText: {
    color: COLORS.muted,
    fontFamily: 'Manrope_500Medium',
    fontSize: 9,
  },

  footer: {
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingTop: 19,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },

  footerText: {
    color: COLORS.muted,
    fontFamily: 'Manrope_600SemiBold',
    fontSize: 8,
    letterSpacing: 1,
  },

  footerRight: {
    color: COLORS.muted,
    fontFamily: 'Manrope_600SemiBold',
    fontSize: 8,
    letterSpacing: 1,
    textAlign: 'right',
  },
});
