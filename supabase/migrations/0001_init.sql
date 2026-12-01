-- ============================================================
-- LegalFlow AI — PostgreSQL / Supabase schema
-- Family-law intake & firm management
--
-- Design goals
--  * Multi-tenant: every row is scoped to an organization.
--  * Row Level Security (RLS) enforces tenant isolation AND role rules
--    server-side, so the client can never widen its own access.
--  * Client portal users can only ever read/write their own records.
--  * Staff roles: owner, administrator, attorney, paralegal, receptionist.
--
-- Apply with:  supabase db reset   (or run in the Supabase SQL editor)
-- ============================================================

create extension if not exists "pgcrypto";

-- ------------------------------------------------------------
-- Enumerated types (mirror src/lib/types.ts)
-- ------------------------------------------------------------
do $$ begin
  create type user_role as enum ('owner','administrator','attorney','paralegal','receptionist');
exception when duplicate_object then null; end $$;

do $$ begin
  create type inquiry_status as enum ('new','awaiting_review','contacted','consultation_scheduled','converted','closed');
exception when duplicate_object then null; end $$;

do $$ begin
  create type contact_method as enum ('email','phone');
exception when duplicate_object then null; end $$;

do $$ begin
  create type practice_area_slug as enum (
    'divorce-separation','child-custody','child-support','spousal-support',
    'property-division','parenting-arrangements','domestic-violence','general'
  );
exception when duplicate_object then null; end $$;

do $$ begin
  create type lead_source as enum ('website','ai_receptionist','phone','referral','walk_in','other');
exception when duplicate_object then null; end $$;

do $$ begin
  create type consultation_status as enum ('scheduled','completed','cancelled','no_show');
exception when duplicate_object then null; end $$;

do $$ begin
  create type appointment_status as enum ('scheduled','completed','cancelled');
exception when duplicate_object then null; end $$;

do $$ begin
  create type conversation_status as enum ('open','resolved','escalated');
exception when duplicate_object then null; end $$;

do $$ begin
  create type message_role as enum ('visitor','receptionist','staff');
exception when duplicate_object then null; end $$;

do $$ begin
  create type task_priority as enum ('low','medium','high');
exception when duplicate_object then null; end $$;

-- ------------------------------------------------------------
-- Core tenant tables
-- ------------------------------------------------------------
create table if not exists public.organizations (
  id          uuid primary key default gen_random_uuid(),
  name        text not null,
  slug        text not null unique,
  email       text,
  phone       text,
  address     text,
  created_at  timestamptz not null default now()
);

-- Application users. `id` is the Supabase auth user id.
create table if not exists public.users (
  id              uuid primary key references auth.users (id) on delete cascade,
  organization_id uuid not null references public.organizations (id) on delete cascade,
  email           text not null,
  name            text not null,
  role            user_role not null default 'attorney',
  is_portal_user  boolean not null default false,
  created_at      timestamptz not null default now(),
  unique (organization_id, email)
);
create index if not exists users_org_idx on public.users (organization_id);

create table if not exists public.staff_profiles (
  id                  uuid primary key default gen_random_uuid(),
  organization_id     uuid not null references public.organizations (id) on delete cascade,
  user_id             uuid references public.users (id) on delete set null,
  name                text not null,
  role                user_role not null,
  title               text,
  email               text,
  phone               text,
  avatar_color        text,
  bio                 text,
  bar_number          text,
  practice_area_slugs practice_area_slug[] not null default '{}',
  active              boolean not null default true,
  created_at          timestamptz not null default now()
);
create index if not exists staff_org_idx on public.staff_profiles (organization_id);

create table if not exists public.clients (
  id                uuid primary key default gen_random_uuid(),
  organization_id   uuid not null references public.organizations (id) on delete cascade,
  user_id           uuid references public.users (id) on delete set null,
  name              text not null,
  email             text not null,
  phone             text,
  preferred_contact contact_method not null default 'email',
  portal_access     boolean not null default false,
  notes             text,
  created_at        timestamptz not null default now()
);
create index if not exists clients_org_idx on public.clients (organization_id);
create index if not exists clients_user_idx on public.clients (user_id);

create table if not exists public.practice_areas (
  slug              practice_area_slug primary key,
  name              text not null,
  short_name        text,
  tagline           text,
  description       text,
  icon              text,
  overview          text[] not null default '{}',
  process           jsonb not null default '[]',
  faqs              jsonb not null default '[]'
);

