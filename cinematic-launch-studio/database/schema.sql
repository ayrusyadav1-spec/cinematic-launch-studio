-- PostgreSQL schema for cinematic-launch-studio

create table if not exists products (
  id text primary key,
  product_name text not null,
  description text not null,
  price numeric(10, 2) not null,
  stock integer not null default 0,
  images jsonb not null default '[]'::jsonb,
  "3d_model_url" text,
  category text not null,
  featured boolean not null default false,
  visible boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists products_featured_visible_idx on products (featured, visible);

create table if not exists admin_users (
  id text primary key,
  email text unique not null,
  password_hash text not null,
  created_at timestamptz not null default now()
);

create table if not exists homepage_content (
  id integer primary key default 1,
  hero_title text not null default 'Introducing Orbit X1',
  hero_subtitle text not null default 'A monolithic edge-computing device designed to sit at the center of your digital ecosystem.',
  hero_cta_label text not null default 'Watch Product Film',
  hero_cta_link text not null default '#pricing',
  pricing_headline text not null default 'Built for teams that ship at speed',
  updated_at timestamptz not null default now()
);
