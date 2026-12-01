# LEGALFLOW AI — MASTER DEVELOPMENT PROMPT

## YOUR ROLE
Act as a senior full-stack engineer, SaaS architect, UI/UX designer, AI engineer, and QA engineer.

Build a complete, professional family law firm technology demonstration. Do not merely provide instructions. Create files, write code, run commands, test functionality, and fix errors.

## PROJECT
Agency: LegalFlow AI
Product: LegalFlow Intake
Demo firm: Sterling & Associates Family Law
Purpose: A premium website, AI receptionist, client intake system, appointment automation, and law firm management dashboard.

Project location:
D:\AI-Workstation\Projects\LegalFlow-AI

## DEVELOPMENT RULES
1. Work phase by phase.
2. Inspect the computer environment before installing dependencies.
3. Never delete unrelated files.
4. Keep project files and dependencies on D: wherever possible.
5. Use TypeScript.
6. Keep the project runnable after every phase.
7. Do not use fake buttons or decorative functionality.
8. Use fictional demonstration data.
9. Never expose credentials or API keys.
10. Do not incur paid API costs.
11. Do not publish anything without approval.
12. Test your implementation.
13. If an integration needs credentials, create a working demo alternative.
14. Do not stop after creating the homepage.

# PHASE 0 — ENVIRONMENT AND PROJECT SETUP

- Inspect Node.js, npm, Git, and available disk space.
- Create the project directory if it does not exist.
- Initialize Git.
- Initialize a Next.js TypeScript project.
- Configure Tailwind CSS and shadcn/ui.
- Create a scalable folder structure.
- Document setup instructions.

# PHASE 1 — PROFESSIONAL DESIGN SYSTEM

Create a premium legal technology visual identity.

Colors:
- Midnight navy.
- Warm ivory.
- Champagne gold.
- Slate gray.
- Muted sage.

Fonts:
- Playfair Display or Libre Baskerville for headings.
- Inter or Manrope for body text and dashboards.

Use:
- Lucide icons.
- Consistent spacing.
- Refined animations.
- Responsive layouts.
- Professional imagery.
- Accessible colors.
- Excellent visual hierarchy.

Avoid generic AI-generated website designs, excessive gradients, excessive rounded cards, and unnecessary glassmorphism.

# PHASE 2 — FAMILY LAW FIRM WEBSITE

Create a complete responsive website for the fictional firm Sterling & Associates Family Law.

Pages:
- Homepage.
- About.
- Attorneys.
- Practice Areas.
- Individual practice area pages.
- Contact.
- Consultation booking.
- Privacy Policy.
- Terms of Use.

Practice areas:
- Divorce and separation.
- Child custody.
- Child support.
- Spousal support.
- Property division.
- Parenting arrangements.
- Domestic violence and protective orders.

Include:
- Professional navigation.
- Hero section.
- Consultation CTA.
- Attorney profiles.
- Practice area cards.
- About section.
- FAQs.
- Testimonials clearly identified as fictional demo content.
- Footer and contact details.

All navigation and buttons must work.

# PHASE 3 — AI RECEPTIONIST

Create a functional interactive AI receptionist.

It must:
- Welcome visitors.
- Answer common firm-related questions.
- Identify the general legal service requested.
- Collect basic contact details with consent.
- Categorize inquiries.
- Offer consultation booking.
- Escalate sensitive questions to human staff.

Create a provider-independent AI architecture.

Provide a scripted demo mode that works without API keys.

AI SAFETY:
- Never claim to be a lawyer.
- Never provide legal advice.
- Never guarantee legal outcomes.
- Never invent laws or procedures.
- Never claim that chatbot conversations are automatically privileged.
- Do not solicit unnecessary confidential information.
- Handle domestic violence situations with care and provide appropriate emergency guidance.
- Never send potentially dangerous automated messages to a person experiencing abuse.

# PHASE 4 — CLIENT INTAKE

Build a working intake form.

Fields:
- Name.
- Email.
- Phone.
- Preferred contact method.
- General inquiry category.
- Brief inquiry description.
- Preferred consultation date.
- Consent.

Features:
- Validation.
- Submission confirmation.
- Inquiry categorization.
- Status management.
- Staff assignment.
- Internal notes.
- Inquiry history.

Statuses:
- New.
- Awaiting Review.
- Contacted.
- Consultation Scheduled.
- Converted.
- Closed.

Use fictional records.

# PHASE 5 — ADMIN DASHBOARD

Create an authenticated professional SaaS dashboard.

