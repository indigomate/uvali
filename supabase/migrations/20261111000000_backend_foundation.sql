create extension if not exists pgcrypto with schema extensions;

create schema if not exists private;
revoke all on schema private from public, anon, authenticated;
grant usage on schema private to service_role;

create or replace function private.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create table public.markets (
  id uuid primary key default extensions.gen_random_uuid(),
  code text not null unique check (code ~ '^[A-Z]{2}$'),
  name text not null check (char_length(name) between 2 and 100),
  locale text not null,
  currency text not null check (currency ~ '^[A-Z]{3}$'),
  timezone text not null,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.profiles (
  clerk_user_id text primary key check (char_length(clerk_user_id) between 1 and 255),
  email text,
  display_name text check (display_name is null or char_length(display_name) <= 120),
  avatar_url text,
  default_market_id uuid references public.markets(id) on delete set null,
  last_synced_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.categories (
  id uuid primary key default extensions.gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  name text not null check (char_length(name) between 2 and 80),
  description text,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.retailers (
  id uuid primary key default extensions.gen_random_uuid(),
  market_id uuid not null references public.markets(id) on delete restrict,
  slug text not null unique check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  legal_name text,
  display_name text not null check (char_length(display_name) between 2 and 120),
  description text,
  website_url text,
  logo_path text,
  status text not null default 'pending'
    check (status in ('pending', 'active', 'suspended', 'archived')),
  created_by text references public.profiles(clerk_user_id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.retailer_members (
  retailer_id uuid not null references public.retailers(id) on delete cascade,
  clerk_user_id text not null references public.profiles(clerk_user_id) on delete cascade,
  role text not null default 'viewer'
    check (role in ('owner', 'admin', 'editor', 'viewer')),
  status text not null default 'active'
    check (status in ('invited', 'active', 'suspended')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  primary key (retailer_id, clerk_user_id)
);

create table public.offers (
  id uuid primary key default extensions.gen_random_uuid(),
  retailer_id uuid not null references public.retailers(id) on delete restrict,
  category_id uuid not null references public.categories(id) on delete restrict,
  market_id uuid not null references public.markets(id) on delete restrict,
  title text not null check (char_length(title) between 2 and 160),
  description text,
  price numeric(12, 2) not null check (price >= 0),
  compare_at_price numeric(12, 2)
    check (compare_at_price is null or compare_at_price >= price),
  currency text not null check (currency ~ '^[A-Z]{3}$'),
  starts_at timestamptz not null,
  ends_at timestamptz not null,
  status text not null default 'draft'
    check (status in ('draft', 'review', 'scheduled', 'published', 'paused', 'expired', 'archived')),
  terms text,
  source_url text,
  published_at timestamptz,
  created_by text references public.profiles(clerk_user_id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (ends_at > starts_at)
);

create table public.offer_assets (
  id uuid primary key default extensions.gen_random_uuid(),
  offer_id uuid not null references public.offers(id) on delete cascade,
  storage_path text not null,
  kind text not null default 'image' check (kind in ('image', 'document')),
  alt_text text check (alt_text is null or char_length(alt_text) <= 240),
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  unique (offer_id, storage_path)
);

create table public.saved_offers (
  clerk_user_id text not null references public.profiles(clerk_user_id) on delete cascade,
  offer_id uuid not null references public.offers(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (clerk_user_id, offer_id)
);

create table public.notification_preferences (
  clerk_user_id text primary key references public.profiles(clerk_user_id) on delete cascade,
  email_enabled boolean not null default true,
  push_enabled boolean not null default false,
  deal_alerts boolean not null default true,
  expiry_reminders boolean not null default true,
  updated_at timestamptz not null default now()
);

create table private.audit_events (
  id bigint generated always as identity primary key,
  actor_clerk_user_id text,
  action text not null,
  entity_type text not null,
  entity_id text,
  metadata jsonb not null default '{}'::jsonb,
  occurred_at timestamptz not null default now()
);

create index profiles_default_market_idx on public.profiles(default_market_id);
create index retailers_market_status_idx on public.retailers(market_id, status);
create index retailer_members_user_status_idx
  on public.retailer_members(clerk_user_id, status);
create index offers_discovery_idx
  on public.offers(market_id, status, starts_at, ends_at);
create index offers_retailer_status_idx on public.offers(retailer_id, status);
create index offers_category_status_idx on public.offers(category_id, status);
create index saved_offers_offer_idx on public.saved_offers(offer_id);
create index audit_events_entity_idx
  on private.audit_events(entity_type, entity_id, occurred_at desc);

create trigger markets_set_updated_at
before update on public.markets
for each row execute function private.set_updated_at();

create trigger profiles_set_updated_at
before update on public.profiles
for each row execute function private.set_updated_at();

create trigger categories_set_updated_at
before update on public.categories
for each row execute function private.set_updated_at();

create trigger retailers_set_updated_at
before update on public.retailers
for each row execute function private.set_updated_at();

create trigger retailer_members_set_updated_at
before update on public.retailer_members
for each row execute function private.set_updated_at();

create trigger offers_set_updated_at
before update on public.offers
for each row execute function private.set_updated_at();

create trigger notification_preferences_set_updated_at
before update on public.notification_preferences
for each row execute function private.set_updated_at();

alter table public.markets enable row level security;
alter table public.profiles enable row level security;
alter table public.categories enable row level security;
alter table public.retailers enable row level security;
alter table public.retailer_members enable row level security;
alter table public.offers enable row level security;
alter table public.offer_assets enable row level security;
alter table public.saved_offers enable row level security;
alter table public.notification_preferences enable row level security;

revoke all on table
  public.markets,
  public.profiles,
  public.categories,
  public.retailers,
  public.retailer_members,
  public.offers,
  public.offer_assets,
  public.saved_offers,
  public.notification_preferences
from anon, authenticated;

grant select, insert, update, delete on table
  public.markets,
  public.profiles,
  public.categories,
  public.retailers,
  public.retailer_members,
  public.offers,
  public.offer_assets,
  public.saved_offers,
  public.notification_preferences
to service_role;

revoke all on private.audit_events from public, anon, authenticated;
grant select, insert on private.audit_events to service_role;
grant usage, select on sequence private.audit_events_id_seq to service_role;

insert into public.markets (code, name, locale, currency, timezone)
values ('ZA', 'South Africa', 'en-ZA', 'ZAR', 'Africa/Johannesburg')
on conflict (code) do update set
  name = excluded.name,
  locale = excluded.locale,
  currency = excluded.currency,
  timezone = excluded.timezone;

insert into public.categories (slug, name, description, sort_order)
values
  ('groceries-essentials', 'Groceries & essentials', 'Food, beverages and everyday household essentials.', 10),
  ('electronics-mobile', 'Electronics & mobile', 'Phones, audio, computers and everyday accessories.', 20),
  ('fashion-footwear', 'Fashion & footwear', 'Clothing, shoes and accessories.', 30),
  ('home-appliances', 'Home & appliances', 'Furniture, kitchenware and appliances.', 40),
  ('beauty-personal-care', 'Beauty & personal care', 'Skincare, cosmetics and everyday grooming.', 50),
  ('baby-kids', 'Baby & kids', 'Baby essentials, toys and clothing.', 60),
  ('sports-outdoors', 'Sports & outdoors', 'Fitness gear and outdoor equipment.', 70),
  ('automotive-essentials', 'Automotive essentials', 'Car care, maintenance and accessories.', 80)
on conflict (slug) do update set
  name = excluded.name,
  description = excluded.description,
  sort_order = excluded.sort_order;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values
  (
    'offer-images',
    'offer-images',
    false,
    10485760,
    array['image/jpeg', 'image/png', 'image/webp', 'image/avif']
  ),
  (
    'retailer-logos',
    'retailer-logos',
    false,
    5242880,
    array['image/jpeg', 'image/png', 'image/webp', 'image/svg+xml']
  )
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;
