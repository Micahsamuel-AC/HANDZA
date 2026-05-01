-- ============================================================
-- HANDZA DATABASE SCHEMA
-- Run this in your Supabase SQL Editor
-- ============================================================

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- ── PROFILES TABLE ────────────────────────────────────────────
create table public.profiles (
  id uuid references auth.users on delete cascade primary key,
  email text not null,
  full_name text not null,
  role text not null check (role in ('worker', 'employer')),
  phone text,
  location text,
  bio text,
  avatar_url text,
  created_at timestamp with time zone default now()
);

alter table public.profiles enable row level security;

create policy "Public profiles are viewable by everyone"
  on profiles for select using (true);

create policy "Users can insert own profile"
  on profiles for insert with check (auth.uid() = id);

create policy "Users can update own profile"
  on profiles for update using (auth.uid() = id);

-- ── WORKER PROFILES TABLE ─────────────────────────────────────
create table public.worker_profiles (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.profiles on delete cascade unique,
  skills text[] default '{}',
  hourly_rate numeric(10,2),
  is_available boolean default true,
  id_verified boolean default false,
  rating numeric(3,2) default 0,
  total_reviews integer default 0,
  updated_at timestamp with time zone default now()
);

alter table public.worker_profiles enable row level security;

create policy "Worker profiles viewable by everyone"
  on worker_profiles for select using (true);

create policy "Workers can insert own worker profile"
  on worker_profiles for insert with check (auth.uid() = user_id);

create policy "Workers can update own worker profile"
  on worker_profiles for update using (auth.uid() = user_id);

-- ── JOBS TABLE ────────────────────────────────────────────────
create table public.jobs (
  id uuid default uuid_generate_v4() primary key,
  employer_id uuid references public.profiles on delete cascade,
  title text not null,
  description text not null,
  category text not null,
  location text not null,
  pay_rate numeric(10,2) not null,
  pay_type text not null check (pay_type in ('hourly', 'fixed')),
  status text not null default 'open' check (status in ('open', 'in_progress', 'completed', 'cancelled')),
  is_urgent boolean default false,
  created_at timestamp with time zone default now()
);

alter table public.jobs enable row level security;

create policy "Jobs viewable by everyone"
  on jobs for select using (true);

create policy "Employers can insert jobs"
  on jobs for insert with check (auth.uid() = employer_id);

create policy "Employers can update own jobs"
  on jobs for update using (auth.uid() = employer_id);

create policy "Employers can delete own jobs"
  on jobs for delete using (auth.uid() = employer_id);

-- ── JOB APPLICATIONS TABLE ────────────────────────────────────
create table public.job_applications (
  id uuid default uuid_generate_v4() primary key,
  job_id uuid references public.jobs on delete cascade,
  worker_id uuid references public.profiles on delete cascade,
  message text,
  status text not null default 'pending' check (status in ('pending', 'accepted', 'rejected')),
  created_at timestamp with time zone default now(),
  unique(job_id, worker_id)
);

alter table public.job_applications enable row level security;

create policy "Workers can view own applications"
  on job_applications for select using (auth.uid() = worker_id);

create policy "Employers can view applications for their jobs"
  on job_applications for select using (
    auth.uid() = (select employer_id from jobs where id = job_id)
  );

create policy "Workers can apply to jobs"
  on job_applications for insert with check (auth.uid() = worker_id);

create policy "Employers can update application status"
  on job_applications for update using (
    auth.uid() = (select employer_id from jobs where id = job_id)
  );

-- ── REVIEWS TABLE ─────────────────────────────────────────────
create table public.reviews (
  id uuid default uuid_generate_v4() primary key,
  job_id uuid references public.jobs on delete cascade,
  reviewer_id uuid references public.profiles on delete cascade,
  reviewee_id uuid references public.profiles on delete cascade,
  rating integer not null check (rating >= 1 and rating <= 5),
  comment text,
  created_at timestamp with time zone default now(),
  unique(job_id, reviewer_id)
);

alter table public.reviews enable row level security;

create policy "Reviews viewable by everyone"
  on reviews for select using (true);

create policy "Users can create reviews"
  on reviews for insert with check (auth.uid() = reviewer_id);

-- ── AUTO-CREATE PROFILE ON SIGNUP ─────────────────────────────
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, email, full_name, role)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data->>'full_name', 'New User'),
    coalesce(new.raw_user_meta_data->>'role', 'worker')
  );

  -- If worker, also create worker_profile
  if coalesce(new.raw_user_meta_data->>'role', 'worker') = 'worker' then
    insert into public.worker_profiles (user_id)
    values (new.id);
  end if;

  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- ── UPDATE WORKER RATING ON NEW REVIEW ───────────────────────
create or replace function public.update_worker_rating()
returns trigger as $$
begin
  update public.worker_profiles
  set 
    rating = (select avg(rating) from reviews where reviewee_id = new.reviewee_id),
    total_reviews = (select count(*) from reviews where reviewee_id = new.reviewee_id)
  where user_id = new.reviewee_id;
  return new;
end;
$$ language plpgsql security definer;

create trigger on_review_created
  after insert on public.reviews
  for each row execute procedure public.update_worker_rating();
