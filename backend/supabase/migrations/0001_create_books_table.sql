-- =========================================================
-- Library Management System — Supabase schema (Step 2)
-- Run this in the Supabase SQL editor (or via CLI migration)
-- =========================================================

-- Extension needed for gen_random_uuid()
create extension if not exists "pgcrypto";

-- ---------------------------------------------------------
-- Table: books
-- ---------------------------------------------------------
create table if not exists public.books (
    id              uuid primary key default gen_random_uuid(),
    title           text not null,
    author          text not null,
    genre           text not null,
    published_year  integer not null check (published_year >= 0 and published_year <= extract(year from now())::int + 1),
    available       boolean not null default true,
    created_at      timestamptz not null default now(),
    updated_at      timestamptz not null default now()
);

-- Helpful indexes for search / filter / sort (Step 5 endpoints)
create index if not exists idx_books_title   on public.books using gin (to_tsvector('english', title));
create index if not exists idx_books_author  on public.books (author);
create index if not exists idx_books_genre   on public.books (genre);
create index if not exists idx_books_available on public.books (available);
create index if not exists idx_books_created_at on public.books (created_at desc);

-- ---------------------------------------------------------
-- Trigger: keep updated_at current on every UPDATE
-- ---------------------------------------------------------
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
    new.updated_at = now();
    return new;
end;
$$;

drop trigger if exists trg_books_updated_at on public.books;

create trigger trg_books_updated_at
before update on public.books
for each row
execute function public.set_updated_at();

-- ---------------------------------------------------------
-- Row Level Security
-- ---------------------------------------------------------
-- The FastAPI backend will talk to Supabase using the
-- service_role key (server-side only, never exposed to the
-- browser), so it bypasses RLS entirely. These policies exist
-- as a safety net in case the anon/public key is ever used
-- directly (e.g. future client-side Supabase calls) and to
-- follow production best practice of never leaving a table
-- fully open.

alter table public.books enable row level security;

-- Public read access (adjust/remove if the catalog shouldn't be public)
create policy "Public can read books"
    on public.books
    for select
    using (true);

-- No public write access by default — writes only via backend (service_role key)
-- Uncomment below only if you intend to allow authenticated users to write directly:
--
-- create policy "Authenticated users can insert books"
--     on public.books
--     for insert
--     to authenticated
--     with check (true);
--
-- create policy "Authenticated users can update books"
--     on public.books
--     for update
--     to authenticated
--     using (true);
--
-- create policy "Authenticated users can delete books"
--     on public.books
--     for delete
--     to authenticated
--     using (true);

-- ---------------------------------------------------------
-- Seed data (optional — comment out if you don't want sample rows)
-- ---------------------------------------------------------
insert into public.books (title, author, genre, published_year, available) values
    ('The Pragmatic Programmer', 'Andrew Hunt & David Thomas', 'Technology', 1999, true),
    ('Clean Code', 'Robert C. Martin', 'Technology', 2008, true),
    ('Dune', 'Frank Herbert', 'Science Fiction', 1965, false),
    ('The Hobbit', 'J.R.R. Tolkien', 'Fantasy', 1937, true),
    ('Sapiens', 'Yuval Noah Harari', 'Non-Fiction', 2011, true)
on conflict do nothing;
