# Brainiac Frontend Feature Checklist

Status legend: `[x]` implemented and verified in frontend/mock mode; `[ ]` intentional future/backend work.

## Public site and authentication
- [x] Landing page with hero, value proposition, social proof, and calls to action (`/`) — `src/pages/public/LandingPage.tsx`
- [x] About page (`/about`), How it works (`/how-it-works`), Privacy policy (`/privacy`), Terms of service (`/terms`)
- [x] 404 / not-found page (`*`) — `src/pages/public/NotFoundPage.tsx`
- [x] Signup with full name, email, password, headline, Nigerian city/state, and required terms acceptance (`/signup`)
- [x] Login with demo credentials, client-side validation, and session persistence (`/login`)
- [x] Password recovery request flow with neutral confirmation message (`/forgot-password`)
- [x] Public-only, protected, and admin route guards — `src/components/layout/RouteGuards.tsx`
- [x] Logout and session restoration via `GET /auth/me` contract — `src/context/AuthContext.tsx`

## Navigation and responsive shell
- [x] Desktop three-column `AppShell` with sticky `TopBar`, `LeftSidebar`, `RightSidebar`
- [x] Global search in `TopBar` backed by `searchService.global`
- [x] Right rail with suggested people, recommended ideas, trending topics, and sponsored placement
- [x] Mobile one-column layout with `TopBar` and `MobileBottomNav` (`Home`, `Explore`, `Create`, `Network`, `Profile`)
- [x] Dedicated `/create` choice between `Create Post` and `Publish Idea` on mobile
- [x] Dedicated mobile messages and notifications views
- [x] No horizontal overflow at 375, 768, 1024, and 1440 px (Playwright verified)

## Content feed and posts
- [x] Home feed and standalone `/posts` feed — `src/pages/app/HomePage.tsx`, `src/pages/app/PostsPage.tsx`
- [x] Create post with content, topics, visibility (`public`/`connections`), and optional URL media attachment
- [x] Edit and delete own posts (`/posts/:id/edit`)
- [x] Post detail page with comments and reply threads (`/posts/:id`)
- [x] Reactions: `like`, `insightful`, `celebrate`, toggleable off (`PUT /posts/:id/reactions`)
- [x] Comments: create, reply (`parentId`), like, delete own comment
- [x] Share action increments share count and offers copy-link/share dialog
- [x] Bookmark/save posts via `SavedService`
- [x] Report post/comment/user via `ReportDialog`
- [x] Sponsored post labels (`Sponsored` badge) without deceptive styling

## Structured ideas and marketplace
- [x] Publish structured idea with title, description, problem, solution, category, industry, target audience, stage, required skills, collaboration types, Nigerian location/remote-friendly flag, visibility, and optional Naira funding need
- [x] Edit and delete own ideas (`/ideas/new`, `/ideas/:id/edit`)
- [x] Idea detail page with view increment, structured breakdown, saves, comments, and creator contact (`/ideas/:id`)
- [x] Idea marketplace with search and filters: category, industry, location, stage, collaboration type, sort (`recommended`, `recent`, `most_saved`, `most_viewed`), pagination
- [x] Recommended ideas rail and `GET /ideas/recommended`
- [x] Idea status lifecycle (`open`, `in_discussion`, `closed`)
- [x] Saved ideas collection (`/saved`)
- [x] Report idea via `ReportDialog`
- [x] Sponsored idea labels (`Sponsored` badge)

## Networking and messaging
- [x] Profile pages (`/profile/me`, `/profile/:id`) with experience, education, skills, industries, collaboration flag, counts
- [x] Edit profile (`/profile/edit`) including location, headline, bio, skills, industries, avatar/cover URLs
- [x] User search and suggested people
- [x] Send/accept/reject/remove connection requests and connection status lookup
- [x] Block/unblock users
- [x] Connection requests view (`/network/requests`)
- [x] Conversations list and thread view (`/messages`, `/messages/:conversationId`)
- [x] Start conversation from recipient or idea creator; reuse conversation with same recipient + idea
- [x] Send messages with optional attachments; mark conversation read; unread indicators
- [x] Network/requests/notifications tabs surfaced on mobile

## Notifications, saved, projects, collaboration
- [x] Notifications list with unread state, mark single/read-all, and in-app links (`/notifications`)
- [x] Notification types: connection request/accepted, comment, reaction, message, idea saved, mention, system
- [x] Saved items list with post/idea tabs and unsave (`/saved`)
- [x] Projects list/create/update/delete (`/projects`)
- [x] Collaboration workspace and workspace overview (`/collaboration`, `/workspace`)
- [x] Global search across users, posts, ideas, and topics (`/explore`)

## Settings, theme, and accessibility
- [x] Settings shell with Account, Privacy, Security, Notifications, Accessibility, Appearance (`/settings/*`)
- [x] Light/dark/system theme persisted and applied via `.dark` class
- [x] Email/message/connection notification and idea-digest preferences
- [x] Profile visibility, email visibility, connections visibility, who can message
- [x] Accessibility settings applied live: large font size (`data-font-size='large'`), compact density (`data-compact='true'`), reduced motion (`reduce-motion`), high contrast (`high-contrast`) — `src/components/common/AccessibilityEffects.tsx`, `src/index.css`
- [x] Toast notifications for actions/errors — `src/context/ToastContext.tsx`

## Admin interface
- [x] Separate admin layout and route guard requiring `role: 'admin'` (`/admin`)
- [x] Admin dashboard and stats (`/admin`, `/admin/stats`)
- [x] User management list (`/admin/users`)
- [x] Moderation queue (`/admin/moderation`)
- [x] Reports queue with status updates (`/admin/reports`)
- [x] Sponsored campaign create/status management (`/admin/sponsored`)

## Product constraints
- [x] Free to use: no fees, commissions, escrow, or payment UI/API
- [x] No claim verification, funding guarantees, or IP protection promises
- [x] Sponsored content always labelled
- [x] Nigerian context: states/cities, Naira formatting, Nigeria-first seed data
- [x] No secrets or server credentials in frontend code

## Tests and verification
- [x] Vitest + RTL: schemas (4), services (5), UI primitives (3), PostCard (2), IdeaForm (2), ThemeContext (1), utils (3) = 20/20 passing
- [x] Playwright Chromium + mobile Pixel 7: 14 specs x 2 projects = 28/28 passing
- [x] `npm run typecheck`, `npm run lint`, `npm run build` passing
- [x] API contract documented in `API_CONTRACT.md`; backend integration guide in `FRONTEND_HANDOVER.md`

## Future / backend phase (intentionally not in frontend)
- [ ] Real backend implementing `API_CONTRACT.md` endpoints, persistence, auth, authorization, and rate limiting
- [ ] Live WebSocket client using `VITE_WS_BASE_URL` for messages/notifications/reactions
- [ ] File/image upload storage and signed media URLs (currently model supports URLs/attachments, composer supports URL media)
- [ ] Email delivery for password reset and notification digests
- [ ] Route-level code splitting to eliminate Vite's >500 kB chunk warning
- [ ] Remove demo credential hints from `LoginPage` when connecting to production backend
