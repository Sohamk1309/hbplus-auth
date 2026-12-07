import type { User } from 'firebase/auth';
import {
  collection,
  doc,
  getDocs,
  orderBy,
  query,
  runTransaction,
  serverTimestamp,
  Timestamp,
  updateDoc,
} from 'firebase/firestore';

import { isAllowedEmail, type UserRole } from '@/constants/auth';
import { db } from '@/lib/firebase';

export type UserProfile = {
  uid: string;
  displayName: string;
  email: string;
  photoURL: string | null;
  role: UserRole;
  createdAt: Date | null;
  lastLoginAt: Date | null;
};

function toDate(value: unknown): Date | null {
  return value instanceof Timestamp ? value.toDate() : null;
}

function toRole(value: unknown): UserRole {
  return value === 'admin' ? 'admin' : 'user';
}

function toProfile(uid: string, data: Record<string, unknown>): UserProfile {
  return {
    uid,
    displayName: (data.displayName as string) || 'HB+ Member',
    email: (data.email as string) || '',
    photoURL: (data.photoURL as string | null) ?? null,
    role: toRole(data.role),
    createdAt: toDate(data.createdAt),
    lastLoginAt: toDate(data.lastLoginAt),
  };
}

/**
 * Creates the user's Firestore profile on first login, or refreshes it on
 * later logins. Returns the stored role. New users always start as 'user';
 * roles can only be changed by an admin (enforced in firestore.rules).
 */
export async function createOrUpdateUserProfile(
  user: User
): Promise<UserProfile> {
  if (!isAllowedEmail(user.email, user.emailVerified)) {
    throw new Error('Only verified HB+ accounts can access the database.');
  }

  const userRef = doc(db, 'users', user.uid);

  const profileData = {
    displayName: user.displayName?.trim() || 'HB+ Member',
    email: user.email ?? '',
    photoURL: user.photoURL ?? null,
    lastLoginAt: serverTimestamp(),
  };

  const role = await runTransaction(db, async (transaction) => {
    const snapshot = await transaction.get(userRef);

    if (snapshot.exists()) {
      // Update profile details without changing the existing role.
      transaction.update(userRef, profileData);
      return toRole(snapshot.data().role);
    }

    // New members receive the default user role.
    transaction.set(userRef, {
      ...profileData,
      role: 'user',
      createdAt: serverTimestamp(),
    });
    return 'user' as const;
  });

  return {
    uid: user.uid,
    displayName: profileData.displayName,
    email: profileData.email,
    photoURL: profileData.photoURL,
    role,
    createdAt: null,
    lastLoginAt: new Date(),
  };
}

/** Admin only: firestore.rules reject this query for regular users. */
export async function listAllUsers(): Promise<UserProfile[]> {
  const snapshot = await getDocs(
    query(collection(db, 'users'), orderBy('createdAt', 'desc'))
  );

  return snapshot.docs.map((d) => toProfile(d.id, d.data()));
}

/** Admin only: firestore.rules allow admins to change other users' roles. */
export async function updateUserRole(
  uid: string,
  role: UserRole
): Promise<void> {
  await updateDoc(doc(db, 'users', uid), { role });
}
