# Production RSC Migration Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Convert the localStorage demo into a real production app: Supabase Auth + Postgres + Storage, server-rendered data under RLS, Server Action mutations, deployed on Vercel.

**Architecture:** Next.js 16 App Router. Data is fetched in async Server Components via a cookie-bound Supabase server client; mutations are Server Actions that validate input, write through Supabase (RLS enforced), and `revalidatePath`. A single `/login` routes staff → `/dashboard` and portal clients → `/portal`. The marketing site is unchanged.

**Tech Stack:** Next.js 16.4.6, React 19, TypeScript, Tailwind v4, `@supabase/supabase-js`, `@supabase/ssr`, `zod`, Vitest (unit tests for pure logic).

**Spec:** `docs/superpowers/specs/2026-12-01-production-rsc-design.md`

## Global Constraints

- Never expose `SUPABASE_SERVICE_ROLE_KEY` to the browser; only `src/lib/supabase/admin.ts` may import it, and only server code may import that module.
- All access control is enforced by RLS in `supabase/schema.sql`; client code must never be trusted to scope queries.
- Auth-dependent pages read cookies → treat them as dynamic (use `connection()` where Next requires it); do not rely on static prerender for `/dashboard` or `/portal`.
- Read `node_modules/next/dist/docs/` before writing code that uses Next 16 APIs (per `AGENTS.md`).
- Keep the existing visual design; do not restyle pages during the migration.
- Organization is single-tenant for this deploy; the org `slug` is `sterling-associates`.
- Demo auth users: `demo@legalflow.ai` (owner), `attorney@legalflow.ai` (attorney), `reception@legalflow.ai` (receptionist), `jordan.whitfield@example.com` (portal client). Demo password: `Demo123!` (documented).

## Review Focus

