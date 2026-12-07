/**
 * Central place for every authentication / access-control setting.
 *
 * The allowed domain can be overridden with EXPO_PUBLIC_ALLOWED_EMAIL_DOMAIN
 * (useful for local testing), but it defaults to the official HB+ domain.
 * NOTE: the client-side check is for UX only. The real enforcement lives in
 * `firestore.rules`, which must use the same domain.
 */
export const ALLOWED_EMAIL_DOMAIN = (
  process.env.EXPO_PUBLIC_ALLOWED_EMAIL_DOMAIN || 'hbplus.fit'
)
  .trim()
  .toLowerCase()
  .replace(/^@/, '');

export const ACCESS_RESTRICTED_MESSAGE =
  'Access restricted. Please login using your official domain email.';

export type UserRole = 'admin' | 'user';

export const USER_ROLES: readonly UserRole[] = ['admin', 'user'] as const;

/**
 * Returns true only for a verified email that belongs exactly to the
 * allowed domain. `endsWith('@domain')` (with the "@") prevents look-alike
 * domains such as `user@evilhbplus.fit` or `user@hbplus.fit.attacker.com`.
 */
export function isAllowedEmail(
  email: string | null | undefined,
  emailVerified: boolean
): boolean {
  if (!email || !emailVerified) {
    return false;
  }

  const normalized = email.trim().toLowerCase();
  return normalized.endsWith(`@${ALLOWED_EMAIL_DOMAIN}`);
}
