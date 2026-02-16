"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "../../lib/supabase/server";
import type { NewBookmarkInput } from "./types";

export async function createBookmark(input: NewBookmarkInput) {
  const supabase = await createClient();

  const {
    data: { user }
  } = await supabase.auth.getUser();

  if (!user) {
    throw new Error("Unauthorized");
  }

  const { error } = await supabase.from("bookmarks").insert({
    user_id: user.id,
    url: input.url,
    title: input.title
  });

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath("/bookmarks");
}

export async function deleteBookmark(id: string) {
  const supabase = await createClient();

  const {
    data: { user }
  } = await supabase.auth.getUser();

  if (!user) {
    throw new Error("Unauthorized");
  }

  const { error } = await supabase.from("bookmarks").delete().eq("id", id).eq("user_id", user.id);

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath("/bookmarks");
}

