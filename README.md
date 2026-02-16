# 🔖 Smart Bookmark

A high-performance, server-first bookmark manager built with **Next.js 15**, **Supabase SSR**, and **Tailwind CSS**. Designed for speed, security, and a seamless realtime experience.

[![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=next.js)](https://nextjs.org/)
[![Supabase](https://img.shields.io/badge/Supabase-SSR-green?logo=supabase)](https://supabase.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)

---

## ✨ Key Features

- **🚀 Server-First Architecture**: Leveraging React Server Components (RSC) and Server Actions for minimal client-side JavaScript and maximum performance.
- **🔐 Secure Authentication**: Integrated with Supabase Auth (Google OAuth) using the latest SSR/Cookie-based session management.
- **⚡ Realtime Synchronization**: Multi-device and multi-tab sync powered by Supabase Realtime (WebSockets).
- **🎨 Premium UX**: Optimized for the App Router with optimistic updates using `useOptimistic` for instant feedback on deletions.
- **🛡️ Data Privacy**: Protected by strict Postgres Row Level Security (RLS) policies—users can only access their own data.

---

## 🛠️ Tech Stack

- **Framework**: [Next.js 15 (App Router)](https://nextjs.org/)
- **Backend**: [Supabase](https://supabase.com/) (Postgres, Auth, Realtime)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Validation**: [Zod](https://zod.dev/)
- **State Management**: React Server Actions & `useOptimistic`

---

## 🚀 Getting Started

### 1. Prerequisites

- Node.js 18+ and npm/pnpm/yarn.
- A Supabase project (free tier is perfect).

### 2. Configure Environment

Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

### 3. Database Setup

Execute the following SQL in your Supabase SQL Editor to create the bookmarks table and enable RLS:

```sql
create table public.bookmarks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  url text not null,
  title text not null,
  created_at timestamptz not null default now()
);

-- Enable RLS
alter table public.bookmarks enable row level security;

-- Policies
create policy "Users can manage their own bookmarks" 
  on public.bookmarks for all 
  using (auth.uid() = user_id);

-- Enable Realtime
alter publication supabase_realtime add table bookmarks;
```

### 4. Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the app.

---

---

## 📝 Lessons Learned & Troubleshooting

### 1. Supabase OAuth failing on Vercel
**Problem**: OAuth worked locally but failed in production with: "We couldn't verify your login".
**Root Cause**: Next.js middleware was intercepting `/auth/callback`, preventing Supabase from setting cookies.
**Solution**: Excluded auth routes from middleware matcher:
```typescript
matcher: ["/((?!_next|favicon.ico|auth).*)"]
```
**Lesson**: Auth callbacks must bypass middleware in edge environments to allow cookie headers to pass through correctly.

### 2. OAuth redirect loops in App Router
**Problem**: Users logged in but were redirected back to `/`.
**Root Cause**: Missing SSR-safe session exchange using `exchangeCodeForSession`.
**Solution**: Implemented a proper App Router callback route using `@supabase/ssr`.
**Lesson**: Client-only Supabase auth is not sufficient in App Router apps; server-side code exchange is required to sync sessions between client and server.

---

## 🏗️ Architecture

This project follows a feature-based structure for better maintainability:

- `src/app`: Routes, layouts, and API endpoints.
- `src/features/auth`: OAuth buttons, callback handlers, and session utilities.
- `src/features/bookmarks`: Bookmark UI, server actions, and domain types.
- `src/lib/supabase`: SSR-safe client factories for both server and browser environments.

---

## 📄 License

This project is licensed under the MIT License.
