# Brainiac Frontend -> Backend API Contract

This document defines the contract the Brainiac frontend expects from a separate backend. The frontend currently runs against an isolated in-browser mock service layer and contains **no backend code**.

## 1. Switching from mock to real API

Configuration lives in `src/services/config.ts`:

| Variable | Default | Purpose |
| --- | --- | --- |
| `VITE_USE_MOCK_DATA` | `true` | Set to `false` to use `src/services/index.ts` REST adapters. |
| `VITE_API_BASE_URL` | `/api/v1` | Base URL for REST requests. |
| `VITE_WS_BASE_URL` | `''` | Reserved for future realtime WebSocket client. |

The service facade `src/services/index.ts` selects `mock*Service` or `api*Service` for each of the 13 service interfaces in `src/services/interfaces.ts`. Request helpers are in `src/services/http.ts`; session persistence is in `src/services/session.ts`.

## 2. Global conventions

- Protocol: HTTPS JSON (`Content-Type: application/json`).
- Auth: `Authorization: Bearer <token>` on all authenticated requests. The frontend stores `{ token, user }` in `localStorage` under `brainiac.session.v1` and calls `GET /auth/me` on startup.
- IDs: opaque string IDs (mock uses prefixes like `u-`, `p-`, `i-`, `c-`, `conv-`, `m-`, `n-`).
- Timestamps: ISO-8601 UTC strings (`createdAt`, `updatedAt`, `readAt`, `startDate`, `endDate`).
- Money: Naira integer amounts (`currency: 'NGN'`). Formatting is frontend-only (`₦`, compact `₦2.4m`).
- Errors: non-2xx responses should return `{ "code": "STRING_CODE", "message": "Human readable message", "fieldErrors": { "fieldName": "message" } }`. `fieldErrors` is optional. The frontend wraps these in `ServiceError`.
- Auth errors: `401` clears the local session and redirects to `/login`; `403` on `/admin` redirects to `/home`.
- Pagination: list endpoints for posts and ideas return `Paginated<T>` = `{ items, page, pageSize, total, hasMore }`.
- Query params: `src/services/http.ts` `toQuery` omits `undefined`, `null`, and `''`, serializes booleans/numbers as strings, and repeats array values.
- Sorting/filtering semantics are defined per endpoint below; the mock implementation is the executable reference in `src/services/mock/services.ts`.

## 3. Core models

Canonical TypeScript interfaces live in `src/types/index.ts`. The backend should return these shapes (extra fields are tolerated by JavaScript but should be avoided unless coordinated).

| Model | Key fields |
| --- | --- |
| `User` | `id`, `email`, `fullName`, `headline`, `bio`, `location {city,state,country}`, `avatarUrl`, `coverUrl`, `profession`, `skills[]`, `industries[]`, `profileCompletion`, `verified`, `role: 'member' \| 'admin'`, `openToCollaboration`, `connectionsCount`, `followersCount`, `followingCount`, `experience[]`, `education[]`, `createdAt`, `settings: UserSettings` |
| `UserSettings` | `emailNotifications`, `messageNotifications`, `connectionNotifications`, `ideaDigest`, `profileVisibility`, `showEmail`, `showConnections`, `allowMessagesFrom`, `reducedMotion`, `highContrast`, `compactDensity`, `fontSize`, `theme` |
| `Post` | `id`, `authorId`, `content`, `media[]`, `topics[]`, `visibility`, `reactions {like, insightful, celebrate}`, `myReaction`, `commentCount`, `shareCount`, `sponsored?`, `createdAt`, `updatedAt` |
| `Idea` | `id`, `creatorId`, `title`, `description`, `problem`, `solution`, `category`, `industry`, `targetAudience`, `stage`, `requiredSkills[]`, `collaborationTypes[]`, `location`, `remoteFriendly`, `attachments[]`, `visibility`, `fundingNeeded {amount, currency}`, `status`, `views`, `saves`, `sponsored?`, `createdAt`, `updatedAt` |
| `Comment` | `id`, `targetType: 'post' \| 'idea'`, `targetId`, `authorId`, `content`, `parentId`, `likes`, `createdAt` |
| `Connection` | `id`, `requesterId`, `recipientId`, `status: 'pending' \| 'accepted' \| 'rejected' \| 'blocked'`, `message?`, `createdAt`, `updatedAt` |
| `Conversation` | `id`, `participantIds[]`, `subject?`, `ideaId?`, `lastMessage?`, `updatedAt` |
| `Message` | `id`, `conversationId`, `senderId`, `body`, `attachments?`, `createdAt`, `readAt` |
| `Notification` | `id`, `userId`, `type`, `title`, `body`, `actorId?`, `link?`, `read`, `createdAt` |
| `SavedItem` | `id`, `userId`, `targetType`, `targetId`, `createdAt` |
| `Report` | `id`, `reporterId`, `targetType: 'post' \| 'idea' \| 'user'`, `targetId`, `reason`, `details`, `status: 'open' \| 'reviewing' \| 'resolved' \| 'dismissed'`, `createdAt` |
| `SponsoredCampaign` | `id`, `title`, `sponsorName`, `targetType`, `targetId`, `budgetNaira`, `status`, `startDate`, `endDate`, `impressions`, `clicks`, `createdAt` |
| `Project` | `id`, `ownerId`, `title`, `description`, `ideaId?`, `collaboratorIds[]`, `status: 'planning' \| 'active' \| 'completed'`, `createdAt` |
| `AuthSession` | `{ token: string, user: User }` |

