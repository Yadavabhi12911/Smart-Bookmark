import type { Metadata } from "next";
import "./globals.css";
import SupabaseAuthListener from "../components/SupabaseAuthListener";

export const metadata: Metadata = {
  title: "Smart Bookmark",
  description: "Server-first, realtime bookmark manager built with Next.js and Supabase"
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <SupabaseAuthListener />
        {children}
      </body>
    </html>
  );
}

