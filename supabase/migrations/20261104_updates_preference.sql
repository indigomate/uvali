create table if not exists public.early_access (
  email text not null,
  role text not null check (role in ('consumer', 'merchant')),
  store text,
  created_at timestamptz not null default now(),
  primary key (email, role)
);

alter table public.early_access
  add column if not exists updates boolean not null default false;

alter table public.early_access enable row level security;
revoke all on public.early_access from anon, authenticated;
grant insert, select on public.early_access to service_role;