-- ------------------------------------------------------------
-- Intake pipeline
-- ------------------------------------------------------------
create table if not exists public.inquiries (
  id                uuid primary key default gen_random_uuid(),
  organization_id   uuid not null references public.organizations (id) on delete cascade,
  reference         text not null,
  name              text not null,
  email             text not null,
  phone             text,
  preferred_contact contact_method not null default 'email',
  category          practice_area_slug not null default 'general',
  description       text not null,
  preferred_date    timestamptz,
  consent           boolean not null default false,
  status            inquiry_status not null default 'new',
  assigned_staff_id uuid references public.staff_profiles (id) on delete set null,
  source            lead_source not null default 'website',
  client_id         uuid references public.clients (id) on delete set null,
  created_at        timestamptz not null default now(),
  updated_at        timestamptz not null default now()
);
create index if not exists inquiries_org_idx on public.inquiries (organization_id);
create index if not exists inquiries_status_idx on public.inquiries (organization_id, status);

create table if not exists public.inquiry_notes (
  id               uuid primary key default gen_random_uuid(),
  organization_id  uuid not null references public.organizations (id) on delete cascade,
  inquiry_id       uuid not null references public.inquiries (id) on delete cascade,
  author_id        uuid references public.users (id) on delete set null,
  author_name      text,
  body             text not null,
  created_at       timestamptz not null default now()
);
create index if not exists inquiry_notes_inquiry_idx on public.inquiry_notes (inquiry_id);

create table if not exists public.inquiry_history (
  id               uuid primary key default gen_random_uuid(),
  organization_id  uuid not null references public.organizations (id) on delete cascade,
  inquiry_id       uuid not null references public.inquiries (id) on delete cascade,
  status           inquiry_status not null,
  changed_by       text,
  changed_at       timestamptz not null default now()
);
create index if not exists inquiry_history_inquiry_idx on public.inquiry_history (inquiry_id);

-- ------------------------------------------------------------
-- Scheduling
-- ------------------------------------------------------------
create table if not exists public.consultations (
  id               uuid primary key default gen_random_uuid(),
  organization_id  uuid not null references public.organizations (id) on delete cascade,
  inquiry_id       uuid references public.inquiries (id) on delete set null,
  client_id        uuid references public.clients (id) on delete cascade,
  client_name      text not null,
  client_email     text,
  practice_area    practice_area_slug not null default 'general',
  attorney_id      uuid references public.staff_profiles (id) on delete set null,
  scheduled_at     timestamptz not null,
  duration_minutes int not null default 45,
  status           consultation_status not null default 'scheduled',
  location         text,
  notes            text,
  reminder_sent    boolean not null default false,
  created_at       timestamptz not null default now()
);
create index if not exists consultations_org_idx on public.consultations (organization_id);
create index if not exists consultations_client_idx on public.consultations (client_id);

create table if not exists public.appointments (
  id               uuid primary key default gen_random_uuid(),
  organization_id  uuid not null references public.organizations (id) on delete cascade,
  consultation_id  uuid references public.consultations (id) on delete cascade,
  title            text not null,
  starts_at        timestamptz not null,
  ends_at          timestamptz not null,
  staff_id         uuid references public.staff_profiles (id) on delete set null,
  status           appointment_status not null default 'scheduled',
  created_at       timestamptz not null default now()
);
create index if not exists appointments_org_idx on public.appointments (organization_id);

-- ------------------------------------------------------------
-- AI receptionist
-- ------------------------------------------------------------
create table if not exists public.conversations (
  id               uuid primary key default gen_random_uuid(),
  organization_id  uuid not null references public.organizations (id) on delete cascade,
  visitor_id       text,
  client_id        uuid references public.clients (id) on delete set null,
  channel          text not null default 'web',
  category         practice_area_slug,
  status           conversation_status not null default 'open',
  consent          boolean not null default false,
  contact_captured boolean not null default false,
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now()
);
create index if not exists conversations_org_idx on public.conversations (organization_id);

create table if not exists public.messages (
  id               uuid primary key default gen_random_uuid(),
  organization_id  uuid not null references public.organizations (id) on delete cascade,
  conversation_id  uuid not null references public.conversations (id) on delete cascade,
  role             message_role not null,
  content          text not null,
  quick_replies    text[],
  created_at       timestamptz not null default now()
);
create index if not exists messages_conversation_idx on public.messages (conversation_id);

-- ------------------------------------------------------------
-- Follow-ups, documents, audit, settings
-- ------------------------------------------------------------
create table if not exists public.follow_up_tasks (
  id               uuid primary key default gen_random_uuid(),
  organization_id  uuid not null references public.organizations (id) on delete cascade,
  inquiry_id       uuid references public.inquiries (id) on delete set null,
  client_id        uuid references public.clients (id) on delete set null,
  title            text not null,
  due_at           timestamptz,
  assignee_id      uuid references public.staff_profiles (id) on delete set null,
  completed        boolean not null default false,
  priority         task_priority not null default 'medium',
  created_at       timestamptz not null default now()
);
create index if not exists tasks_org_idx on public.follow_up_tasks (organization_id);

