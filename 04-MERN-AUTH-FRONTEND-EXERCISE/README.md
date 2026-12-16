# Exercise 04 — MERN Authentication Frontend

React + Vite frontend for the Exercise 3 loan-request backend.

## 1. Configure your backend URL

Open **both** `vite.config.js` and `vercel.json`.

Replace `https://YOUR-BACKEND.onrender.com` with the actual deployed Exercise 3 Render service URL. Do not include a trailing slash.

The Render URL has not been prefilled because the deployed service URL was not confirmed. Do not use the Render dashboard URL; use the service's public `onrender.com` URL.

## 2. Install and run

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

In Windows PowerShell, if `npm` is blocked by execution policy, use:

```powershell
npm.cmd install
npm.cmd run dev
```

## 3. Build

```bash
npm run build
```

## Important cookie behavior

- The authentication cookie is HttpOnly. JavaScript must not read it.
- This app never saves an auth token in localStorage.
- The browser sends cookies automatically because Axios uses `withCredentials: true`.
- On app startup, the app calls `GET /api/auth/me` to restore the logged-in user.
- Local development proxies `/api` through Vite. Vercel uses the `/api/*` rewrite in `vercel.json`.

## Deployment

Deploy this folder to Vercel with Root Directory set to `04-MERN-AUTH-FRONTEND-EXERCISE`, Framework Preset Vite, Build Command `npm run build`, and Output Directory `dist`.

Before deploying, confirm that the backend `/health` endpoint works and that both configuration files contain the same actual Render service URL.
