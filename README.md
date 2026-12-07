# HB+ Auth — Domain-Restricted Google Sign-In (React Native + Web)

A cross-platform app built with **Expo (React Native + React Native for Web)** and **Firebase**.
Users sign in with **Google OAuth 2.0**, and only verified accounts on the
**`@hbplus.fit`** domain can get in. Every other domain is rejected with:

> Access restricted. Please login using your official domain email.

The same codebase runs on **Android**, **iOS** and the **web**.

- **Live demo:** https://hbplus-auth-9hep.netlify.app
- **Repository:** https://github.com/Sohamk1309/hbplus-auth

---

## Features

| Requirement | Implementation |
| --- | --- |
| Google Sign-In button | `src/app/sign-in.tsx` → `src/lib/google-auth.{web,native}.ts` |
| Domain validation | `src/constants/auth.ts` (client) + `firestore.rules` (server) |
| Protected dashboard | `Stack.Protected` guards in `src/app/_layout.tsx` |
| Logout | Dashboard header + Profile screen (`signOutUser` in auth context) |
| Loading state | Session restore spinner, "Signing in…" / "Verifying your account…" button state |
| Error handling | Domain rejection, cancelled popup, popup blocked, network, Play Services, config errors |
| **Bonus:** roles (Admin / User) | `role` stored in Firestore, admin-only `/admin` route and member management |
| **Bonus:** user data in DB | `users/{uid}` document created/updated on every login |
| **Bonus:** protected routes | Route guards on the client **and** Firestore security rules on the server |

## Tech stack

- Expo SDK 58, React Native 0.88, React Native Web, **Expo Router** (file-based routing, real URLs on web)
- **Firebase Authentication** (Google provider) and **Cloud Firestore**
- `@react-native-google-signin/google-signin` for the native Google account picker on Android/iOS
- TypeScript (strict)

## Folder structure

```
src/
├── app/                      # Routes (Expo Router)
│   ├── _layout.tsx           # Root layout: AuthProvider + public/private route guards
│   ├── sign-in.tsx           # Login page
│   └── (app)/                # Everything in here requires a signed-in, allowed user
│       ├── _layout.tsx       # Admin-only guard for /admin
│       ├── admin.tsx         # Admin: list members, change roles
│       └── (tabs)/           # Dashboard tabs: Home, Activity, Wellbeing, Profile
├── components/               # Reusable UI (tab bar, themed text/views…)
├── constants/
│   ├── auth.ts               # Allowed domain, error message, isAllowedEmail()
│   └── theme.ts              # Brand colours, spacing
├── contexts/
│   └── auth-context.tsx      # Auth state, domain check, role, sign-out
└── lib/
    ├── firebase.ts           # Firebase init (platform-specific persistence, emulators)
    ├── google-auth.web.ts    # Web: Firebase signInWithPopup
    ├── google-auth.native.ts # Android/iOS: native Google Sign-In → Firebase credential
    └── user-service.ts       # Firestore profile + role helpers
firestore.rules               # Server-side domain + role enforcement
netlify.toml                  # Web build + SPA redirects for Netlify
```

---

## Authentication flow

```
 User taps "Continue with Google"
            │
            ▼
 ┌─────────────────────────────┐   Web:     Firebase signInWithPopup (Google OAuth 2.0)
 │  Google OAuth 2.0 sign-in   │   Mobile:  native Google picker → ID token →
 └─────────────────────────────┘            GoogleAuthProvider.credential → signInWithCredential
            │
            ▼
 Firebase onAuthStateChanged (auth-context.tsx)
            │
            ├── email verified AND ends with "@hbplus.fit"? ── NO ──► sign out immediately
            │                                                       show "Access restricted…"
            ▼ YES
 Create / update users/{uid} in Firestore (role defaults to "user")
            │        └── Firestore rules re-check the domain on the server;
            │            if the write is rejected, the user is signed out.
            ▼
 user + role stored in context ──► protected (app) routes unlocked ──► Dashboard
```

1. **Sign-in.** On the web, Firebase opens Google's OAuth consent popup. On Android and iOS, the
   native Google Sign-In SDK returns a Google **ID token**. The app exchanges it once for a Firebase session
   and never stores it.
2. **Verification.** `AuthProvider` listens to `onAuthStateChanged`. For every user it checks
   `emailVerified` and the email domain. A user who fails the check is **signed out straight away**:
   the Firebase session ends, and on mobile the native Google session ends too. The error message is
   then shown on the login page.
3. **Profile and role.** For allowed users, a transaction creates or updates `users/{uid}`
   (`displayName`, `email`, `photoURL`, `role`, `createdAt`, `lastLoginAt`). The role is loaded into context.
4. **Access.** Only after steps 2–3 succeed is `user` set in context. That unlocks the
   `(app)` route group.
5. **Logout.** `signOutUser()` signs out of Firebase and the native Google session, then the guards send the
   user back to `/sign-in`.

## How the domain restriction works

The restriction is enforced in **three layers**, so it can't be bypassed by changing client code:

1. **Client check (UX):** `isAllowedEmail()` in `src/constants/auth.ts`

   ```ts
   email.trim().toLowerCase().endsWith(`@${ALLOWED_EMAIL_DOMAIN}`) && emailVerified
   ```

   Matching on `@hbplus.fit` (including the `@`) blocks look-alike domains such as
   `user@evilhbplus.fit` and `user@hbplus.fit.attacker.com`. Non-matching users are signed out
   immediately, so no session or token is left on the device.

