"use client";

import { useOptimistic, useEffect, useState, startTransition } from "react";
import { createClient } from "../../lib/supabase/client";
import type { Bookmark } from "./types";
import { deleteBookmark } from "./actions";

type Props = {
  initialBookmarks: Bookmark[];
};

type OptimisticAction =
  | { type: "delete"; id: string };

export function BookmarkListClient({ initialBookmarks }: Props) {
  const [bookmarks, applyOptimistic] = useOptimistic(
    initialBookmarks,
    (state: Bookmark[], action: OptimisticAction) => {
      switch (action.type) {
        case "delete":
          return state.filter((b) => b.id !== action.id);
        default:
          return state;
      }
    }
  );

  const [liveBookmarks, setLiveBookmarks] = useState<Bookmark[]>(initialBookmarks);

  useEffect(() => {
    const supabase = createClient();

    const channel = supabase
      .channel("bookmarks-realtime")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "bookmarks" },
        (payload) => {
          setLiveBookmarks((prev) => {
            if (payload.eventType === "INSERT" || payload.eventType === "UPDATE") {
              const next = prev.filter((b) => b.id !== payload.new.id);
              return [...next, payload.new as Bookmark];
            }

            if (payload.eventType === "DELETE") {
              return prev.filter((b) => b.id !== payload.old.id);
            }

            return prev;
          });
        }
      )
      .subscribe();

    return () => {
      void supabase.removeChannel(channel);
    };
  }, []);

  const handleDelete = async (id: string) => {
    startTransition(() => {
      applyOptimistic({ type: "delete", id });
    });
    try {
      await deleteBookmark(id);
    } catch {
    }
  };


  const merged = liveBookmarks.length ? liveBookmarks : bookmarks;

  if (!merged.length) {
    return <p className="text-sm text-slate-400">No bookmarks yet. Add your first one above.</p>;
  }

  const sorted = [...merged].sort((a, b) => a.created_at.localeCompare(b.created_at)).reverse();

  return (
    <ul className="mt-4 space-y-2">
      {sorted.map((bookmark) => (
        <li
          key={bookmark.id}
          className="flex items-start justify-between rounded-md border border-slate-800 bg-slate-900/60 px-3 py-2"
        >
          <div className="space-y-1">
            <a
              href={bookmark.url}
              target="_blank"
              rel="noreferrer"
              className="text-sm font-medium text-sky-300 hover:text-sky-200"
            >
              {bookmark.title}
            </a>
            <p className="text-xs text-slate-400 break-all">{bookmark.url}</p>
          </div>
          <div className="ml-3 flex flex-col items-end gap-1">
            <button
              type="button"
              onClick={() => void handleDelete(bookmark.id)}
              className="rounded-md border border-red-600/60 px-2 py-0.5 text-[11px] text-red-300 hover:bg-red-600/10"
            >
              Delete
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}

