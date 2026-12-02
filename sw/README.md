# StalWart

Ranked Microsoft / Google / Amazon problem lists + Blind 75. React + Vite, Google sign-in and progress sync via Firebase.

## Run
```
npm install
cp .env.example .env   # fill in Firebase keys
npm run dev
```

## Firebase setup (5 min, free plan)
1. https://console.firebase.google.com → Add project.
2. Build → Authentication → Get started → Sign-in method → enable **Google**.
3. Authentication → Settings → Authorized domains → add your deployed domain (localhost is already there).
4. Build → Firestore Database → Create database → then Rules → paste `firestore.rules` → Publish.
5. Project settings → Your apps → Web app (`</>`) → copy the config values into `.env`.

## Deploy
Vercel/Netlify: import the repo, add the six `VITE_FIREBASE_*` variables, build command `npm run build`, output `dist`.

## How saving works
Signed out: progress lives in the browser. Signed in: it is stored in Firestore at `users/{uid}`, merged with any progress made before sign-in, and cached locally so it is never lost if the network drops.