2. **Route guards:** with `Stack.Protected` (Expo Router), the dashboard routes **don't exist** unless an
   allowed user is in context. Typing `/profile` or `/admin` directly into the browser redirects to `/sign-in`.
   `/admin` has an extra guard that requires `role === 'admin'`.

3. **Server-side enforcement (the real security boundary):** `firestore.rules` checks the
   **signed Firebase ID token** on every request:

   ```
   request.auth.token.email_verified == true
   && request.auth.token.email.lower().matches('.*@hbplus[.]fit$')
   ```

   Even someone who modified the app or called the Firestore API directly with a Gmail account
   can't read or write any data.

> Google's `hd` parameter is deliberately **not** used. It only filters Google's account picker and is
> not a security control. Leaving it out also means a Gmail user can get as far as the app's own
> rejection message, which is the behaviour the assignment asks for.

## Role-based access (Admin / User)

- Every new user is created with `role: "user"`. The rules **reject** any attempt to create a profile
  with another role, or to change your own role.
- Admins see an **Administration** card on the dashboard and can open `/admin`. There they can list all members
  and promote or demote **other** members. The rules allow `list` and role updates only when the caller's own
  profile has `role == "admin"`.
- **Making the first admin:** sign in once, then in **Firebase console → Firestore → users → {your uid}**
  change `role` from `user` to `admin`, and sign in again. After that, admins can promote others from the app.

## Security notes and token handling

- **No manual token storage.** Firebase Auth manages and refreshes ID tokens itself: IndexedDB on the web,
  AsyncStorage on mobile through `getReactNativePersistence`. The Google ID token on mobile is used once to
  create the Firebase credential and is then thrown away.
- **Server-verified identity.** Authorization decisions that matter are made in Firestore rules
  against the signed token, not against client state.
- **Least privilege.** Users can read only their own profile, listing is admin-only, deletes are
  disabled, and every other collection is denied by default.
- **Fail closed.** If anything goes wrong while verifying or creating the profile, the user is signed out.
- **Secrets.** Firebase web config values are public identifiers (security comes from the rules and the
  authorized-domains list). They are still kept in `.env` (git-ignored), and `.env.example` documents them.
- **Hosting headers.** `netlify.toml` sets `X-Frame-Options`, `nosniff`, `Referrer-Policy`, and a
  `Cross-Origin-Opener-Policy` that still allows the Google popup.

---

## Setup instructions

### Prerequisites

- Node.js 20+ and npm
- A Firebase project
- For mobile: Android Studio (emulator **with Google Play**) and/or Xcode (iOS simulator)

### 1. Clone and install

```bash
git clone https://github.com/Sohamk1309/hbplus-auth.git
cd hbplus-auth
npm install
cp .env.example .env
```

### 2. Firebase configuration

1. **Firebase console → Project settings → Your apps → Add app → Web.** Copy the config values into
   the `EXPO_PUBLIC_FIREBASE_*` variables in `.env`.
2. **Authentication → Sign-in method → Google → Enable.** Open *Web SDK configuration* and copy the
   **Web client ID** into `EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID`.
3. **Authentication → Settings → Authorized domains.** Add `localhost` and your Netlify domain
   (e.g. `your-site.netlify.app`).
4. **Firestore Database → Create database**, then deploy the rules:

   ```bash
   npx firebase-tools login
   npx firebase-tools deploy --only firestore:rules
   ```

### 3. Run on the web

```bash
npx expo start --web
```

### 4. Run on Android / iOS (development build)

Google Sign-In uses native code, so it needs a **development build**. It does not work in Expo Go.

**Android**

1. Firebase console → Project settings → **Add app → Android**, package name `fit.hbplus.auth`.
2. Add your debug **SHA-1** fingerprint. After the first prebuild, get it with
   `cd android && ./gradlew signingReport`, or use
   `keytool -list -v -keystore ~/.android/debug.keystore -alias androiddebugkey -storepass android -keypass android`.
3. Run:

   ```bash
   npx expo run:android
   ```

**iOS**

1. Firebase console → **Add app → iOS**, bundle ID `fit.hbplus.auth`. Copy the iOS **client ID**
   (from the downloaded `GoogleService-Info.plist`, key `CLIENT_ID`) into `EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID`.
2. Run:

   ```bash
   npx expo run:ios
   ```

### 5. Optional: local emulators

```bash
npx firebase-tools emulators:start
# set EXPO_PUBLIC_USE_FIREBASE_EMULATORS=true in .env (development only)
```

### Testing with a different domain

If you don't have an `@hbplus.fit` account, set `EXPO_PUBLIC_ALLOWED_EMAIL_DOMAIN` to a domain you
control. Change the regex in `firestore.rules` to match and redeploy the rules. Any other account, such as
Gmail, will show the "Access restricted" error.

---

## Deployment (Netlify)

`netlify.toml` already holds the build settings:

- **Build command:** `npx expo export --platform web`
- **Publish directory:** `dist`
- **SPA redirect:** `/*` → `/index.html` (200), so deep links such as `/profile` load the app and then
  go through the auth guards

Steps:

1. Push the repo to GitHub, then go to **Netlify → Add new site → Import from Git** and select the repo.
2. **Site configuration → Environment variables:** add every `EXPO_PUBLIC_*` value from `.env`.
   Make sure `EXPO_PUBLIC_USE_FIREBASE_EMULATORS=false`.
3. Deploy, then add the Netlify domain to **Firebase → Authentication → Authorized domains**.

## Scripts

| Command | Description |
| --- | --- |
| `npm run web` | Start the web dev server |
| `npm run android` / `npm run ios` | Build and run the native development build |
| `npm run build:web` | Export the static web build to `dist/` |
| `npm run typecheck` | `tsc --noEmit` |
