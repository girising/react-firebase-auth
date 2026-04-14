# React Firebase Auth

Google OAuth authentication with Firebase in React. Includes JWT token auto-attachment to API calls and protected routes.

## What's Included

```
src/
├── lib/firebase.js          # Firebase initialization (singleton)
├── hooks/useAuth.jsx        # Auth state hook (onAuthStateChanged)
├── components/
│   └── ProtectedRoute.jsx   # Route guard — redirect to /login if not authed
├── pages/
│   ├── LoginPage.jsx        # Google sign-in button
│   └── Dashboard.jsx        # Example protected page
├── api/client.js            # Axios with Firebase JWT interceptor
└── backend_example.py       # FastAPI backend — how to verify tokens server-side
```

## Auth Flow

```
1. User clicks "Continue with Google"
2. Firebase opens OAuth popup → user approves
3. Firebase returns an ID token (JWT signed by Google)
4. onAuthStateChanged fires → user state updates across the app
5. ProtectedRoute sees user → allows access to dashboard
6. Every API call automatically attaches: Authorization: Bearer <token>
7. Backend verifies token with Firebase Admin SDK
```

## Key Concepts

**Why `onAuthStateChanged` instead of storing user in state?**
Firebase persists the session in localStorage. On page refresh, `onAuthStateChanged` fires immediately with the existing session — no login screen flash. Storing user in useState loses this on refresh.

**Why auto-attach tokens in an axios interceptor?**
Avoids repeating token logic in every API call. The interceptor calls `getIdToken()` which automatically refreshes the token if it's expired (tokens last 1 hour).

**How does the backend verify the token?**
The Firebase Admin SDK verifies the JWT signature using Google's public keys. No database lookup needed — the token is self-contained and cryptographically signed.

## Quick Start

```bash
# Frontend
npm install
cp .env.example .env
# Fill in your Firebase project credentials
npm run dev
```

```bash
# Backend (optional — to test protected API calls)
pip install fastapi uvicorn firebase-admin
# Add your Firebase serviceAccount.json
uvicorn src.backend_example:app --reload
```

## Firebase Setup

1. [console.firebase.google.com](https://console.firebase.google.com) → New project
2. Authentication → Sign-in method → Enable **Google**
3. Project Settings → Your Apps → Add Web App → copy config to `.env`
4. For backend: Project Settings → Service Accounts → Generate new private key

## Tech Stack

- **React 18** + Vite
- **Firebase JS SDK** — auth state, Google OAuth
- **React Router v6** — protected routes with `<Outlet />`
- **Axios** — HTTP client with request interceptors
