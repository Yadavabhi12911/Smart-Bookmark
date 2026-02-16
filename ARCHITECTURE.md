# 🏗️ Architecture Overview

Smart Bookmark is built on the principle of **eventual consistency** and **server-side authority**. It utilizes Next.js App Router features combined with Supabase's realtime infrastructure.

## 🧱 Core Principles

### 1. Server-First Mutations
All data changes (create/delete) are performed through **React Server Actions**. This ensures that:
- Validation happens on the server.
- Auth checks are performed in a secure environment.
- Cache revalidation (`revalidatePath`) occurs immediately.

### 2. Client-Side Optimism
We use the `useOptimistic` hook to provide instant feedback to the user. When a bookmark is deleted, it disappears from the UI immediately, even before the server action completes.

### 3. Realtime Reconciliation
The `BookmarkListClient` subscribes to the `bookmarks` table via Supabase Realtime. This ensures that:
- Deletions or additions in other tabs are reflected instantly.
- The UI stays in sync without manual refreshes.

## 🔐 Security Context (RLS)

Security is enforced at the database layer using **Postgres Row Level Security (RLS)**.

```sql
create policy "Manage own bookmarks"
  on public.bookmarks
  for all
  using (auth.uid() = user_id);
```

This ensures that even if a client-side Supabase key is leaked, an attacker can only access data belonging to their own authenticated user ID.

## 📂 Project Structure

- `src/lib/supabase/server.ts`: Factory for server-side operations (Middleware, RSC, Actions).
- `src/lib/supabase/client.ts`: Factory for browser-side operations (Realtime).
- `src/app/auth/callback`: Handles OAuth PKCE code exchange and session cookie persistence.

## 💨 Performance

- **Zero-bundle-size fetching**: Initial data is fetched in Server Components and passed as props, meaning zero JS is required for the first render of your bookmarks.
- **Streaming**: React Suspense is used to keep the UI responsive during data fetches.
