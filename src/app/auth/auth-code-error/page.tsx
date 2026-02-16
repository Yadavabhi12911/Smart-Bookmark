import Link from "next/link";

export default function AuthCodeError() {
    return (
        <main className="min-h-screen flex flex-col items-center justify-center px-4 text-center">
            <div className="max-w-md w-full space-y-4">
                <h1 className="text-2xl font-bold text-red-500">Authentication Error</h1>
                <p className="text-slate-300">
                    We couldn't verify your login. This can happen if the link has expired or was already used.
                </p>
                <div className="pt-4">
                    <Link
                        href="/"
                        className="inline-flex items-center justify-center rounded-md bg-sky-500 px-4 py-2 text-sm font-medium text-white hover:bg-sky-400"
                    >
                        Try again
                    </Link>
                </div>
            </div>
        </main>
    );
}