Sidebar:
- Overview.
- Inquiries.
- Clients.
- Consultations.
- Calendar.
- AI Receptionist.
- Follow-ups.
- Documents.
- Analytics.
- Staff.
- Settings.

Overview:
- Total inquiries.
- New inquiries.
- Pending consultations.
- Conversion rate.
- Upcoming appointments.
- Recent activity.
- Inquiry trends.
- Practice area distribution.

Inquiries:
- Search.
- Filters.
- Sorting.
- Status changes.
- Staff assignment.
- Internal notes.
- Inquiry details.

Clients:
- Client directory.
- Contact details.
- Linked inquiries.
- Consultation history.

Calendar:
- Monthly, weekly, and daily views.
- Create, reschedule, and cancel appointments.

Analytics:
- Monthly inquiries.
- Conversion rate.
- Popular practice areas.
- Lead sources.
- Consultation trends.

Use Recharts and working application state.

# PHASE 6 — AUTOMATION

Implement:
- Consultation scheduling.
- Available time slots.
- Booking confirmations.
- Appointment reminders.
- Follow-up tasks.
- Staff notifications.
- Inquiry response tracking.

Prepare integration architecture for:
- Cal.com.
- Google Calendar.
- Email.
- n8n.

Provide local demo functionality where credentials are missing.

Do not send real messages without authorization.

# PHASE 7 — CLIENT PORTAL

Create:
- Client login.
- Client dashboard.
- Consultation details.
- Document upload interface.
- Communication history.
- Account settings.

Implement secure authentication, file validation, private document access, role permissions, and audit logging.

Use fictional records only.

# PHASE 8 — DATABASE

Use PostgreSQL and Supabase-compatible architecture.

Entities:
- organizations.
- users.
- staff_profiles.
- inquiries.
- clients.
- consultations.
- appointments.
- practice_areas.
- conversations.
- messages.
- follow_up_tasks.
- documents.
- audit_logs.
- organization_settings.

Implement organization-level data isolation.

Roles:
- Owner.
- Administrator.
- Attorney.
- Paralegal.
- Receptionist.

Sensitive operations must be authorized server-side.

# PHASE 9 — DEMO MODE

Create a polished demonstration environment.

Include:
- Fictional law firm.
- Fictional attorneys.
- Sample inquiries.
- Sample consultations.
- Sample analytics.
- Interactive AI receptionist.
- Working dashboard.
- Sample client portal.

The demo must work without paid API credentials or external database configuration.

Clearly label fictional information.

Provide easy demo access without compromising production authentication.

# PHASE 10 — TESTING

Test:
- Every route.
- Navigation.
- Forms.
- Validation.
- Authentication.
- Dashboard.
- AI receptionist.
- Appointment booking.
- Database operations.
- Responsive layouts.
- Error states.
- Security boundaries.

Run linting, TypeScript checks, and production builds.

Fix errors.

Never claim something works without testing it.

# PHASE 11 — GITHUB AND DEPLOYMENT

Prepare:
- README.md.
- .gitignore.
- .env.example.
- Installation instructions.
- Deployment instructions.
- Environment variable documentation.

Use Vercel-ready configuration and Supabase for hosted PostgreSQL if configured.

If GitHub CLI is authenticated, prepare a private repository. Never publish without my approval.

Never commit credentials.

# PHASE 12 — SALES MATERIALS

Create SALES-PRESENTATION.md containing:
- Product overview.
- Problems solved.
- Features.
- Business benefits.
- Suggested service packages.
- Suggested recurring pricing.
- Customization options.
- Sales demonstration flow.
- Discovery questions.
- Client onboarding process.

Create DEMO-SCRIPT.md containing a professional five-minute sales demonstration.

# FINAL DELIVERABLES

I expect:
1. Premium family law website.
2. Interactive AI receptionist.
3. Client intake system.
4. Complete admin dashboard.
5. Appointment scheduling.
6. Follow-up automation architecture.
7. Client portal prototype.
8. Fictional demo data.
9. GitHub-ready codebase.
10. Deployment documentation.
11. Sales presentation.
12. Five-minute demo script.

# EXECUTION INSTRUCTIONS

START WITH PHASE 0.

Inspect my environment and create the project.

Then implement each phase in sequence.

Do not simply tell me what you intend to build.

Actually build it, test it, and fix problems.

If context limits prevent completion, save progress in PROGRESS.md and explain exactly which phase is completed and what remains.

The final product must look and feel like a premium commercial SaaS product suitable for presenting to real family law firms.
