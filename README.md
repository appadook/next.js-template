# Next.js Template Hub (App Router + TypeScript)

This repository is a **feature-oriented Next.js template** that follows `nextjs_structure_guide.md` exactly:

- server owns truth and authorization
- client owns UX and caching
- route handlers are the BFF boundary
- features are vertical slices (`api`, `hooks`, `components`, `schemas`, `types`)

## What this template includes

- App Router with route groups: `(public)` and `(app)`
- Middleware for coarse route protection + correlation IDs
- Server auth adapters (`getSession`, `requireUser`)
- Server audit layer (`writeAudit`)
- Server backend adapter (`fetchBackend`) with a mock backend fallback
- React Query provider + centralized query keys
- Todo feature slice showing end-to-end flow
- Auth feature slice with `/api/auth/me` and `useMeQuery`

## Repository structure

```txt
.
├─ middleware.ts
├─ package.json
├─ src/
│  ├─ app/
│  │  ├─ layout.tsx
│  │  ├─ providers.tsx
│  │  ├─ (public)/
│  │  │  ├─ page.tsx
│  │  │  └─ signin/page.tsx
│  │  ├─ (app)/
│  │  │  ├─ layout.tsx
│  │  │  ├─ dashboard/page.tsx
│  │  │  └─ todos/
│  │  │     ├─ page.tsx
│  │  │     └─ _components/todos-page-client.tsx
│  │  └─ api/
│  │     ├─ auth/
│  │     │  ├─ me/route.ts
│  │     │  ├─ demo-signin/route.ts
│  │     │  └─ logout/route.ts
│  │     └─ todos/
│  │        ├─ route.ts
│  │        └─ [todoId]/route.ts
│  ├─ features/
│  │  ├─ auth/
│  │  │  ├─ api/getMe.ts
│  │  │  ├─ hooks/useMeQuery.ts
│  │  │  ├─ components/me-badge.tsx
│  │  │  ├─ schemas/meSchema.ts
│  │  │  ├─ types.ts
│  │  │  └─ index.ts
│  │  └─ todos/
│  │     ├─ api/
│  │     ├─ hooks/
│  │     ├─ components/
│  │     ├─ schemas/todoSchema.ts
│  │     ├─ types.ts
│  │     └─ index.ts
│  ├─ components/
│  │  ├─ ui/
│  │  └─ shared/
│  ├─ lib/
│  │  ├─ api/http.ts
│  │  ├─ query/{queryClient.ts,keys.ts}
│  │  ├─ constants/routes.ts
│  │  └─ utils/cn.ts
│  ├─ server/
│  │  ├─ auth/
│  │  ├─ audit/
│  │  ├─ backend/
│  │  └─ env.ts
│  └─ types/
└─ nextjs_structure_guide.md
```

## Canonical data flow in this template

1. `src/features/todos/components/todo-list.tsx` renders UI only.
2. It calls `src/features/todos/hooks/useTodosQuery.ts`.
3. Hook calls feature API client `src/features/todos/api/listTodos.ts`.
4. API client calls shared `src/lib/api/http.ts`.
5. HTTP request goes to `src/app/api/todos/route.ts`.
6. Route handler calls `requireUser()` and `writeAudit()`.
7. Route handler calls `fetchBackend()` in `src/server/backend/fetchBackend.ts`.
8. Response returns up the same chain; React Query caches it.

## Layer rules enforced in code

- UI components do not call `fetch`.
- Hooks own caching/invalidation.
- API clients contain transport, no React logic.
- Route handlers enforce boundary concerns (auth/audit/validation).
- Server modules are isolated in `src/server/*`.

## Local run

```bash
bun install
bun run dev
```

Then open `http://localhost:3000`.

## Environment

Optional variables:

- `BACKEND_BASE_URL` (if set, route handlers proxy to external backend)
- `AUDIT_LOG_LEVEL` (`console` or `silent`)

Without `BACKEND_BASE_URL`, the template uses the in-memory mock todo backend to demonstrate architecture flow.
