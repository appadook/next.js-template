# Next.js Application Architecture & Flow Guide

> This document defines the recommended structure, layering, and data flow patterns for a modern Next.js (App Router + TypeScript) application using an external backend, authentication provider, middleware, and React Query.

This guide establishes **how to organize the repository**, **where logic belongs**, and **how data flows from UI to backend**.

---

# 1. Core Architectural Principles

## 1.1 Server First
- The server owns truth.
- The client owns experience.
- Authentication and authorization must be enforced on the server.

## 1.2 Separation of Concerns
Each layer has a single responsibility:

- Components render UI.
- Hooks orchestrate behavior and caching.
- Feature API clients handle transport.
- Route Handlers enforce boundaries.
- Server modules enforce authority.

If a file mixes UI, data fetching, and business logic, it is incorrectly structured.

## 1.3 Feature-Oriented Organization
Organize by feature, not by file type.

Each feature owns:
- its UI
- its hooks
- its API transport
- its schemas
- its types

---

# 2. Recommended Directory Structure

```
.
├─ middleware.ts
└─ src/
   ├─ app/
   │  ├─ layout.tsx
   │  ├─ providers.tsx
   │  ├─ (public)/
   │  ├─ (app)/
   │  │  └─ <route>/
   │  │     ├─ page.tsx
   │  │     └─ _components/
   │  └─ api/
   │     └─ <feature>/route.ts
   │
   ├─ features/
   │  └─ <feature>/
   │     ├─ api/
   │     ├─ hooks/
   │     ├─ components/
   │     ├─ schemas/
   │     ├─ types.ts
   │     └─ index.ts
   │
   ├─ components/
   │  ├─ ui/
   │  └─ shared/
   │
   ├─ lib/
   │  ├─ api/http.ts
   │  ├─ query/
   │  │  ├─ queryClient.ts
   │  │  └─ keys.ts
   │  └─ utils/
   │
   ├─ server/
   │  ├─ auth/
   │  ├─ audit/
   │  ├─ backend/
   │  └─ env.ts
   │
   └─ types/
```

---

# 3. Layer Responsibilities

## 3.1 app/
Purpose: Routing and route boundaries only.

Contains:
- layout.tsx
- page.tsx
- route-level composition
- API route handlers (BFF)

Must NOT contain:
- business logic
- direct data fetching logic for features
- React Query hooks

---

## 3.2 features/<feature>/
Purpose: Vertical slice of a domain.

### api/
- Typed transport functions.
- Calls shared http() helper.
- No React logic.

### hooks/
- React hooks.
- Wrap useQuery/useMutation.
- Own query keys and invalidation logic.

### components/
- Feature-specific UI.
- May use "use client".
- Call hooks, never call fetch directly.

### schemas/
- Validation schemas (e.g., Zod).
- Shared between client and server.

---

## 3.3 lib/
Purpose: Shared infrastructure.

Includes:
- http.ts (fetch wrapper)
- queryClient.ts (React Query config)
- keys.ts (query key factory)
- utilities and constants

These are cross-feature primitives.

---

## 3.4 server/
Purpose: Server-only infrastructure and privileged logic.

Includes:
- Auth provider adapters (requireUser, getSession)
- Audit logging writers
- Backend fetch helpers
- Environment validation

Must never be imported into client components.

---

## 3.5 middleware.ts
Purpose: Request-level gatekeeping.

Used for:
- Route protection (coarse)
- Redirects
- Correlation IDs
- Lightweight audit signals

Middleware does not replace server-side authorization checks.

---

# 4. End-to-End Data Flow

This is the canonical flow from UI to backend.

```
UI Component
   ↓
Feature Hook (useQuery / useMutation)
   ↓
Feature API Client
   ↓
http() wrapper
   ↓
Next Route Handler (/app/api/*)
   ↓
Server Auth + Audit Layer
   ↓
fetchBackend()
   ↓
External Backend
```

---

# 5. Runtime Flow (Step-by-Step)

1. Component mounts.
2. Hook calls useQuery with a queryFn.
3. React Query executes queryFn.
4. Feature API client calls http().
5. http() performs fetch to /api/*.
6. Route handler executes.
7. Server auth validates session.
8. Audit logger records event.
9. fetchBackend() calls external API.
10. Response returns through the same chain.
11. React Query caches result.
12. Component re-renders.

---

# 6. Authentication Integration

## Auth Provider Placement

Auth provider logic lives in:

```
src/server/auth/
```

Create adapter functions such as:
- requireUser()
- getSession()

These functions are used inside route handlers and server modules.

## Client-Side Identity

Expose an endpoint:

```
/api/auth/me
```

Wrap it with a hook:

```
useMeQuery()
```

This keeps auth provider logic isolated to the server.

---

# 7. Audit Logging Integration

Audit writers live in:

```
src/server/audit/
```

Route handlers call:
- requireUser()
- writeAudit()

Before calling backend services.

Audit logging must be server-side.

---

# 8. React Query Best Practices

- Define query keys centrally.
- Hooks own cache invalidation.
- Components never invalidate queries directly.
- Never duplicate server payloads into client stores.

Query keys define your caching contract.

---

# 9. File Design Rules

- One file = one responsibility.
- No fetch calls inside components.
- No business logic inside hooks.
- No React logic inside API client files.
- No secrets outside server/.

---

# 10. Mental Model Summary

Components describe the UI.
Hooks describe behavior.
API clients describe transport.
Route handlers define boundaries.
Server modules define authority.
Middleware defines entry rules.

The system scales by preventing concerns from leaking across layers.

---

# 11. Final Principles

- Organize by feature.
- Enforce strict layer boundaries.
- Keep server and client responsibilities explicit.
- Treat route handlers as your BFF boundary.
- Keep infrastructure centralized.

If a change requires editing many unrelated files, the architecture is likely leaking concerns.

---

End of guide.