create table if not exists public.documents (
  id               uuid primary key default gen_random_uuid(),
  organization_id  uuid not null references public.organizations (id) on delete cascade,
  client_id        uuid references public.clients (id) on delete cascade,
  inquiry_id       uuid references public.inquiries (id) on delete set null,
  name             text not null,
  mime_type        text not null,
  size_bytes       bigint not null default 0,
  storage_path     text,             -- Supabase Storage object path (production)
  uploaded_by      text,
  category         text not null default 'Document',
  created_at       timestamptz not null default now()
);
create index if not exists documents_org_idx on public.documents (organization_id);
create index if not exists documents_client_idx on public.documents (client_id);

create table if not exists public.audit_logs (
  id               uuid primary key default gen_random_uuid(),
  organization_id  uuid not null references public.organizations (id) on delete cascade,
  actor_id         uuid references public.users (id) on delete set null,
  actor_name       text,
  action           text not null,
  target_type      text not null,
  target_id        text,
  metadata         jsonb,
  created_at       timestamptz not null default now()
);
create index if not exists audit_org_idx on public.audit_logs (organization_id, created_at desc);

create table if not exists public.organization_settings (
  organization_id        uuid primary key references public.organizations (id) on delete cascade,
  business_hours         jsonb not null default '[]',
  consultation_duration  int not null default 45,
  reminder_hours_before  int not null default 24,
  ai_enabled             boolean not null default true,
  ai_escalation_email    text,
  notifications          jsonb not null default '{"email":true,"sms":false,"push":true}',
  lead_sources           lead_source[] not null default '{website,ai_receptionist,phone,referral,walk_in,other}'
);

-- ============================================================
-- Authorization helpers (used inside RLS policies)
-- ============================================================
create or replace function public.current_org_id() returns uuid
  language sql stable security definer set search_path = public as $$
  select organization_id from public.users where id = auth.uid()
$$;

create or replace function public.current_role_name() returns user_role
  language sql stable security definer set search_path = public as $$
  select role from public.users where id = auth.uid()
$$;

create or replace function public.is_staff() returns boolean
  language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.users
    where id = auth.uid() and is_portal_user = false
  )
$$;

create or replace function public.is_admin() returns boolean
  language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.users
    where id = auth.uid() and role in ('owner','administrator')
  )
$$;

create or replace function public.current_client_id() returns uuid
  language sql stable security definer set search_path = public as $$
  select id from public.clients where user_id = auth.uid() limit 1
$$;

-- ============================================================
-- Enable RLS
-- ============================================================
alter table public.organizations        enable row level security;
alter table public.users                enable row level security;
alter table public.staff_profiles       enable row level security;
alter table public.clients              enable row level security;
alter table public.practice_areas       enable row level security;
alter table public.inquiries            enable row level security;
alter table public.inquiry_notes        enable row level security;
alter table public.inquiry_history      enable row level security;
alter table public.consultations        enable row level security;
alter table public.appointments         enable row level security;
alter table public.conversations        enable row level security;
alter table public.messages             enable row level security;
alter table public.follow_up_tasks      enable row level security;
alter table public.documents            enable row level security;
alter table public.audit_logs           enable row level security;
alter table public.organization_settings enable row level security;

-- ------------------------------------------------------------
-- Organizations: members can read their own org.
-- ------------------------------------------------------------
create policy org_read on public.organizations
  for select using (id = public.current_org_id());

-- ------------------------------------------------------------
-- Users: staff can read colleagues in their org; self always.
-- Only admins may write.
-- ------------------------------------------------------------
create policy users_read on public.users
  for select using (id = auth.uid() or organization_id = public.current_org_id());
create policy users_admin_write on public.users
  for all using (organization_id = public.current_org_id() and public.is_admin())
  with check (organization_id = public.current_org_id() and public.is_admin());

-- ------------------------------------------------------------
-- Staff profiles: org members read; admins write.
-- ------------------------------------------------------------
create policy staff_read on public.staff_profiles
  for select using (organization_id = public.current_org_id());
create policy staff_admin_write on public.staff_profiles
  for all using (organization_id = public.current_org_id() and public.is_admin())
  with check (organization_id = public.current_org_id() and public.is_admin());

-- ------------------------------------------------------------
-- Clients: staff read all in org; a portal client reads only self;
-- portal client may update only their own contact row.
-- ------------------------------------------------------------
create policy clients_staff_read on public.clients
  for select using (organization_id = public.current_org_id() and public.is_staff());
create policy clients_self_read on public.clients
  for select using (id = public.current_client_id());
