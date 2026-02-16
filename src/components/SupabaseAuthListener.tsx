"use client";

import { useEffect } from "react";
import { createClient } from "../lib/supabase/client";
import { useRouter } from "next/navigation";

export default function SupabaseAuthListener() {
  const router = useRouter();

  useEffect(() => {
    const supabase = createClient();

    const {
      data: { subscription }
    } = supabase.auth.onAuthStateChange((event) => {
      if (event === "SIGNED_IN") {
        // Trigger a server-side revalidation so Server Components pick up the new session
        router.refresh();
      }

      if (event === "SIGNED_OUT") {
        router.push("/");
      }
    });

    return () => subscription?.unsubscribe();
  }, [router]);

  return null;
}
