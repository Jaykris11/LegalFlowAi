# LegalFlow AI — Production RSC Design

Date: 2026-12-01
Status: Proposed (awaiting approval)
Chosen approach: **Full Server Components + Server Actions rewrite** on Supabase (Postgres + Auth + Storage), keeping the existing visual design and seed content.

---

## Intent / why

Turn the current zero-setup demo (client-side `localStorage` store) into a real, multi-user, production-deployed SaaS: real accounts, a shared persistent database, server-enforced tenant isolation, file storage, and a public Vercel deployment.

## Goals

- Real authentication (email/password) for **staff** and **portal clients**, with cookie-based sessions.
- Data persisted in Supabase Postgres, scoped per organization via RLS (`supabase/schema.sql`).
- Server-rendered dashboard + portal data (Server Components) and mutations via Server Actions.
- Documents in Supabase Storage (private bucket, signed URLs).
- Seed the fictional "Sterling & Associates" demo (org, staff, clients, inquiries, consultations, documents, practice areas).
- Deploy to Vercel with env vars; shareable production URL.
- Preserve the current visual design and UX.

## Non-goals

- Billing/payments, multi-firm super-admin console, mobile apps.
- Realtime collaborative editing (may add Supabase Realtime later as an enhancement).
- Reworking the marketing site visuals (they are already server-renderable).

## Anti-goals (would make this a failure even if it "works")

- Exposing `service_role` key or bypassing RLS in the browser.
- Leaking one client's data to another client or another organization.
- Breaking the polished UI/IG while rewriting data flow.
- Shipping a "production" app that silently still uses localStorage for real data.

## Constraints

- Next.js **16.4.6** App Router, Turbopack, `cacheComponents: true`. Auth-dependent pages read cookies → they must be dynamic (use `connection()` / no static prerender).
- Must follow Next 16 conventions — read `node_modules/next/dist/docs/` before coding (per AGENTS.md).
- RLS in `supabase/schema.sql` is the source of truth for access control; never trust the client.
- The demo is fictional; legal disclaimers stay.

## Approaches considered

1. **Swap store internals to Supabase** (keep client components) — smallest change, keeps UI, but less idiomatic and still ships data-fetch logic to the client.
2. **Full Server Components + Server Actions rewrite** — *chosen*. Most secure and idiomatic; data fetched server-side under RLS; mutations as Server Actions; smaller client bundle.
3. **Keep it a demo, just host it** — rejected; not real production.

## Architecture

### Supabase clients
- `src/lib/supabase/server.ts` — server client bound to request cookies (`@supabase/ssr` `createServerClient`).
- `src/lib/supabase/browser.ts` — browser client (anon key only), for auth UI interactions.
- `src/lib/supabase/admin.ts` — service-role client, **server-only**, used only by seed/scripts.
- `middleware.ts` — refresh session cookies on every request; redirect unauthenticated users away from `/dashboard` and `/portal`; redirect authenticated users from `/login` to their home.

### Auth
- Single `/login` page (email/password). After sign-in, resolve role from `public.users` (staff) or `clients` (portal) and route: staff → `/dashboard`, portal client → `/portal`.
- Server Action `signOut` + `revalidatePath`.
- Role/tenant resolved server-side via a `requireStaff()` / `requireClient()` helper returning the session + org/client scope.
- Demo accounts seeded with known passwords; email confirmation disabled for the demo (documented to re-enable).

### Routing & guards
- `src/app/(marketing)/*` — existing public site (unchanged content).
- `src/app/dashboard/*` — staff only (`requireStaff`).
- `src/app/portal/*` — portal clients only (`requireClient`).
- `src/app/login/page.tsx` — public.
- Middleware + server helpers both enforce; RLS enforces at the DB layer.

### Data access
- Replace `src/lib/data/*` client seed usage with server query modules (`src/lib/queries/*`) that call the Supabase server client. RLS scopes rows automatically:
  - `getDashboard()`, `getInquiries()`, `getInquiry(id)`, `getClients()`, `getConsultations()`, `getDocuments()`, `getTasks()`, `getActivity()`, `getSettings()`, `getStaff()`, `getPortalOverview()`, etc.
- `src/lib/db/mappers.ts` maps DB rows → existing `src/lib/types.ts` shapes so components change minimally.
- Pages become async Server Components that fetch and pass data to (existing) presentational client components.

### Mutations (Server Actions)
- `src/app/dashboard/*/actions.ts` and `src/app/portal/*/actions.ts` — one action per operation the demo currently supports (create inquiry, update status, add note, assign staff, schedule/reschedule/cancel consultation, upload/delete document, toggle/add follow-up task, update settings, save portal message, update client contact, create staff, etc.).
- Each action: validate input (zod), call Supabase, rely on RLS, `revalidatePath`.
- Interactive forms use `useActionState` / `useFormStatus`; optimistic updates where valuable.

### Documents
- Server Action uploads to private `documents` bucket at `{org_id}/{client_id}/{uuid}-{name}`; row in `documents` with `storage_path`.
- Download via short-lived signed URL; delete removes object + row.
- Bucket RLS mirrors table RLS.

### Seed & auth users
- `supabase/migrations/0001_init.sql` (from `schema.sql`) + `supabase/migrations/0002_storage.sql` (bucket + policies).
- `scripts/seed.mjs` (uses service role) creates:
  - organization (Sterling & Associates), `organization_settings`, practice areas.
  - auth users + `public.users` for staff (`demo@`, `attorney@`, `reception@`) and `clients.user_id` for the portal client (`jordan.whitfield@`).
  - sample inquiries, notes/history, consultations, appointments, tasks, conversations/messages, documents metadata.
- Idempotent (upsert / skip-if-exists).

### State cleanup
- Remove `localStorage` `StoreProvider` from the real data path; keep `useNow` etc.
- `useStore`-based pages are refactored to receive server data as props and call Server Actions.

## My calls (builder-settled)

- Single `/login` with role-based redirect (simpler than two login pages).
- Private `documents` bucket + signed URLs.
- Email confirmation off for demo; documented to re-enable.
- Keep fictional demo seed; document a "reset to empty firm" path.
- Add `zod` for server-action input validation.
- Add `@supabase/supabase-js` + `@supabase/ssr`.

## Deployment

- Vercel project linked to repo; env vars set via CLI from `.env.local` (never printed):
  `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `NEXT_PUBLIC_APP_URL`.
- `npx vercel --prod`; smoke-test `/`, `/login`, `/dashboard`, `/portal` with both accounts.

## Rollout plan (implementation phases)

1. **DB**: migrations + storage bucket + seed + demo auth users.
2. **Auth**: supabase clients, middleware, `/login`, sign-out, role helpers.
3. **Read path**: server queries + mappers; convert dashboard pages one by one.
4. **Write path**: Server Actions for each domain; wire forms.
5. **Documents**: Storage upload/download/delete.
6. **Portal**: server-scoped queries + actions; verify cross-client isolation.
7. **Remove legacy store** from the data path; lint/typecheck/build green.
8. **Deploy** to Vercel; RLS verification with both demo accounts; smoke tests; handoff docs.

## Verification

- Two-account RLS check: staff sees org data; portal client sees only their own rows.
- `npm run lint`, `npm run typecheck`, `npm run build` clean.
- Live URL smoke test across all route groups.
- Negative test: portal client cannot read another client's document (RLS blocks).

## What's left to the builder

- Exact per-page query/action wiring (mechanical, follows the pattern above).
- Copy of demo seed records (reuse existing `seed.ts` data).
- Optional Realtime enhancement.
