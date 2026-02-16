import { NextRequest, NextResponse } from "next/server";
import { createServerClient } from "@supabase/ssr";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export async function middleware(req: NextRequest) {
  const url = req.nextUrl.clone();

  // Collect cookies the Supabase client wants to set so we can apply
  // them to whichever response we return (next or redirect).
  const cookiesToApply: Array<{ name: string; value: string; options?: any }> = [];

  const supabase = createServerClient(supabaseUrl, supabaseAnonKey, {
    cookies: {
      getAll() {
        return req.cookies.getAll();
      },
      setAll(cookies) {
        cookies.forEach(({ name, value, options }) => {
          cookiesToApply.push({ name, value, options });
        });
      }
    }
  });

  // This will exchange `code` in the URL for a session and
  // collect any cookies that need to be set.
  await supabase.auth.getUser();

  // If the URL contains an OAuth `code` (or `access_token`), redirect
  // to the same pathname without the query string so the browser will
  // send the newly-set cookies on the next request.
  if (url.searchParams.has("code") || url.searchParams.has("access_token")) {
    const redirectUrl = new URL(req.nextUrl.origin + req.nextUrl.pathname);
    const redirectRes = NextResponse.redirect(redirectUrl);

    cookiesToApply.forEach(({ name, value, options }) => {
      redirectRes.cookies.set(name, value, options);
    });

    return redirectRes;
  }

  const res = NextResponse.next({
    request: {
      headers: req.headers
    }
  });

  cookiesToApply.forEach(({ name, value, options }) => {
    res.cookies.set(name, value, options);
  });

  return res;
}

export const config = {
  matcher: [
    "/((?!_next|favicon.ico|auth|api/auth|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};