Enums: `Role = member | admin`; `Visibility = public | connections`; `ReactionType = like | insightful | celebrate`; `DevelopmentStage = concept | prototype | mvp | launched | scaling`; `CollaborationType = co-founder | investor | developer | designer | mentor | strategic-partner | distribution`; `NotificationType = connection_request | connection_accepted | comment | reaction | message | idea_saved | mention | system`.

Nigerian states/cities, idea categories, stages, collaboration types, trending topics, and report reasons are frontend constants in `src/data/nigeria.ts`. Validate against the same lists or expose them via a `/meta` endpoint later.

## 4. REST endpoints

All paths are relative to `VITE_API_BASE_URL` (`/api/v1` by default).

### Auth — `AuthService`

| Method | Path | Request | Response |
| --- | --- | --- | --- |
| `POST` | `/auth/login` | `{ email, password }` | `AuthSession` |
| `POST` | `/auth/signup` | `{ fullName, email, password, headline, city, state }` | `AuthSession` |
| `POST` | `/auth/logout` | — | `204` / `void` |
| `GET` | `/auth/me` | — | `User` |
| `POST` | `/auth/password-reset` | `{ email }` | `{ message: string }` |

Password reset in mock mode always returns a neutral message (`If an account exists ...`) to avoid account enumeration; keep that behavior.

### Users — `UserService`

| Method | Path | Request | Response |
| --- | --- | --- | --- |
| `GET` | `/users/:id` | — | `User` |
| `GET` | `/users` | — | `User[]` |
| `GET` | `/users?q=` | `q` | `User[]` |
| `GET` | `/users/suggested?limit=` | `limit` default `4` | `User[]` |
| `PATCH` | `/users/:id` | partial profile fields | `User` |
| `PATCH` | `/users/:id/settings` | partial `UserSettings` | `UserSettings` |

Profile patchable fields: `fullName`, `headline`, `bio`, `location`, `profession`, `skills`, `industries`, `openToCollaboration`, `experience`, `education`, `avatarUrl`, `coverUrl`. Only the owner may patch their own profile/settings; admin-only changes use separate admin endpoints in Phase 2.

### Posts — `PostService`

| Method | Path | Request | Response |
| --- | --- | --- | --- |
| `GET` | `/posts` | `q`, `authorId`, `tab`, `page`, `pageSize` | `Paginated<Post>` |
| `GET` | `/posts/:id` | — | `Post` |
| `POST` | `/posts` | `PostInput` | `Post` |
| `PATCH` | `/posts/:id` | partial `PostInput` | `Post` |
| `DELETE` | `/posts/:id` | — | `204` |
| `PUT` | `/posts/:id/reactions` | `{ reaction: ReactionType \| null }` | `Post` |
| `POST` | `/posts/:id/share` | — | `Post` |

`PostInput`: `{ content (1..3000 chars), topics? (max 5), visibility?, media? }`. `myReaction` must reflect the authenticated user. `reactions` counts are totals. `visibility: 'connections'` must only be visible to accepted connections and the author.

