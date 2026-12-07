import {
  GoogleSignin,
  isErrorWithCode,
  isSuccessResponse,
  statusCodes,
} from '@react-native-google-signin/google-signin';
import {
  GoogleAuthProvider,
  signInWithCredential,
  signOut,
} from 'firebase/auth';

import { auth } from '@/lib/firebase';
import type { GoogleSignInResult } from '@/lib/google-auth.types';

let isConfigured = false;

function ensureConfigured() {
  if (isConfigured) {
    return;
  }

  const webClientId = process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID;

  if (!webClientId) {
    throw Object.assign(
      new Error('EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID is not set.'),
      { code: 'app/missing-google-config' }
    );
  }

  GoogleSignin.configure({
    // The *web* client ID is required so Google returns an ID token
    // whose audience Firebase Auth accepts.
    webClientId,
    iosClientId: process.env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID || undefined,
  });

  isConfigured = true;
}

/**
 * Android / iOS: native Google account picker -> Google ID token ->
 * exchanged for a Firebase session with signInWithCredential.
 * The Google ID token is used once and never stored by the app; Firebase
 * persists its own session in AsyncStorage and refreshes it automatically.
 */
export async function signInWithGoogle(): Promise<GoogleSignInResult> {
  ensureConfigured();

  try {
    await GoogleSignin.hasPlayServices({ showPlayServicesUpdateDialog: true });

    const response = await GoogleSignin.signIn();

    if (!isSuccessResponse(response)) {
      return 'cancelled';
    }

    const { idToken } = response.data;

    if (!idToken) {
      throw Object.assign(new Error('Google did not return an ID token.'), {
        code: 'app/missing-id-token',
      });
    }

    const credential = GoogleAuthProvider.credential(idToken);
    await signInWithCredential(auth, credential);

    return 'success';
  } catch (error) {
    if (isErrorWithCode(error)) {
      if (error.code === statusCodes.IN_PROGRESS) {
        return 'cancelled';
      }

      if (error.code === statusCodes.PLAY_SERVICES_NOT_AVAILABLE) {
        throw Object.assign(new Error(error.message), {
          code: 'app/play-services-unavailable',
        });
      }
    }

    throw error;
  }
}

/**
 * Signs out of Firebase *and* the native Google session, so the account
 * picker is shown again next time (lets a rejected user pick another account).
 */
export async function signOutFromGoogle(): Promise<void> {
  try {
    if (isConfigured) {
      await GoogleSignin.signOut();
    }
  } catch (error) {
    console.warn('Google native sign-out failed:', error);
  } finally {
    await signOut(auth);
  }
}
