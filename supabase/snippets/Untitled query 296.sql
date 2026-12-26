create table orders (
  id uuid default gen_random_uuid() primary key,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  customer_name text not null,
  phone text not null,
  email text,
  pickup_date text not null,
  pickup_time text not null,
  menu_name text not null,
  quantity integer not null,
  total_price integer not null,
  note text,
  status text default '受付中' not null
);

alter table orders enable row level security;
create policy "Allow public insert" on orders for insert with check (true);
create policy "Allow public select" on orders for select using (true);
