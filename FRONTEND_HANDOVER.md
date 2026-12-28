# Brainiac Frontend Handover

## Scope

This workspace contains **only the Brainiac frontend** in `/home/user/excel-project/frontend`. There is no backend folder, database schema, or server code. The UI runs fully standalone against an isolated browser-local mock service layer that mirrors the REST contract in `API_CONTRACT.md`.

## Quick start

```bash
cd /home/user/excel-project/frontend
npm install
npm run dev
```

| Command | Purpose |
| --- | --- |
| `npm run dev` | Vite dev server |
| `npm run build` | TypeScript build + production bundle into `dist/` |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run lint` | ESLint |
| `npm run test` | Vitest + React Testing Library unit/component tests |
| `npm run test:e2e` | Playwright Chromium + mobile E2E (builds/serves `dist/` via preview) |
| `npm run test:all` | Typecheck, lint, unit tests, and production build |

Current verified status: `typecheck`, `lint`, `build`, `20/20` Vitest tests, and `28/28` Playwright tests (14 specs x Chromium + mobile) pass. Production build emits a non-blocking Vite warning that the single JS chunk exceeds 500 kB; code-splitting is an optional later optimization.

### Demo accounts (mock mode)

- Member: `ada@brainiac.ng` / `password123` (`u-ada`).
- Admin: `tokunbo@brainiac.ng` / any password of at least 6 characters (`u-tokunbo`).
- Demo credentials are displayed on `/login` for local exploration only; remove that hint when connecting to a real backend.

## Design system notes

- Brand mark is the brain symbol in `src/components/common/Brand.tsx` (`data-brainiac-logo="brain"`) and `public/favicon.svg`. Do not reintroduce the retired "T" mark.
- Primary visual palette is light and blue-accented (`#F8FAFC` canvas, `#FFFFFF` surface, `#2563EB` accent). Design tokens live in `src/index.css` and `tailwind.config.js`.
- Typography uses self-hosted Inter (`public/fonts/InterVariable.woff2`) with system fallbacks.
- Landing photography is local under `public/images/` (Pexels free-license downloads, Nigerian/African business contexts). Keep image credits/licensing notes with assets if replaced.

## Architecture

```
frontend/
  src/
    main.tsx                 Providers: QueryClient, Theme, Toast, Auth, AccessibilityEffects, Router
    App.tsx                  Route tree (public, protected app, admin)
    index.css                Tailwind layers + light/dark CSS variables + accessibility rules
    types/index.ts           Canonical API/model TypeScript interfaces
    data/nigeria.ts          Nigerian states/cities, categories, stages, collaboration types, topics
    lib/
      schemas.ts             Zod schemas for forms
      utils.ts               Naira/date/text formatters
      utils.test.ts          Formatter tests
      schemas.test.ts        Validation tests
    services/
      config.ts              VITE_API_BASE_URL, VITE_WS_BASE_URL, VITE_USE_MOCK_DATA, storage keys
      interfaces.ts          13 service contracts
      http.ts                Fetch wrapper, Bearer token, ServiceError, toQuery
      session.ts             Session read/write + token sync
      index.ts               Mock vs REST service switch facade
      mock/
        db.ts                LocalStorage-backed mock DB + resetDb()
        seed.ts              Nigerian users, posts, ideas, comments, connections, messages, etc.
        services.ts          Mock implementations of all 13 interfaces
        (services.test.ts)   Service contract tests
    context/
      AuthContext.tsx        Session, login/signup/logout, isAdmin
      ThemeContext.tsx       light/dark/system + .dark class
      ToastContext.tsx       Toast notifications
      ThemeContext.test.tsx
    hooks/
      queries.ts             TanStack Query hooks + mutation invalidations
      useAuthor.ts           Author lookup by user id
    components/
      ui/index.tsx           Button, Card, Avatar, Badge, Input, Textarea, Select, Field, Switch, Tabs, Modal, Menu, Skeleton, EmptyState, Spinner
      common/                Brand, ReportDialog, ShareDialog, AccessibilityEffects
      layout/                PublicLayout, AppShell, TopBar, LeftSidebar, RightSidebar, MobileBottomNav, RouteGuards
      posts/                 PostCard, PostComposer, CommentsSection (+ PostCard.test.tsx)
      ideas/                 IdeaCard, IdeaForm (+ IdeaForm.test.tsx)
      users/                 UserCard, ConnectionRow
      messaging/             Messaging helpers directory (thread UI currently in MessagesPage)
    pages/
      public/                Landing, About, HowItWorks, Login, Signup, ForgotPassword, Privacy, Terms, NotFound
      app/                   Home, Posts, Explore, Ideas, IdeaDetails, Create/Edit Idea, PostDetails, Create/Edit Post,
                             Profile, EditProfile, Network, ConnectionRequests, Messages, Notifications, Saved,
                             Projects, Collaboration, Workspace, settings/*
      admin/                 AdminLayout, Dashboard, Users, Moderation, Reports, Sponsored, Stats
    test/
      setup.ts               jsdom setup, matchMedia stub, localStorage/resetDb cleanup, signInAs helper
      utils.tsx              renderWithProviders
  e2e/                       Playwright specs: public-and-auth, desktop-core, mobile, helpers
  playwright.config.ts       Chromium discovery, fontconfig fallback, desktop/mobile projects, preview webServer
  API_CONTRACT.md
  FRONTEND_HANDOVER.md
  FEATURE_CHECKLIST.md
```

