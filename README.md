# LegalFlow AI — Family Law Intake & Firm Management

A complete, sellable demonstration of an AI-powered intake and client-management platform for a family law practice. Built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, and **Tailwind CSS v4**.

> **Fictional demo.** "Sterling & Associates Family Law" and every attorney, client, and matter in this project are fictional. No real legal advice is provided. All data lives in your browser's `localStorage` — nothing is sent to a server.

---

## What's inside

| Area | Highlights |
|------|------------|
| **Website** | Premium navy/ivory/gold marketing site: home, about, attorneys, practice areas, contact, consultation booking, privacy, terms. |
| **AI Receptionist** | Provider-independent scripted intake engine with category detection, appointment capture, and safety guardrails (domestic-violence, emergency, and "legal advice" routing). |
| **Intake** | Validated consultation form, reference numbers, status pipeline, staff assignment, internal notes, status history. |
| **Dashboard** | Overview analytics, inquiry pipeline, clients, consultations, calendar, live AI-receptionist console, activity feed, follow-ups, documents, reports, staff, settings. |
| **Client Portal** | Separate authenticated portal where clients see only their own consultations, documents, matters, and a secure message thread. |
| **Database** | Production-ready PostgreSQL/Supabase schema with row-level security and staff/portal roles (`supabase/schema.sql`). |

### Demo credentials

Sign in from the dashboard (`/dashboard`) or portal (`/portal`):

| Role | Email |
|------|-------|
| Owner | `demo@legalflow.ai` |
| Attorney | `attorney@legalflow.ai` |
| Receptionist | `reception@legalflow.ai` |
| Client (portal) | `jordan.whitfield@example.com` |

Any password is accepted in demo mode. To reset the demo, clear `localStorage` for the site (the `legalflow_state_v1` keys).

---

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
```

Production build:

```bash
npm run build
npm run start
```

`npm run build` prints a phase-status summary (see `PROGRESS.md`). Run `npm run progress` any time to see it.

Useful scripts:

| Script | Purpose |
|--------|---------|
| `npm run dev` | Start the dev server |
| `npm run build` | Production build + progress summary |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run progress` | Print build progress from `PROGRESS.md` |

---

## Project structure

```
src/
  app/
    (site pages)        marketing pages: /, /about, /attorneys, /practice-areas, /consult ...
    dashboard/          staff app (sidebar shell, sign-in gate)
    portal/             client portal (own-data only)
  components/
    site/               header, footer, marketing sections
    dashboard/          shell, header, sidebar, shared widgets
    portal/             portal shell
    receptionist/       AI chat widget
    ui/                 primitives (button, card, badge, field, etc.)
  lib/
    data/               seed org, staff, clients, inquiries, consultations, docs
    store/              localStorage-backed client store + provider
    receptionist.ts     AI intake engine + guardrails
    analytics.ts        dashboard metrics
    site.ts             site content (nav, practice-area copy, consulting)
    types.ts            domain types
    utils.ts            formatting helpers
    use-now.ts          prerender-safe clock hook
supabase/
  schema.sql            PostgreSQL schema + RLS + roles
```

**State model:** the demo runs entirely client-side. `StoreProvider` (`src/lib/store/store-provider.tsx`) hydrates from `localStorage`, exposes typed actions, and drives every page. Session is stored under `legalflow_state_v1_session`. This makes the demo zero-setup while the production shape is defined by the SQL schema.

---

## Database (production target)

`supabase/schema.sql` is the real production schema:

- Multi-tenant: every row has `organization_id`.
- **Row Level Security** enforces tenant isolation *and* role rules server-side.
- Staff roles: `owner`, `administrator`, `attorney`, `paralegal`, `receptionist`.
- Portal clients can only read/insert their own client row, consultations, documents, and messages.
- Sensitive operations (role assignment, settings, staff) are gated to admins in RLS.

Apply it in the Supabase SQL editor, or with the Supabase CLI:

```bash
supabase db reset
```

Document binaries belong in Supabase Storage; `documents.storage_path` holds the object path.

---

## Integrations (architecture ready)

The demo ships with the seam points for production automation; no external credentials are required to run it.

| Capability | Seam | Notes |
|-----------|------|-------|
| Booking | `buildSlots` / consultation actions | Swap for Cal.com or Google Calendar free/busy + event creation. |
| Reminders | `organization_settings.reminder_hours_before` | Trigger email/SMS via Resend/Twilio or an n8n schedule. |
| AI receptionist | `src/lib/receptionist.ts` | Deterministic script; swap `decide()` for an LLM call behind a server route. |
| Automations | `audit_logs` + follow-up tasks | Emit webhooks to n8n/Zapier on inquiry/consultation events. |
| Documents | `documents` table | Supabase Storage signed URLs. |

---

## Deploy (Vercel)

1. Push the repo to GitHub.
2. Import it in Vercel.
3. Add env vars from `.env.example` (only needed once you wire the real database/integrations).
4. Deploy — no build-time secrets required for the demo.

The demo needs no environment variables to run; all state is local.

---

## License / use

Demonstration project. Not legal software. Replace fictional branding and seed data before any real-world use.
