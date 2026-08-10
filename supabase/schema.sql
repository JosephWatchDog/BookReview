create table profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text unique not null,
  display_name text,
  avatar_url text,
  created_at timestamptz default now()
);

create table books (
  id uuid primary key default gen_random_uuid(),
  external_id text unique,
  title text not null,
  author text not null,
  cover_url text,
  description text,
  genres text[],
  created_at timestamptz default now()
);

create table reviews (
  id uuid primary key default gen_random_uuid(),
  book_id uuid references books(id) on delete cascade not null,
  user_id uuid references profiles(id) on delete cascade not null,
  rating integer not null check (rating between 1 and 5),
  body text not null,
  created_at timestamptz default now(),
  unique(book_id, user_id)
);

create table reading_list (
  user_id uuid references profiles(id) on delete cascade,
  book_id uuid references books(id) on delete cascade,
  status text not null check (status in ('want_to_read','reading','finished')),
  created_at timestamptz default now(),
  primary key(user_id, book_id)
);