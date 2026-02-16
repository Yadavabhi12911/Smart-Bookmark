"use client";

import { useState, FormEvent } from "react";
import { createBookmark } from "./actions";

export function BookmarkForm() {
  const [url, setUrl] = useState("");
  const [title, setTitle] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    if (!url || !title) {
      setError("URL and title are required.");
      return;
    }

    setSubmitting(true);
    try {
      await createBookmark({
        url,
        title
      });
      setUrl("");
      setTitle("");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to create bookmark.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3 rounded-md border border-slate-800 bg-slate-900/60 p-4">
      <div className="flex flex-col gap-1">
        <label htmlFor="url" className="text-xs font-medium text-slate-200">
          URL
        </label>
        <input
          id="url"
          type="url"
          required
          value={url}
          onChange={(event) => setUrl(event.target.value)}
          placeholder="https://example.com/article"
          className="rounded-md border border-slate-800 bg-slate-950 px-3 py-2 text-sm text-slate-50 placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
        />
      </div>
      <div className="flex flex-col gap-1">
        <label htmlFor="title" className="text-xs font-medium text-slate-200">
          Title
        </label>
        <input
          id="title"
          required
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="Short, memorable title"
          className="rounded-md border border-slate-800 bg-slate-950 px-3 py-2 text-sm text-slate-50 placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
        />
      </div>
      {error && <p className="text-xs text-red-400">{error}</p>}
      <div className="flex justify-end">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center rounded-md bg-sky-500 px-4 py-1.5 text-sm font-medium text-white hover:bg-sky-400 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting ? "Saving..." : "Save bookmark"}
        </button>
      </div>
    </form>
  );
}

