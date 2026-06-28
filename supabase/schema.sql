create extension if not exists pgcrypto;

create table public.users (
  id uuid references auth.users not null primary key,
  email text not null unique,
  username text not null unique,
  display_name text,
  avatar_url text,
  created_at timestamptz not null default timezone('utc', now())
);

create table public.projects (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  title text not null,
  summary text,
  status text not null default 'todo' check (status in ('todo', 'in_progress', 'done')),
  is_public boolean not null default false,
  start_date date,
  end_date date,
  tech_stack text[] not null default '{}',
  kpi_target text,
  kpi_result text,
  created_at timestamptz not null default timezone('utc', now())
);

create table public.goals (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  title text not null,
  target_value numeric,
  current_value numeric not null default 0,
  period text,
  created_at timestamptz not null default timezone('utc', now())
);

create table public.time_entries (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  user_id uuid not null references public.users(id) on delete cascade,
  started_at timestamptz not null,
  ended_at timestamptz,
  duration_minutes integer,
  note text,
  created_at timestamptz not null default timezone('utc', now())
);

create table public.portfolio_profiles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references public.users(id) on delete cascade,
  slug text not null unique,
  theme text not null default 'default',
  headline text,
  bio text,
  published_at timestamptz,
  updated_at timestamptz not null default timezone('utc', now())
);

create index projects_user_id_idx on public.projects(user_id);
create index projects_public_idx on public.projects(user_id, is_public, status);
create index time_entries_project_id_idx on public.time_entries(project_id);
create index goals_user_id_idx on public.goals(user_id);
