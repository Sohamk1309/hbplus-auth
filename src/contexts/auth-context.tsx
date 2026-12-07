import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type PropsWithChildren,
} from 'react';

import { onAuthStateChanged, type User } from 'firebase/auth';

import {
  ACCESS_RESTRICTED_MESSAGE,
  isAllowedEmail,
  type UserRole,
} from '@/constants/auth';
import { auth } from '@/lib/firebase';
import { signOutFromGoogle } from '@/lib/google-auth';
import {
  createOrUpdateUserProfile,
  type UserProfile,
} from '@/lib/user-service';

type AuthContextType = {
  /** Firebase user, set only after domain + profile checks pass. */
  user: User | null;
  /** Firestore profile (includes the role). */
  profile: UserProfile | null;
  role: UserRole | null;
  isAdmin: boolean;
  /** True while Firebase restores a saved session on app start. */
  isLoading: boolean;
  /** True while a freshly signed-in account is being verified. */
  isVerifying: boolean;
  accessError: string | null;
  clearAccessError: () => void;
  signOutUser: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: PropsWithChildren) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isVerifying, setIsVerifying] = useState(false);
  const [accessError, setAccessError] = useState<string | null>(null);

  useEffect(() => {
    const rejectUser = async (message: string) => {
      setUser(null);
      setProfile(null);
      setAccessError(message);

      try {
        // Ends the Firebase session (and native Google session on mobile)
        // so no token for a non-allowed account remains on the device.
        await signOutFromGoogle();
      } catch (error) {
        console.error('Failed to sign out rejected user:', error);
      }
    };

    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (!firebaseUser) {
        setUser(null);
        setProfile(null);
        setIsVerifying(false);
        setIsLoading(false);
        return;
      }

      setIsVerifying(true);

      try {
        // 1) Domain check (UX layer — Firestore rules enforce it server-side).
        if (!isAllowedEmail(firebaseUser.email, firebaseUser.emailVerified)) {
          await rejectUser(ACCESS_RESTRICTED_MESSAGE);
          return;
        }

        // 2) Create / refresh the Firestore profile and load the role.
        //    If Firestore rejects the write, access is denied as well.
        const userProfile = await createOrUpdateUserProfile(firebaseUser);

        setProfile(userProfile);
        setUser(firebaseUser);
        setAccessError(null);
      } catch (error) {
        console.error('Failed to verify user:', error);
        await rejectUser(
          'Unable to load your HB+ account. Please try signing in again.'
        );
      } finally {
        setIsVerifying(false);
        setIsLoading(false);
      }
    });

    return unsubscribe;
  }, []);

  const clearAccessError = useCallback(() => setAccessError(null), []);

  const signOutUser = useCallback(async () => {
    await signOutFromGoogle();
    setUser(null);
    setProfile(null);
  }, []);

  const value = useMemo<AuthContextType>(
    () => ({
      user,
      profile,
      role: profile?.role ?? null,
      isAdmin: profile?.role === 'admin',
      isLoading,
      isVerifying,
      accessError,
      clearAccessError,
      signOutUser,
    }),
    [user, profile, isLoading, isVerifying, accessError, clearAccessError, signOutUser]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }

  return context;
}
