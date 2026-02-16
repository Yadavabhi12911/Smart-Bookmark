import { redirect } from "next/navigation";
import { createClient } from "../../lib/supabase/server";
import { getCurrentUser } from "../../features/auth/getCurrentUser";
import type { Bookmark } from "../../features/bookmarks/types";
import { BookmarkForm } from "../../features/bookmarks/BookmarkForm";
import { BookmarkListClient } from "../../features/bookmarks/BookmarkListClient";
import { SignOutButton } from "../../features/auth/SignOutButton";

async function getBookmarksForUser(userId: string): Promise<Bookmark[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("bookmarks")
    .select("id, user_id, url, title, created_at")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(error.message);
  }

  return data as Bookmark[];
}

export default async function BookmarksPage() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/");
  }

  const bookmarks = await getBookmarksForUser(user.id);

  return (
    <main className="min-h-screen bg-slate-950">
      <div className="mx-auto flex max-w-3xl flex-col gap-6 px-4 py-6">
        <header className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-semibold tracking-tight text-slate-50">Smart Bookmark</h1>
            <p className="text-xs text-slate-400">Fast, realtime bookmarks for {user.email ?? "you"}.</p>
          </div>
          <SignOutButton />
        </header>
        <BookmarkForm />
        <section>
          <h2 className="text-sm font-medium text-slate-200">Your bookmarks</h2>
          <BookmarkListClient initialBookmarks={bookmarks} />
        </section>
      </div>
    </main>
  );
}