## Data-service boundary

All UI state mutations call `src/services/index.ts` exports (`authService`, `postService`, `ideaService`, ...), never `fetch` directly. REST adapters already exist in `src/services/index.ts` and map 1:1 to `API_CONTRACT.md`.

To connect a real backend:
1. Set `VITE_USE_MOCK_DATA=false` and `VITE_API_BASE_URL=https://<your-api>/api/v1` (or keep `/api/v1` behind a proxy).
2. Ensure the backend implements the endpoints and JSON shapes in `API_CONTRACT.md`, including `AuthSession`, `Paginated<T>`, `ServiceError` shape, and `sponsored` injection.
3. Remove the demo credentials hint on `LoginPage` and seed demo accounts server-side if needed.
4. Optionally set `VITE_WS_BASE_URL` and add a WebSocket subscriber that invalidates TanStack Query keys from `src/hooks/queries.ts`.
5. Keep all authorization, visibility (`public`/`connections`), role (`member`/`admin`), ownership, and block checks on the backend.

React state is hydrated via `QueryClient` + `AuthProvider`. Mutations call `invalidateQueries` in `src/hooks/queries.ts`; no client-side cache replaces server authority.

## Routes

Public: `/`, `/about`, `/how-it-works`, `/login`, `/signup`, `/forgot-password`, `/privacy`, `/terms`, `*`.

Authenticated app (inside `AppShell`): `/home`, `/posts`, `/explore`, `/ideas`, `/ideas/new`, `/ideas/:id`, `/ideas/:id/edit`, `/posts/:id`, `/posts/:id/edit`, `/create` (mobile create choice, default post composer), `/profile/me`, `/profile/:id`, `/profile/edit`, `/network`, `/network/requests`, `/messages`, `/messages/:conversationId`, `/notifications`, `/saved`, `/projects`, `/collaboration`, `/workspace`, `/settings` (+ `privacy`, `security`, `notifications`, `accessibility`, `appearance`).

Admin (`AdminRoute`, requires `role: 'admin'`): `/admin`, `/admin/users`, `/admin/moderation`, `/admin/reports`, `/admin/sponsored`, `/admin/stats`.

Guards live in `src/components/layout/RouteGuards.tsx`: `ProtectedRoute` -> `/login`, `AdminRoute` -> `/home` for non-admins, `PublicOnlyRoute` -> `/home` for authenticated users.

## UI and responsive behavior

- Desktop (>= 1024px): `AppShell` renders sticky `TopBar`, `LeftSidebar`, centre `Outlet`, `RightSidebar`. `MobileBottomNav` is hidden.
- Mobile/tablet (< 1024px): single-column content, `TopBar` with search, `MobileBottomNav` with `Home`, `Explore`, prominent `Create`, `Network`, `Profile`. `/create` presents distinct `Create Post` and `Publish Idea` actions.
- Messages and notifications render dedicated full-screen views on mobile widths.
- Theme: light/dark via `.dark` on `documentElement`, CSS variables in `src/index.css`, `ThemeProvider` persists preference under `brainiac.theme.v1` and respects system preference.
- Accessibility preferences in `UserSettings` (`fontSize`, `compactDensity`, `reducedMotion`, `highContrast`) are applied to `documentElement` by `src/components/common/AccessibilityEffects.tsx` and CSS rules in `src/index.css`.
- Forms: React Hook Form + Zod (`src/lib/schemas.ts`). `Field` associates labels with controls via `useId` or explicit `htmlFor`.
- Nigeria-first formatting: Naira `₦`, states/cities from `src/data/nigeria.ts`, relative dates and compact numbers from `src/lib/utils.ts`.

## Testing notes

- Vitest setup (`src/test/setup.ts`) clears `localStorage`, resets the mock DB with `resetDb()`, cleans up RTL, and stubs `window.matchMedia`. `signInAs()` seeds a session for component tests.
- Playwright config auto-discovers Chromium via `which chromium` (override with `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH`) and resolves a working fontconfig file on Nix-based systems so text layout is measured correctly in headless Chromium. Set `FONTCONFIG_FILE` to override.
- Playwright specs cover public pages, signup/login/recovery, desktop regions, post creation/reactions/comments/saves, idea publishing and marketplace filters, creator contact/messaging, network/notifications/settings/theme, admin guard, mobile bottom nav/create choice, and zero horizontal overflow at 375/768/1024/1440 px.
- Console/page errors are asserted to be empty on landing and desktop shell/mobile shell flows.

## Intentional non-goals and future work

- No real file upload endpoint; post composer accepts optional media URLs and idea `attachments` exist in the model. Add object storage + upload endpoints if needed.
- No WebSocket client yet; `VITE_WS_BASE_URL` is reserved for Phase 2 realtime.
- No fees, commissions, escrow, payments, identity verification, IP protection, or funding guarantees.
- Vite chunk size warning (~593 kB JS) can be addressed later with route-level lazy loading or `manualChunks`.
- Browser-local mock data is for development/demo only and is wiped when `localStorage` is cleared.
