create table if not exists businesses (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  whatsapp_phone text,
  business_context text,
  created_at timestamptz not null default now()
);

create table if not exists leads (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references businesses(id) on delete cascade,
  name text,
  phone text not null,
  status text not null default 'new',
  last_message text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists messages (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references businesses(id) on delete cascade,
  lead_id uuid not null references leads(id) on delete cascade,
  direction text not null check (direction in ('inbound', 'outbound')),
  body text not null,
  created_at timestamptz not null default now()
);

create table if not exists follow_ups (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references businesses(id) on delete cascade,
  lead_id uuid not null references leads(id) on delete cascade,
  status text not null default 'pending',
  scheduled_at timestamptz,
  triggered_at timestamptz,
  created_at timestamptz not null default now()
);

create index if not exists leads_business_id_idx on leads(business_id);
create index if not exists leads_phone_idx on leads(phone);
create index if not exists messages_lead_id_idx on messages(lead_id);
create index if not exists follow_ups_lead_id_idx on follow_ups(lead_id);
