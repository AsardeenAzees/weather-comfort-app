import { LogIn, ShieldCheck } from "lucide-react";
import { useAuth0 } from "@auth0/auth0-react";

import { ThemeToggle } from "../ThemeToggle";

export function LoginScreen() {
  const { loginWithRedirect } = useAuth0();

  return (
    <main className="relative flex min-h-screen items-center justify-center bg-slate-50 px-5 dark:bg-slate-950">
      <div className="absolute right-5 top-5">
        <ThemeToggle variant="light" />
      </div>

      <div className="w-full max-w-md">
        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-2xl dark:border-white/10 sm:p-10">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-950">
            <ShieldCheck className="h-6 w-6 text-white" />
          </div>

          <p className="mt-7 text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
            Weather Comfort
          </p>

          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-950">
            Welcome back
          </h1>

          <p className="mt-3 text-sm leading-6 text-slate-500">
            Sign in to access real-time weather comfort rankings.
          </p>

          <button
            type="button"
            onClick={() => loginWithRedirect()}
            className="mt-8 flex w-full items-center justify-center gap-2 rounded-xl bg-slate-950 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2"
          >
            <LogIn className="h-4 w-4" />
            Sign in
          </button>

          <p className="mt-5 text-center text-xs text-slate-400">
            Access is restricted to authorized users.
          </p>
        </div>
      </div>
    </main>
  );
}
