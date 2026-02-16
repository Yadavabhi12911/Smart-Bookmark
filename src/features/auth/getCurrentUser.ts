import { createClient } from "../../lib/supabase/server";

export type AppUser = {
  id: string;
  email: string | null;
};

export async function getCurrentUser(): Promise<AppUser | null> {
  const supabase = await createClient();
  const {
    data: { user },
    error
  } = await supabase.auth.getUser();

  if (error) {
    return null;
  }

  if (!user) {
    return null;
  }

  return {
    id: user.id,
    email: user.email ?? null
  };
}