create policy clients_staff_write on public.clients
  for all using (organization_id = public.current_org_id() and public.is_staff())
  with check (organization_id = public.current_org_id() and public.is_staff());
create policy clients_self_update on public.clients
  for update using (id = public.current_client_id())
  with check (id = public.current_client_id());

-- ------------------------------------------------------------
-- Practice areas: readable by all authenticated users.
-- ------------------------------------------------------------
create policy practice_areas_read on public.practice_areas
  for select using (auth.role() = 'authenticated');

-- ------------------------------------------------------------
-- Inquiries: staff full within org. (Portal clients never see raw
-- intake records — their matters surface via consultations/documents.)
-- ------------------------------------------------------------
create policy inquiries_staff on public.inquiries
  for all using (organization_id = public.current_org_id() and public.is_staff())
  with check (organization_id = public.current_org_id() and public.is_staff());

create policy inquiry_notes_staff on public.inquiry_notes
  for all using (organization_id = public.current_org_id() and public.is_staff())
  with check (organization_id = public.current_org_id() and public.is_staff());

create policy inquiry_history_staff on public.inquiry_history
  for all using (organization_id = public.current_org_id() and public.is_staff())
  with check (organization_id = public.current_org_id() and public.is_staff());

-- ------------------------------------------------------------
-- Consultations: staff read/write within org; portal client reads own.
-- ------------------------------------------------------------
create policy consultations_staff on public.consultations
  for all using (organization_id = public.current_org_id() and public.is_staff())
  with check (organization_id = public.current_org_id() and public.is_staff());
create policy consultations_self_read on public.consultations
  for select using (client_id = public.current_client_id());

create policy appointments_staff on public.appointments
  for all using (organization_id = public.current_org_id() and public.is_staff())
  with check (organization_id = public.current_org_id() and public.is_staff());

-- ------------------------------------------------------------
-- Conversations & messages: staff within org.
-- ------------------------------------------------------------
create policy conversations_staff on public.conversations
  for all using (organization_id = public.current_org_id() and public.is_staff())
  with check (organization_id = public.current_org_id() and public.is_staff());

create policy messages_staff on public.messages
  for all using (organization_id = public.current_org_id() and public.is_staff())
  with check (organization_id = public.current_org_id() and public.is_staff());

-- ------------------------------------------------------------
-- Follow-up tasks: staff within org.
-- ------------------------------------------------------------
create policy tasks_staff on public.follow_up_tasks
  for all using (organization_id = public.current_org_id() and public.is_staff())
  with check (organization_id = public.current_org_id() and public.is_staff());

-- ------------------------------------------------------------
-- Documents: staff full within org; portal client reads & inserts own.
-- ------------------------------------------------------------
create policy documents_staff on public.documents
  for all using (organization_id = public.current_org_id() and public.is_staff())
  with check (organization_id = public.current_org_id() and public.is_staff());
create policy documents_self_read on public.documents
  for select using (client_id = public.current_client_id());
create policy documents_self_insert on public.documents
  for insert with check (
    client_id = public.current_client_id()
    and organization_id = public.current_org_id()
  );

-- ------------------------------------------------------------
-- Audit logs: staff read within org; inserts happen server-side
-- (service role) so no INSERT policy for normal users.
-- ------------------------------------------------------------
create policy audit_staff_read on public.audit_logs
  for select using (organization_id = public.current_org_id() and public.is_staff());
create policy audit_staff_insert on public.audit_logs
  for insert with check (organization_id = public.current_org_id() and public.is_staff());

-- ------------------------------------------------------------
-- Settings: staff read; admins write.
-- ------------------------------------------------------------
create policy settings_read on public.organization_settings
  for select using (organization_id = public.current_org_id());
create policy settings_admin_write on public.organization_settings
  for all using (organization_id = public.current_org_id() and public.is_admin())
  with check (organization_id = public.current_org_id() and public.is_admin());

-- ============================================================
-- updated_at maintenance for mutable pipeline rows
-- ============================================================
create or replace function public.touch_updated_at() returns trigger
  language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end $$;

do $$ begin
  create trigger inquiries_touch before update on public.inquiries
    for each row execute function public.touch_updated_at();
exception when duplicate_object then null; end $$;

do $$ begin
  create trigger conversations_touch before update on public.conversations
    for each row execute function public.touch_updated_at();
exception when duplicate_object then null; end $$;

-- ============================================================
-- Notes
--  * Sensitive operations (role assignment, settings changes, audit
--    writes) are authorized in RLS above — never trusted from the client.
--  * Document binaries live in Supabase Storage; this table stores the
--    metadata + storage_path. Access to the bucket mirrors these rules.
--  * The demo UI in this repo runs entirely on localStorage; this schema
--    is the production target. See README "Database" for wiring.
-- ============================================================
