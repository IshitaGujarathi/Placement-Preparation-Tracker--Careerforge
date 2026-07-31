# CareerForge Frontend

React + Vite + MUI frontend for the CareerForge placement preparation tracker.

## Requirements
- Node.js 18+

## Setup

```bash
npm install
npm run dev
```

The app runs on **http://localhost:5173** and talks to the backend at the URL set in
`.env` (`VITE_API_URL`, defaults to `http://localhost:8080`). Make sure the backend
is running first.

## What's included
- `/login` and `/register` — full auth flow, wired to the backend's `/auth/login`
  and `/auth/register` endpoints. On success, the JWT is stored and attached
  automatically (via an axios interceptor) to every subsequent API request.
- `/dashboard`, `/projects`, `/dsa`, `/studylogs`, `/interviews`,
  `/certifications`, `/profile`, `/ai` — all protected routes; visiting them
  without a valid token redirects to `/login`.
- If the backend ever returns a 401 (expired/invalid token), the session is
  cleared automatically and you're sent back to `/login`.

## Build for production

```bash
npm run build
```

Output goes to `dist/`. Verified locally with `npm run build` and `npx eslint .`
(both clean) before packaging.
