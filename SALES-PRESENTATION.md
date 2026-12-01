# LegalFlow AI — Sales Presentation

**The intake and client-experience platform for modern family law firms.**

> Demo product for "Sterling & Associates Family Law" — a fictional firm. Use this deck to walk a prospect through the working product.

---

## 1. The problem

Family law firms lose revenue at the front door.

- **Missed calls = missed cases.** Prospects call after hours or while staff are in court. Most never call back.
- **Slow response loses the client.** The first firm to respond usually wins the matter.
- **Intake is manual and inconsistent.** Important details (urgency, safety, jurisdiction) are collected ad hoc or not at all.
- **Sensitive situations get mishandled.** Domestic-violence and emergency indicators require careful, scripted handling — not a generic contact form.
- **No visibility.** Owners can't see how many leads arrive, where they leak, or how fast the team responds.

## 2. The solution

One platform that captures, qualifies, and converts every inquiry — while protecting the firm.

1. **AI receptionist, 24/7** — greets visitors, detects practice area, captures contact details, and books consultations in a guided conversation.
2. **Safety-first guardrails** — domestic-violence, emergency, and "give me legal advice" intents are routed to a human immediately with the right message.
3. **Structured intake** — every lead becomes a tracked inquiry with a reference number, status, owner, and full history.
4. **Full firm dashboard** — pipeline, clients, consultations, calendar, documents, follow-ups, analytics, staff, and settings in one place.
5. **Client portal** — clients self-serve their consultations, documents, and secure messages, reducing inbound admin load.

## 3. Who it's for

- Boutique and mid-size **family law** firms (1–25 attorneys).
- Firms spending on ads/referrals but **losing leads to slow response**.
- Firms that want **premium client experience** without hiring more intake staff.
- Multi-attorney practices that need **role-based access and an audit trail**.

## 4. What makes it different

| Generic CRM / form tools | LegalFlow AI |
|--------------------------|--------------|
| Generic contact form | Guided AI intake that actually qualifies |
| No legal safety handling | DV / emergency / advice-request routing built in |
| Staff-only view | Branded client portal included |
| Bolt-on scheduling | Native consultation booking + reminders architecture |
| "Trust us" security | Multi-tenant PostgreSQL with role-based RLS |
| AI black box | Deterministic, auditable intake you control |

## 5. The demo you can show in 10 minutes

1. **Landing page** — premium, trustworthy brand for a family law firm.
2. **Ask the AI receptionist** — "I need help with custody" → captures details → offers a consultation → safety example.
3. **Dashboard overview** — live pipeline, response metrics, recent activity.
4. **Inquiry detail** — status, notes, history, convert to client/consultation.
5. **Calendar + consultations** — booked slots, reminders, reschedule.
6. **Client portal** — the same matter from the client's side, scoped to only their data.
7. **Reports** — lead sources, conversion, workload.

See `DEMO-SCRIPT.md` for the click-by-click script.

## 6. Pricing (suggested)

| Plan | Monthly | Includes |
|------|---------|----------|
| **Starter** | $299/mo | Website intake, AI receptionist, 1 staff seat, email reminders |
| **Practice** | $599/mo | + full dashboard, calendar, documents, 5 seats, client portal |
| **Firm** | $1,199/mo | + unlimited seats, analytics, integrations (Cal.com/Google/Resend/n8n), priority support |
| **Setup** | $1,500 one-time | Branding, content, data migration, training |

*Anchor:* one recovered case typically pays for a year of the platform.

## 7. ROI framing

- **Capture after-hours leads** → even 2 extra consults/month at a $3–5k average matter value is a large multiple of the subscription.
- **Respond faster** → higher consult booking rate from existing ad/referral spend.
- **Reduce admin hours** → portal + automated follow-ups cut back-and-forth.
- **Protect the firm** → scripted safety handling and an audit trail reduce risk.

## 8. Objection handling

- *"Our clients won't use AI."* → It's a guided assistant, not a chatbot maze. Every step has a human path, and safety cases escalate instantly.
- *"We already have a website form."* → A form waits; this qualifies, books, and follows up automatically.
- *"Is our data safe?"* → Production schema is multi-tenant PostgreSQL with row-level security; portal clients only ever see their own records.
- *"We're too small."* → Starter plan is built for solo/small firms and pays for itself with one recovered matter.
- *"What about legal advice?"* → The assistant never gives advice; it explicitly routes advice requests to an attorney.

## 9. Call to action

- Book a 15-minute walkthrough.
- Start a 14-day pilot with your branding.
- We import your current leads and go live in days, not months.

---

**Contact:** demo@legalflow.ai · *Fictional demo firm — replace with your details.*
