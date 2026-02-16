import { SignInButton } from "../features/auth/SignInButton";

export default function LandingPage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4">
      <div className="max-w-md w-full space-y-6 text-center">
        <h1 className="text-3xl font-semibold tracking-tight">Smart Bookmark</h1>
        <p className="text-sm text-slate-300">A fast, secure bookmark manager with realtime sync.</p>
        <div className="pt-4">
          <SignInButton />
        </div>
      </div>
    </main>
  );
}

