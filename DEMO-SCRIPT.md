# LegalFlow AI — Demo Script

A click-by-click walkthrough for showing the product to a prospect. ~10 minutes.
Every person, client, and matter is **fictional** — say so up front.

---

## Before you start

- Run `npm run build && npm run start` (or `npm run dev`).
- Open the site in a clean browser window.
- Have two tabs ready: the **public site** and **`/dashboard`**.
- To reset between demos: open DevTools → Application → Local Storage → clear `legalflow_state_v1` and `legalflow_state_v1_session`, then reload. (Or use an incognito window.)

---

## 1. The first impression (60s) — public site

- Open `/`. Point out: premium navy/ivory/gold brand, clear practice areas, "Book a Free Consultation" CTA.
- Skim `/practice-areas` and `/attorneys` — "fully editable content, real firm branding."
- **Talking point:** "This is what your clients see — credible and calm, which matters in family law."

## 2. The AI receptionist (2 min) — `/consult`

- Open `/consult` (or the chat widget).
- Type: **"I need help with child custody."**
  - It detects the practice area and captures details step by step.
- Complete the flow → note the **reference number** and the booked consultation.
- **Safety demo:** start a new chat and type **"I'm scared, he's threatening me."**
  - It immediately shows the safety/escalation message and routes to a human — it does **not** try to handle it as a normal lead.
- **Advice demo:** type **"Just tell me if I'll win custody."**
  - It declines to give advice and offers a consultation instead.
- **Talking point:** "Safety-first, and it never gives legal advice."

## 3. The dashboard (2 min) — `/dashboard`

- Open `/dashboard` and sign in with `demo@legalflow.ai` (any password).
- **Overview:** live metrics — new inquiries, conversion, response time, today's consultations.
- Point out the sidebar — the full firm workspace.

## 4. Working a lead (2 min) — `/dashboard/inquiries`

- Open the newest inquiry (source may show **AI receptionist**).
- Show: status, assigned attorney, **internal notes**, and **status history**.
- Change status → note the audit trail.
- **Convert** to a client / consultation.
- **Talking point:** "Every lead is tracked from first contact to signed client."

## 5. Scheduling (1 min) — `/dashboard/consultations` & `/dashboard/calendar`

- Show booked consultations, reminders, reschedule/cancel.
- Calendar view of the week.
- **Talking point:** "Configurable slots, reminder automation ready for Cal.com / Google Calendar."

## 6. The client's side (2 min) — `/portal`

- Open `/portal` → sign in with `jordan.whitfield@example.com`.
- Show: their next consultation, **documents**, **matters**, and the **secure message thread**.
- Emphasize: this client sees **only their own data** — no other client's documents appear.
- **Talking point:** "Self-serve reduces admin calls and feels premium."

## 7. Reports & control (1 min) — `/dashboard/analytics`, `/dashboard/staff`, `/dashboard/settings`

- Analytics: lead sources, conversion, weekly trend.
- Staff & settings: roles, business hours, notification preferences, escalation email.
- **Talking point:** "Owner-level visibility and role-based access."

## 8. Close (30s)

- "It captures every inquiry, handles sensitive cases safely, gives you full visibility, and gives clients a premium portal — for less than one recovered matter."
- Offer: 14-day pilot with their branding.
- Reference `SALES-PRESENTATION.md` for pricing and objections.

---

## Quick reference

| What | Where |
|------|-------|
| Public site | `/` |
| Book / AI chat | `/consult` |
| Staff dashboard | `/dashboard` |
| AI console | `/dashboard/ai-receptionist` |
| Client portal | `/portal` |
| Demo owner | `demo@legalflow.ai` |
| Demo client | `jordan.whitfield@example.com` |
