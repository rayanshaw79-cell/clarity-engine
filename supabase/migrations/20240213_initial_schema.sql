-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- Enum for Orchestration State
create type orchestration_status as enum (
  'IDLE',
  'ANALYZING_IDENTITY',
  'AWAITING_CONSTRAINT_INPUT',
  'DECISION_GENERATION',
  'AWAITING_SELECTION',
  'WORKFLOW_GENERATION',
  'COMPLETE'
);

-- Profiles Table (Users)
create table profiles (
  id uuid references auth.users on delete cascade not null primary key,
  email text,
  full_name text,
  current_status orchestration_status default 'IDLE',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Identity Analysis
create table identities (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references profiles(id) on delete cascade not null,
  raw_input text, -- Resume/Reflection input
  analysis jsonb not null, -- The structured Identity object
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Decision Engine Output
create table decisions (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references profiles(id) on delete cascade not null,
  identity_id uuid references identities(id) on delete cascade not null,
  constraints text, -- User input constraints
  options jsonb not null, -- The 3 generated options
  recommendation_id text, -- ID of the recommended option
  selected_option_id text, -- User's final choice
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Workflow Execution Plan
create table workflows (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references profiles(id) on delete cascade not null,
  decision_id uuid references decisions(id) on delete cascade not null,
  plan_90_days jsonb not null,
  weekly_routine jsonb not null,
  daily_constraints jsonb not null,
  tool_stack jsonb not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- RLS Policies (Security)
alter table profiles enable row level security;
alter table identities enable row level security;
alter table decisions enable row level security;
alter table workflows enable row level security;

create policy "Users can view own profile" on profiles for select using (auth.uid() = id);
create policy "Users can update own profile" on profiles for update using (auth.uid() = id);

create policy "Users can view own identity" on identities for select using (auth.uid() = user_id);
create policy "Users can insert own identity" on identities for insert with check (auth.uid() = user_id);

create policy "Users can view own decisions" on decisions for select using (auth.uid() = user_id);
create policy "Users can insert own decisions" on decisions for insert with check (auth.uid() = user_id);
create policy "Users can update own decisions" on decisions for update using (auth.uid() = user_id);

create policy "Users can view own workflows" on workflows for select using (auth.uid() = user_id);
create policy "Users can insert own workflows" on workflows for insert with check (auth.uid() = user_id);
