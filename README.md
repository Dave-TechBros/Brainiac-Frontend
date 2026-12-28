# Brainiac Frontend

Frontend for **Brainiac** — a Nigeria-focused professional networking and ideas-collaboration platform.

This app is built with React + TypeScript + Vite and currently runs in **mock-data mode by default** (no backend required for local UI testing).

## Stack

- React 18 + TypeScript
- Vite 5
- Tailwind CSS
- React Router v6
- TanStack Query (React Query)
- React Hook Form + Zod
- Vitest + Testing Library
- Playwright (E2E)

## Features

- Public pages: landing, about, how it works, privacy, terms
- Auth flows: login, signup, forgot password (mocked)
- App workspace: feed, posts, ideas, explore, network, messages, notifications, profile, saved, projects, collaboration
- Settings and admin screens
- Responsive layout for mobile/tablet/desktop
- Light/dark/system theme support

## Quick start

```bash
npm install
npm run dev
```

App runs on the Vite dev server (default `http://localhost:5173`).

## Demo accounts (mock mode)

- Member: `ada@brainiac.ng` / `password123`
- Admin: `tokunbo@brainiac.ng` / `password123`

## Scripts

```bash
npm run dev          # Start dev server
npm run build        # Type-check build + production bundle
npm run preview      # Preview production build
npm run typecheck    # TypeScript checks
npm run lint         # ESLint
npm run test         # Unit tests (Vitest)
npm run test:e2e     # Playwright E2E tests
npm run test:all     # typecheck + lint + test + build
```

## Environment / API config

The frontend defaults to mock mode. Key config (`src/services/config.ts`):

- `VITE_USE_MOCK_DATA` — defaults to `true` (mock mode). Set to `false` to use real API.
- `VITE_API_BASE_URL` — API base URL (default `/api/v1`)
- `VITE_WS_BASE_URL` — WebSocket base URL (reserved)

Copy `/.env.example` for reference. For the deployed backend (Render), set:

```bash
VITE_USE_MOCK_DATA=false
VITE_API_BASE_URL=https://brainiac-backend-jhpo.onrender.com/api/v1
VITE_WS_BASE_URL=wss://brainiac-backend-jhpo.onrender.com
```

Set these as build-time environment variables in your frontend host (e.g. Vercel) and redeploy. CORS must allow your frontend origin on the backend (`CORS_ORIGINS`).

## Project structure

```text
src/
  components/    UI and feature components
  context/       Auth/theme providers
  hooks/         React Query hooks
  pages/         Public, app, settings, admin routes
  services/      API adapters (mock/REST), contracts
  types/         Shared TypeScript types
  lib/           Utilities/constants
```

## Notes

- Mock session is stored in localStorage (`brainiac.session.v1`).
- This repo is frontend-only; backend is maintained separately.
