/**
 * Platform-specific Google sign-in.
 *
 * Metro picks `google-auth.web.ts` for the browser build and
 * `google-auth.native.ts` for Android / iOS, so the native Google Sign-In
 * module is never bundled into the web app. This file only exists so
 * TypeScript can resolve `@/lib/google-auth`.
 */
export * from './google-auth.native';
