import {
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
} from 'firebase/auth';

import { auth } from '@/lib/firebase';
import type { GoogleSignInResult } from '@/lib/google-auth.types';

/**
 * Web: Firebase handles the whole Google OAuth 2.0 flow in a popup.
 * Firebase stores and refreshes the ID token itself (IndexedDB), so the app
 * never touches raw tokens.
 */
export async function signInWithGoogle(): Promise<GoogleSignInResult> {
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: 'select_account' });

  try {
    await signInWithPopup(auth, provider);
    return 'success';
  } catch (error) {
    const code = (error as { code?: string }).code;

    if (
      code === 'auth/popup-closed-by-user' ||
      code === 'auth/cancelled-popup-request'
    ) {
      return 'cancelled';
    }

    throw error;
  }
}

export async function signOutFromGoogle(): Promise<void> {
  await signOut(auth);
}