### Ideas — `IdeaService`

| Method | Path | Request | Response |
| --- | --- | --- | --- |
| `GET` | `/ideas` | `IdeaFilters` | `Paginated<Idea>` |
| `GET` | `/ideas/:id` | — | `Idea` |
| `GET` | `/ideas/recommended?limit=` | `limit` default `3` | `Idea[]` |
| `POST` | `/ideas` | `IdeaInput` | `Idea` |
| `PATCH` | `/ideas/:id` | partial `IdeaInput` | `Idea` |
| `DELETE` | `/ideas/:id` | — | `204` |
| `POST` | `/ideas/:id/view` | — | `204` |
| `PATCH` | `/ideas/:id/status` | `{ status: 'open' \| 'in_discussion' \| 'closed' }` | `Idea` |

`IdeaFilters`: `q`, `category`, `industry`, `location`, `stage`, `collaborationType`, `sort` (`recommended | recent | most_saved | most_viewed`), `page`, `pageSize`. `q` searches title, description, problem, solution, industry, and required skills. `location` matches city or state; mock also includes `remoteFriendly` ideas for any location filter, so align this rule with product intent. `recommended` ranking in mock combines saves, views, skills overlap with the viewer, and industry match. `IdeaInput` requires all structured fields listed in `src/lib/schemas.ts` (`ideaSchema`), including at least one required skill and one collaboration type. `fundingNeeded` uses `{ amount: number, currency: 'NGN' } | null`.

### Comments — `CommentService`

| Method | Path | Request | Response |
| --- | --- | --- | --- |
| `GET` | `/posts/:id/comments` or `/ideas/:id/comments` | — | `Comment[]` |
| `POST` | `/posts/:id/comments` or `/ideas/:id/comments` | `{ content, parentId? }` | `Comment` |
| `DELETE` | `/comments/:id` | — | `204` |
| `POST` | `/comments/:id/like` | — | `Comment` |

Only author or moderator may delete. Comments must respect parent target visibility.

### Connections — `ConnectionService`

| Method | Path | Request | Response |
| --- | --- | --- | --- |
| `GET` | `/connections?status=` | `status` optional | `Connection[]` |
| `POST` | `/connections` | `{ recipientId, message? }` | `Connection` |
| `POST` | `/connections/:id/accept` | — | `Connection` |
| `POST` | `/connections/:id/reject` | — | `Connection` |
| `DELETE` | `/connections/:id` | — | `204` |
| `POST` | `/users/:userId/block` | — | `204` |
| `POST` | `/users/:userId/unblock` | — | `204` |
| `GET` | `/connections/status/:userId` | — | `Connection['status'] \| null` |

Only the recipient may accept/reject pending requests. `statusWith` returns `null` when no connection exists.

### Messaging — `MessageService`

| Method | Path | Request | Response |
| --- | --- | --- | --- |
| `GET` | `/conversations` | — | `Conversation[]` (newest `updatedAt` first, with `lastMessage`) |
| `GET` | `/conversations/:id` | — | `{ conversation, messages }` |
| `POST` | `/conversations` | `{ recipientId, ideaId?, body? }` | `Conversation` |
| `POST` | `/conversations/:id/messages` | `{ conversationId, body, attachments? }` | `Message` |
| `POST` | `/messages` | `{ recipientId, ideaId?, body, attachments? }` | `Message` |
| `POST` | `/conversations/:id/read` | — | `204` |

`startConversation` should reuse an existing conversation with the same recipient and idea when one exists. `POST /messages` is used when only `recipientId` is known; the backend may create/reuse a conversation and return the `Message` with `conversationId`. Only participants may read or send messages; blocked users must be rejected. `readAt` is an ISO string once read, otherwise `null`.

### Notifications — `NotificationService`

| Method | Path | Request | Response |
| --- | --- | --- | --- |
| `GET` | `/notifications` | — | `Notification[]` (newest first) |
| `POST` | `/notifications/:id/read` | — | `204` |
| `POST` | `/notifications/read-all` | — | `204` |

Frontend uses `notification.link` as an internal app route (for example `/messages/conv-1`, `/ideas/i-1`). The backend should generate in-app links, never external URLs.

### Saved items — `SavedService`

