-- Casa Luxe Supabase Postgres Schema & Row Level Security (RLS)
-- Run this in your Supabase SQL Editor.

create extension if not exists pgcrypto;

-- 1. Admin Users Table (maps Supabase Auth users to admin privileges)
create table if not exists public.admin_users (
  id uuid primary key references auth.users(id) on delete cascade,
  email text unique not null,
  created_at timestamptz not null default now()
);

-- 2. Leads Table
create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  phone text not null,
  email text,
  property_type text,
  area text,
  need text not null,
  timing text,
  message text,
  photo_urls text[] not null default '{}',
  source text,
  utm_source text,
  utm_campaign text,
  utm_content text,
  status text not null default 'new' check (status in ('new', 'contacted', 'quote-sent', 'won', 'lost')),
  notes text not null default '',
  consent_given boolean not null default true
);

-- 3. Products Table
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  category text not null check (category in ('curtains', 'sofas')),
  slug text unique not null,
  edition text not null default 'Custom & Ready-Made',
  starting_price_label text not null default 'Starting from AED [EDIT ME]',
  description text not null default '',
  images jsonb not null default '[]'::jsonb,
  fabrics jsonb not null default '[]'::jsonb,
  colors jsonb not null default '[]'::jsonb,
  is_active boolean not null default true
);

-- Helper: returns true only if current authenticated user is in admin_users
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.admin_users
    where id = auth.uid()
  );
$$;

-- Enable Row Level Security on all tables
alter table public.admin_users enable row level security;
alter table public.leads enable row level security;
alter table public.products enable row level security;

-- admin_users policies: an authenticated user can only read their own row
drop policy if exists "admin_users_read_own" on public.admin_users;
create policy "admin_users_read_own"
  on public.admin_users
  for select
  to authenticated
  using (auth.uid() = id);

-- leads policies: public can ONLY insert with consent; only admins can read/update/delete
drop policy if exists "leads_public_insert" on public.leads;
create policy "leads_public_insert"
  on public.leads
  for insert
  to anon, authenticated
  with check (consent_given = true);

drop policy if exists "leads_admin_select" on public.leads;
create policy "leads_admin_select"
  on public.leads
  for select
  to authenticated
  using (public.is_admin());

drop policy if exists "leads_admin_update" on public.leads;
create policy "leads_admin_update"
  on public.leads
  for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "leads_admin_delete" on public.leads;
create policy "leads_admin_delete"
  on public.leads
  for delete
  to authenticated
  using (public.is_admin());

-- products policies: public can read active products; only admins can insert/update/delete
drop policy if exists "products_public_select" on public.products;
create policy "products_public_select"
  on public.products
  for select
  to anon, authenticated
  using (is_active = true or public.is_admin());

drop policy if exists "products_admin_insert" on public.products;
create policy "products_admin_insert"
  on public.products
  for insert
  to authenticated
  with check (public.is_admin());

drop policy if exists "products_admin_update" on public.products;
create policy "products_admin_update"
  on public.products
  for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "products_admin_delete" on public.products;
create policy "products_admin_delete"
  on public.products
  for delete
  to authenticated
  using (public.is_admin());

-- Explicit Table & Function Grants (RLS remains enabled and enforced)
grant usage on schema public to anon, authenticated, service_role;
grant execute on function public.is_admin() to anon, authenticated, service_role;

-- leads: anon can ONLY insert (RLS enforces consent_given = true); authenticated admins can manage
revoke all on table public.leads from anon, authenticated;
grant insert on table public.leads to anon, authenticated;
grant select, update, delete on table public.leads to authenticated;
grant all on table public.leads to service_role;

-- products: public can read; authenticated admins can manage
revoke all on table public.products from anon, authenticated;
grant select on table public.products to anon, authenticated;
grant insert, update, delete on table public.products to authenticated;
grant all on table public.products to service_role;

-- admin_users: authenticated users can only read their own row (enforced by RLS)
revoke all on table public.admin_users from anon, authenticated;
grant select on table public.admin_users to authenticated;
grant all on table public.admin_users to service_role;

-- Storage Buckets
insert into storage.buckets (id, name, public)
values ('lead-photos', 'lead-photos', false)
on conflict (id) do nothing;

insert into storage.buckets (id, name, public)
values ('product-photos', 'product-photos', true)
on conflict (id) do nothing;

-- Storage Policies for product-photos (public read, admin write)
drop policy if exists "product_photos_public_read" on storage.objects;
create policy "product_photos_public_read"
  on storage.objects
  for select
  to anon, authenticated
  using (bucket_id = 'product-photos');

drop policy if exists "product_photos_admin_write" on storage.objects;
create policy "product_photos_admin_write"
  on storage.objects
  for all
  to authenticated
  using (bucket_id = 'product-photos' and public.is_admin())
  with check (bucket_id = 'product-photos' and public.is_admin());
