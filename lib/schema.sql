-- ============================================================
-- The Cake Corner by Himaya — Supabase Schema
-- Run this in your Supabase project > SQL Editor
-- ============================================================

-- Orders table
create table if not exists orders (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz default now(),
  customer_name text not null,
  phone text not null,
  email text not null,
  cake_type text not null,
  occasion text not null,
  delivery_date date not null,
  message text,
  status text not null default 'pending'
    check (status in ('pending','confirmed','in_progress','ready','delivered','cancelled'))
);

-- Menu items table
create table if not exists menu_items (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text,
  price numeric(10,2) not null,
  category text not null default 'cake',
  image_url text,
  available boolean not null default true
);

-- Gallery images table
create table if not exists gallery_images (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz default now(),
  image_url text not null,
  caption text
);

-- ============================================================
-- Row Level Security
-- ============================================================

alter table orders enable row level security;
alter table menu_items enable row level security;
alter table gallery_images enable row level security;

-- Anyone can INSERT an order (place an order)
create policy "Anyone can place an order"
  on orders for insert
  with check (true);

-- Only authenticated admins can read/update orders
create policy "Admins can view orders"
  on orders for select
  using (auth.role() = 'authenticated');

create policy "Admins can update orders"
  on orders for update
  using (auth.role() = 'authenticated');

-- Menu items and gallery are public read
create policy "Public can view menu"
  on menu_items for select
  using (true);

create policy "Public can view gallery"
  on gallery_images for select
  using (true);

-- Only admins can manage menu and gallery
create policy "Admins can manage menu"
  on menu_items for all
  using (auth.role() = 'authenticated');

create policy "Admins can manage gallery"
  on gallery_images for all
  using (auth.role() = 'authenticated');

-- ============================================================
-- Seed: sample menu items
-- ============================================================

insert into menu_items (name, description, price, category) values
  ('Classic Vanilla Dream', 'Light vanilla sponge with silky Swiss meringue buttercream and fresh berries.', 3500, 'cake'),
  ('Rich Chocolate Fudge', 'Three layers of dark chocolate cake with ganache and salted caramel drizzle.', 3800, 'cake'),
  ('Red Velvet Romance', 'Velvety red layers with cream cheese frosting and gold leaf accents.', 4200, 'cake'),
  ('Lemon Blueberry Bliss', 'Zesty lemon curd cake with blueberry compote and lemon buttercream.', 3900, 'cake'),
  ('Salted Caramel Delight', 'Caramel chiffon with salted caramel filling and crunchy praline topping.', 4500, 'cake'),
  ('Rose Pistachio Elegance', 'Delicate rose-infused layers with pistachio cream and edible rose petals.', 4800, 'cake');
