# 🎂 The Cake Corner by Himaya

A full-stack cake shop website built with **Next.js 14 + Supabase + Tailwind CSS**.

## Features

- **Customer site** — Home, Menu, About, Gallery, Contact/Order form
- **Order form** — Saves orders directly to Supabase
- **Admin dashboard** — View all orders, update status, filter by stage
- **Auth** — Supabase email/password login for admin
- **Responsive** — Mobile-first design

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Create a Supabase project

Go to [supabase.com](https://supabase.com) → New Project.

### 3. Run the database schema

In your Supabase project → **SQL Editor**, paste and run the contents of `lib/schema.sql`.  
This creates the `orders`, `menu_items`, and `gallery_images` tables with RLS policies and seeds the menu.

### 4. Set environment variables

Copy `.env.local.example` to `.env.local` and fill in your values:

```
NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

Find these in Supabase → **Project Settings → API**.

### 5. Create an admin user

In Supabase → **Authentication → Users → Add User**  
Add your email + password. This will be Himaya's login.

### 6. Run the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## Pages

| Route           | Description        |
| --------------- | ------------------ |
| `/`             | Redirects to home  |
| `/site`         | Home page          |
| `/site/menu`    | Cake menu grid     |
| `/site/about`   | About Himaya       |
| `/site/gallery` | Photo gallery      |
| `/site/contact` | Order form         |
| `/admin/login`  | Admin login        |
| `/admin`        | Dashboard overview |
| `/admin/orders` | Manage all orders  |

## Design

| Token                | Value            |
| -------------------- | ---------------- |
| Primary (blush pink) | `#F4A7B9`        |
| Accent (gold)        | `#C9A84C`        |
| Background (cream)   | `#FFF8F5`        |
| Text                 | `#2C1A1A`        |
| Display font         | Playfair Display |
| Body font            | Inter            |