| Method | Path | Request | Response |
| --- | --- | --- | --- |
| `GET` | `/saved` | — | `SavedItem[]` |
| `POST` | `/saved` | `{ targetType: 'post' \| 'idea', targetId }` | `SavedItem` |
| `DELETE` | `/saved/:targetType/:targetId` | — | `204` |
| `GET` | `/saved/check?targetType=&targetId=` | query params | `boolean` (JSON `true`/`false`) |

### Reports — `ReportService`

| Method | Path | Request | Response |
| --- | --- | --- | --- |
| `POST` | `/reports` | `{ targetType, targetId, reason, details }` | `Report` |
| `GET` | `/admin/reports` | — | `Report[]` |
| `PATCH` | `/admin/reports/:id` | `{ status }` | `Report` |

Admin endpoints require `role: 'admin'`.

### Sponsored content — `SponsoredService`

| Method | Path | Request | Response |
| --- | --- | --- | --- |
| `GET` | `/admin/sponsored` | — | `SponsoredCampaign[]` |
| `POST` | `/admin/sponsored` | campaign fields minus `id`, `createdAt`, `impressions`, `clicks` | `SponsoredCampaign` |
| `PATCH` | `/admin/sponsored/:id` | `{ status }` | `SponsoredCampaign` |

Active campaigns inject `sponsored: { campaignId, sponsorName, label: 'Sponsored' }` into the referenced `Post` or `Idea` returned by public list/detail endpoints. Sponsored content must be clearly labelled. Admin-only management.

### Projects — `ProjectService`

| Method | Path | Request | Response |
| --- | --- | --- | --- |
| `GET` | `/projects` | — | `Project[]` |
| `POST` | `/projects` | `{ title, description, ideaId?, collaboratorIds[], status }` | `Project` |
| `PATCH` | `/projects/:id` | partial `{ title, description, collaboratorIds, status }` | `Project` |
| `DELETE` | `/projects/:id` | — | `204` |

### Search — `SearchService`

| Method | Path | Request | Response |
| --- | --- | --- | --- |
| `GET` | `/search?q=` | `q` | `{ users: User[], posts: Post[], ideas: Idea[], topics: string[] }` |

`topics` are matching hashtags/topics derived from posts. Search must respect visibility and blocks.

## 5. Realtime / WebSocket architecture (future)

`VITE_WS_BASE_URL` is reserved but no WebSocket client is implemented yet. When adding realtime, the backend should expose an authenticated WebSocket endpoint accepting the same Bearer token (or a short-lived ticket issued by `POST /auth/ws-ticket`) and emit namespaced JSON events:

| Event | Payload |
| --- | --- |
| `message.created` | `Message` plus `conversationId` |
| `message.read` | `{ conversationId, readAt }` |
| `notification.created` | `Notification` |
| `connection.request` | `Connection` |
| `connection.updated` | `Connection` |
| `comment.created` | `Comment` |
| `post.reaction` | `{ postId, reactions, myReaction }` |

The frontend currently refetches via TanStack Query (`src/hooks/queries.ts`) after mutations; WebSocket events can later invalidate the same query keys (`posts`, `ideas`, `conversations`, `notifications`, `saved`, `users`, `comments`).

## 6. Mock parity and demo data

- Mock DB implementation: `src/services/mock/db.ts`, seed data: `src/services/mock/seed.ts`, service methods: `src/services/mock/services.ts`.
- Demo login: `ada@brainiac.ng` / `password123` (`u-ada`, `role: 'member'`).
- Demo admin: `tokunbo@brainiac.ng` / any password >= 6 characters (`u-tokunbo`, `role: 'admin'`).
- Mock sessions persist in `localStorage` under `brainiac.session.v1`; mock DB persists under `brainiac.mock-db.v1` and is reset by Vitest setup (`resetDb()`).
- Mock latency is 90 ms (`MOCK_LATENCY_MS`) to exercise loading states.

## 7. Product constraints to preserve

- Brainiac is free to use: no fees, commissions, escrow, or payment flows in the API.
- Brainiac does not verify claims, guarantee funding, or automatically protect intellectual property; users negotiate and complete agreements independently.
- Sponsored content must always be labelled; moderation/reporting endpoints support trust and safety.
- No secrets in frontend code. All authorization decisions must be enforced server-side, including visibility (`public` vs `connections`), admin roles, ownership, and blocks.