- A portal client must never read another client's documents, consultations, or messages (test the negative case).
- Unauthenticated requests to `/dashboard/*` and `/portal/*` must redirect to `/login`; authenticated users hitting `/login` redirect to their home.
- Staff actions must fail closed for wrong roles (e.g. receptionist can't change settings) — RLS is the backstop, actions also check.
- Public intake (unauthenticated visitor) must still create an inquiry without granting any read access.
- Uploads must land in the private `documents` bucket and downloads must use short-lived signed URLs.

---

## Phase 0 — Dependencies & test runner

### Task 1: Add runtime deps and Vitest

**Files:**
- Modify: `package.json`
- Create: `vitest.config.ts`, `tests/unit/smoke.test.ts`, `src/lib/env.ts`
- Modify: `.env.example`

**Interfaces:**
- Produces: `env.server` (validated server env) and `env.public` (URL + anon key).

- [ ] **Step 1:** `npm i @supabase/supabase-js @supabase/ssr zod` and `npm i -D vitest`.
- [ ] **Step 2:** Add script `"test": "vitest run"`, `"test:watch": "vitest"`.
- [ ] **Step 3:** Create `vitest.config.ts` (node environment, include `tests/**/*.test.ts`).
- [ ] **Step 4:** Write a trivial failing test in `tests/unit/smoke.test.ts` importing `env`, run `npm test`, confirm it fails.
- [ ] **Step 5:** Implement `src/lib/env.ts`: throw with a clear message if a required server var is missing; export typed `env`.
- [ ] **Step 6:** Update `.env.example` with `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `NEXT_PUBLIC_APP_URL`.
- [ ] **Step 7:** `npm test` passes; `npm run typecheck` clean. Commit.

---

## Phase 1 — Database

### Task 2: Migrations + storage bucket

**Files:**
- Create: `supabase/migrations/0001_init.sql` (copy of `supabase/schema.sql`)
- Create: `supabase/migrations/0002_storage.sql`
- Create: `src/lib/constants.ts` (`export const ORG_SLUG = "sterling-associates"`)

**Interfaces:**
- Produces: applied schema + private `documents` bucket with RLS policies mirroring `public.documents`.

- [ ] **Step 1:** Copy schema into `0001_init.sql`.
- [ ] **Step 2:** In `0002_storage.sql`:
  - `insert into storage.buckets (id, name, public) values ('documents','documents',false) on conflict do nothing;`
  - Policies: staff of the org may select/insert/delete objects under `{org_id}/...`; a portal client may select/insert objects under `{org_id}/{their client_id}/...`.
- [ ] **Step 3:** Apply via Supabase SQL editor (or `npx supabase link --project-ref <ref>` + `npx supabase db push`). Verify `organizations`, `inquiries`, `documents` tables exist and the bucket is private.
- [ ] **Step 4:** Commit the SQL files.

### Task 3: Seed script

**Files:**
- Create: `scripts/seed.mjs`
- Modify: `package.json` (`"seed": "node scripts/seed.mjs"`)

**Interfaces:**
- Uses demo data from `src/lib/data/seed.ts` (import via `tsx`/inline copy) mapped to UUIDs.
- Produces: 1 org (`slug='sterling-associates'`), settings row, practice areas, 4 auth users + `public.users`, clients (incl. Jordan with `user_id`), inquiries + notes/history, consultations, appointments, tasks, conversations/messages, documents metadata.

- [ ] **Step 1:** Create admin client from env (service role).
- [ ] **Step 2:** Upsert organization by slug; capture `orgId`.
- [ ] **Step 3:** Create auth users idempotently (`createUser` with `email_confirm: true`; ignore "already registered"), then upsert `public.users` (staff) and set `clients.user_id` for the portal client.
- [ ] **Step 4:** Insert practice areas, settings, clients, inquiries, consultations, appointments, tasks, conversations/messages, documents. Use `on conflict do nothing` keyed by a stable `reference`/unique field or skip-if-exists.
- [ ] **Step 5:** Run `npm run seed`. Verify with SQL counts; log the org UUID and each demo email.
- [ ] **Step 6:** Commit.

---

## Phase 2 — Auth

### Task 4: Supabase clients

**Files:**
- Create: `src/lib/supabase/server.ts`, `src/lib/supabase/browser.ts`, `src/lib/supabase/admin.ts`

**Interfaces:**
- Produces:
  - `createServerClient(): Promise<SupabaseClient>` (reads/writes cookies via `next/headers`).
  - `createBrowserClient(): SupabaseClient` (anon only).
  - `createAdminClient(): SupabaseClient` (service role; server-only).

- [ ] **Step 1:** Implement `server.ts` with `@supabase/ssr` `createServerClient` and the `getAll`/`setAll` cookie adapter (ignore set errors in Server Components).
- [ ] **Step 2:** Implement `browser.ts` with `createBrowserClient`.
- [ ] **Step 3:** Implement `admin.ts` importing `env.server.serviceRoleKey`; add a "server-only" guard comment and never import from a client file.
- [ ] **Step 4:** `npm run typecheck` + `npm test`. Commit.

### Task 5: Middleware session refresh + route protection

**Files:**
- Create: `middleware.ts`

**Interfaces:**
- Refreshes Supabase cookies on every request; redirects unauthenticated `/dashboard/*` and `/portal/*` to `/login`; redirects authenticated users from `/login` to their home (`/dashboard` or `/portal` based on `public.users` vs `clients`).

- [ ] **Step 1:** Add Next 16 middleware matching all routes except static assets.
- [ ] **Step 2:** Use `createServerClient` with request/response cookies to refresh the session.
- [ ] **Step 3:** Resolve home target; implement redirects.
- [ ] **Step 4:** Verify with `curl`/browser: `/dashboard` unauth → 307 `/login`. Commit.

### Task 6: Login page + auth helpers

**Files:**
- Create: `src/app/login/page.tsx`, `src/app/login/login-form.tsx`, `src/app/login/actions.ts`, `src/lib/auth.ts`

**Interfaces:**
- `signIn(formData)` server action (email/password via `supabase.auth.signInWithPassword`) → redirect to home for role.
- `signOut()` server action.
- `getStaffSession()`, `getClientSession()`, `requireStaff()`, `requireClient()`, `homeForRole()` in `src/lib/auth.ts`.

- [ ] **Step 1:** Build the login UI (reuse existing field/button primitives), demo credentials hint.
- [ ] **Step 2:** Implement `signIn`/`signOut` actions with `useActionState` error display.
- [ ] **Step 3:** Implement helpers: resolve `public.users` (staff) or `clients` (portal) by `auth.uid()`; `requireX` redirect to `/login`.
- [ ] **Step 4:** Verify login routes by role. Commit.

### Task 7: Convert layouts to server guards

**Files:**
- Modify: `src/app/dashboard/layout.tsx`, `src/app/portal/layout.tsx`
- Create: `src/app/dashboard/shell.tsx` / split presentational shell if needed

**Interfaces:**
- Dashboard layout: `await requireStaff()`, pass session to a client shell.
- Portal layout: `await requireClient()`.

- [ ] **Step 1:** Move the sidebar/header into a client component receiving `session` as props.
- [ ] **Step 2:** Replace client sign-in gate with server guard.
- [ ] **Step 3:** Verify redirects + rendering. `npm run build`. Commit.

---

## Phase 3 — Read path (dashboard)

### Task 8: Mappers + tests

**Files:**
- Create: `src/lib/db/mappers.ts`, `tests/unit/mappers.test.ts`

**Interfaces:**
- Produces `mapInquiry`, `mapClient`, `mapConsultation`, `mapDocument`, `mapTask`, `mapConversation`, `mapMessage`, `mapAuditLog`, `mapStaff`, `mapSettings` — each `(row) => DomainType` matching `src/lib/types.ts`.

- [ ] **Step 1:** Write failing tests pinning snake_case → camelCase mapping and date handling.
- [ ] **Step 2:** Run tests → fail.
- [ ] **Step 3:** Implement mappers.
- [ ] **Step 4:** Tests pass. Commit.

### Task 9: Queries — overview + inquiries

**Files:**
- Create: `src/lib/queries/inquiries.ts`, `src/lib/queries/dashboard.ts`
- Modify: `src/app/dashboard/page.tsx`, `src/app/dashboard/inquiries/page.tsx`

**Interfaces:**
- `getInquiries(): Promise<Inquiry[]>`; `getInquiry(id): Promise<{ inquiry; notes; history }>`; `getDashboardData(): Promise<{ counts; recentActivity; upcoming }>`.

- [ ] **Step 1:** Implement queries with the server client; rely on RLS (no manual `org` filter needed, but include it explicitly for clarity).
- [ ] **Step 2:** Convert pages to async Server Components; move interactive bits (status dropdown, notes form) to client components that call actions (Task 13).
- [ ] **Step 3:** Build + manual check. Commit.

### Task 10: Queries — clients, consultations, calendar

**Files:**
- Create: `src/lib/queries/clients.ts`, `src/lib/queries/consultations.ts`
- Modify: `src/app/dashboard/clients/page.tsx`, `consultations/page.tsx`, `calendar/page.tsx`

- [ ] **Step 1:** Implement queries (with staff → profile join).
- [ ] **Step 2:** Convert pages to server components; keep calendar's date logic client-side but feed it server data.
- [ ] **Step 3:** Build + manual check. Commit.

### Task 11: Queries — documents, tasks, activity, analytics, staff, settings, AI console

**Files:**
- Create: `src/lib/queries/{documents,tasks,activity,staff,settings,conversations}.ts`
- Modify: corresponding dashboard pages.

- [ ] **Step 1:** Implement queries.
- [ ] **Step 2:** Convert pages to server components.
- [ ] **Step 3:** Build + manual check. Commit.

---

## Phase 4 — Write path (Server Actions)

### Task 12: Validation schemas

**Files:** `src/lib/validation.ts`, `tests/unit/validation.test.ts`

- [ ] **Step 1:** Failing tests for `inquirySchema`, `consultationSchema`, `noteSchema`, `taskSchema`, `messageSchema`, `clientUpdateSchema`, `settingsSchema`.
- [ ] **Step 2:** Implement zod schemas; tests pass. Commit.

### Task 13: Inquiry actions

**Files:** `src/app/dashboard/inquiries/actions.ts`

**Interfaces:** `updateInquiryStatus(id, status)`, `addInquiryNote(id, body)`, `assignInquiry(id, staffId)`, `convertInquiry(id)`, `createInquiry(input)` (public intake).

- [ ] **Step 1:** Implement actions with `requireStaff()` (except `createInquiry`), zod validation, Supabase writes, `revalidatePath`.
- [ ] **Step 2:** Wire inquiry UI forms via `useActionState`.
- [ ] **Step 3:** Verify in UI. Commit.

### Task 14: Consultation actions

**Files:** `src/app/dashboard/consultations/actions.ts`

**Interfaces:** `createConsultation(input)`, `rescheduleConsultation(id, iso)`, `updateConsultationStatus(id, status)`; `buildSlots` stays pure (add unit test).

- [ ] **Step 1:** Implement actions + slot unit test.
- [ ] **Step 2:** Wire calendar/consultation forms.
- [ ] **Step 3:** Verify. Commit.

### Task 15: Client, task, settings, staff actions

**Files:** `src/app/dashboard/{clients,follow-ups,settings,staff}/actions.ts`

- [ ] **Step 1:** Implement; admin-only actions re-check role in the action and rely on RLS.
- [ ] **Step 2:** Wire UI.
- [ ] **Step 3:** Verify. Commit.

### Task 16: Public AI receptionist → action

**Files:** `src/components/receptionist/*` (keep engine), `src/app/consult/actions.ts`

- [ ] **Step 1:** Keep the client engine; when it captures a lead, call `createInquiry` via a server action.
- [ ] **Step 2:** Ensure DV/emergency guardrails still short-circuit without creating an ordinary lead.
- [ ] **Step 3:** Verify a submission creates an inquiry visible to staff. Commit.

---

## Phase 5 — Portal

### Task 17: Portal queries + pages

**Files:** `src/lib/queries/portal.ts`, modify all `src/app/portal/*/page.tsx`

**Interfaces:** `getPortalOverview()`, `getPortalConsultations()`, `getPortalDocuments()`, `getPortalMessages()`, `getPortalClient()` — each uses `requireClient()` and the server client (RLS scopes to the client).

- [ ] **Step 1:** Implement queries.
- [ ] **Step 2:** Convert pages to server components.
- [ ] **Step 3:** Verify a different client sees no cross-data. Commit.

### Task 18: Portal actions

**Files:** `src/app/portal/{consultations,documents,messages,settings}/actions.ts`

- [ ] **Step 1:** Implement `rescheduleConsultation`, `cancelConsultation`, `uploadDocument`, `deleteDocument`, `sendMessage`, `updateContact`.
- [ ] **Step 2:** Wire UI; verify writes persist. Commit.

---

## Phase 6 — Documents / Storage

### Task 19: Storage wiring

**Files:** `src/app/dashboard/documents/actions.ts`, `src/app/portal/documents/actions.ts`

- [ ] **Step 1:** Upload: `storage.from('documents').upload('{org}/{client}/{uuid}-{name}', file)`; insert metadata row; on failure clean up.
- [ ] **Step 2:** Download: `createSignedUrl(path, 60)`, redirect.
- [ ] **Step 3:** Delete: remove object + row.
- [ ] **Step 4:** Verify private access (no public URL). Commit.

---

## Phase 7 — Cleanup, QA, Deploy

### Task 20: Remove legacy store from the data path

**Files:** delete/stop using `src/lib/store/store-provider.tsx` for real data; keep types + marketing seed where still used.

- [ ] **Step 1:** Remove `StoreProvider` usage from layouts/pages.
- [ ] **Step 2:** Delete dead code; `npm run lint`, `npm run typecheck`, `npm run build` all clean.
- [ ] **Step 3:** Commit.

### Task 21: RLS verification + deploy

- [ ] **Step 1:** Negative test: as Jordan, attempt to read Trevor's document row via SQL/anon key → 0 rows.
- [ ] **Step 2:** `npx vercel login` done; `npx vercel link`; set env vars from `.env.local`; `npx vercel --prod`.
- [ ] **Step 3:** Smoke test live: `/`, `/login`, staff login → `/dashboard`, client login → `/portal`, submit intake.
- [ ] **Step 4:** Commit any config; record live URL.

### Task 22: Docs

**Files:** `README.md`, `PROGRESS.md`, `docs/` runbook.

- [ ] **Step 1:** Document auth, seed, env, deploy, reset-to-empty, RLS model.
- [ ] **Step 2:** Update `PROGRESS.md` phases.
- [ ] **Step 3:** Commit.

---

## Verification checklist (must all pass)

- `npm run lint` — 0 problems
- `npm run typecheck` — clean
- `npm run test` — all unit tests pass
- `npm run build` — succeeds
- Staff login lands on `/dashboard` with real DB data
- Portal login lands on `/portal` with only that client's data
- Unauthenticated `/dashboard` and `/portal` redirect to `/login`
- Public intake creates a real inquiry
- Live Vercel URL passes the smoke tests
