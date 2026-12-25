-- QAREEB (قريب) — Supabase PostgreSQL Database Schema
-- Moroccan Digital Services & Administrative Assistant
-- Note: Enable pgcrypto or uuid-ossp if not already enabled.

create extension if not exists "pgcrypto";

-- 1. Profiles (extends auth.users when Supabase Auth is enabled)
create table if not exists public.profiles (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text not null unique,
  preferred_language text not null default 'ar' check (preferred_language in ('ar', 'fr', 'en')),
  role text not null default 'user' check (role in ('user', 'admin')),
  theme text not null default 'light' check (theme in ('light', 'dark')),
  notifications_enabled boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 2. Categories
create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  name_ar text not null,
  name_fr text not null,
  name_en text not null,
  slug text not null unique,
  description_ar text not null default '',
  description_fr text not null default '',
  description_en text not null default '',
  icon text not null default 'Folder',
  visible boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

-- 3. Procedures
create table if not exists public.procedures (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  category_id uuid not null references public.categories(id) on delete restrict,
  title_ar text not null,
  title_fr text not null,
  title_en text not null,
  description_ar text not null,
  description_fr text not null,
  description_en text not null,
  eligibility_ar text not null default '',
  eligibility_fr text not null default '',
  eligibility_en text not null default '',
  where_to_apply_ar text not null default '',
  where_to_apply_fr text not null default '',
  where_to_apply_en text not null default '',
  required_documents jsonb not null default '[]'::jsonb,
  instructions jsonb not null default '[]'::jsonb,
  notes jsonb not null default '[]'::jsonb,
  fees text,
  processing_time text,
  official_source_url text,
  source_organization text not null default '',
  verification_status text not null default 'needs_review' check (verification_status in ('verified', 'needs_review', 'unverified')),
  last_verified_at timestamptz,
  published boolean not null default true,
  views_count integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_procedures_category on public.procedures(category_id);
create index if not exists idx_procedures_status on public.procedures(verification_status);
create index if not exists idx_procedures_published on public.procedures(published);

-- 4. Saved Procedures (Bookmarks)
create table if not exists public.saved_procedures (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  procedure_id uuid not null references public.procedures(id) on delete cascade,
  folder text not null default 'general',
  created_at timestamptz not null default now(),
  unique(user_id, procedure_id)
);

-- 5. Checklists
create table if not exists public.checklists (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  procedure_id uuid references public.procedures(id) on delete set null,
  title text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 6. Checklist Items
create table if not exists public.checklist_items (
  id uuid primary key default gen_random_uuid(),
  checklist_id uuid not null references public.checklists(id) on delete cascade,
  title text not null,
  completed boolean not null default false,
  notes text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 7. Reminders
create table if not exists public.reminders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  description text not null default '',
  reminder_date timestamptz not null,
  completed boolean not null default false,
  procedure_id uuid references public.procedures(id) on delete set null,
  created_at timestamptz not null default now()
);

-- 8. Assistant Conversations & Messages
create table if not exists public.assistant_conversations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  title text not null default 'New conversation',
  created_at timestamptz not null default now()
);

create table if not exists public.assistant_messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid not null references public.assistant_conversations(id) on delete cascade,
  role text not null check (role in ('user', 'assistant', 'system')),
  content text not null,
  sources jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now()
);

-- 9. Audit Logs
create table if not exists public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid references public.profiles(id) on delete set null,
  action text not null,
  entity_type text not null,
  entity_id text,
  created_at timestamptz not null default now()
);

-- 10. Contact Messages
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  subject text not null,
  message text not null,
  created_at timestamptz not null default now()
);

-- Row Level Security (RLS)
alter table public.profiles enable row level security;
alter table public.categories enable row level security;
alter table public.procedures enable row level security;
alter table public.saved_procedures enable row level security;
alter table public.checklists enable row level security;
alter table public.checklist_items enable row level security;
alter table public.reminders enable row level security;
alter table public.assistant_conversations enable row level security;
alter table public.assistant_messages enable row level security;
alter table public.audit_logs enable row level security;

-- Helper function to check admin role
create or replace function public.is_admin(uid uuid)
returns boolean
language sql
security definer
stable
as $$
  select exists (
    select 1 from public.profiles where id = uid and role = 'admin'
  );
$$;

-- Policies
create policy "Public read visible categories" on public.categories
  for select using (visible = true or public.is_admin(auth.uid()));

create policy "Admin manage categories" on public.categories
  for all using (public.is_admin(auth.uid()));

create policy "Public read published procedures" on public.procedures
  for select using (published = true or public.is_admin(auth.uid()));

create policy "Admin manage procedures" on public.procedures
  for all using (public.is_admin(auth.uid()));

create policy "Users manage own profile" on public.profiles
  for select using (auth.uid() = id or public.is_admin(auth.uid()));

create policy "Users update own profile" on public.profiles
  for update using (auth.uid() = id)
  with check (auth.uid() = id and role = (select role from public.profiles where id = auth.uid()));

create policy "Users manage own saved procedures" on public.saved_procedures
  for all using (auth.uid() = user_id);

create policy "Users manage own checklists" on public.checklists
  for all using (auth.uid() = user_id);

create policy "Users manage own checklist items" on public.checklist_items
  for all using (
    exists (
      select 1 from public.checklists c where c.id = checklist_id and c.user_id = auth.uid()
    )
  );

create policy "Users manage own reminders" on public.reminders
  for all using (auth.uid() = user_id);

create policy "Users manage own conversations" on public.assistant_conversations
  for all using (auth.uid() = user_id);

create policy "Users manage own messages" on public.assistant_messages
  for all using (
    exists (
      select 1 from public.assistant_conversations c where c.id = conversation_id and c.user_id = auth.uid()
    )
  );

create policy "Admins read audit logs" on public.audit_logs
  for select using (public.is_admin(auth.uid()));
