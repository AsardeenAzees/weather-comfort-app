import { CloudSun, LogOut, RefreshCw } from "lucide-react";
import { useAuth0 } from "@auth0/auth0-react";

import { ThemeToggle } from "./ThemeToggle";

interface HeaderProps {
  cityCount: number;
  onRefresh: () => void;
  loading: boolean;
}

export function Header({
  cityCount,
  onRefresh,
  loading,
}: HeaderProps) {
  const { user, logout } = useAuth0();

  const handleLogout = () => {
    logout({
      logoutParams: {
        returnTo: window.location.origin,
      },
    });
  };

  return (
    <header className="relative overflow-hidden bg-slate-950 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(59,130,246,0.14),transparent_35%)]" />

      <div className="relative mx-auto max-w-7xl px-5 py-7 sm:px-8 sm:py-10 lg:px-10">
        <div className="flex items-start justify-between gap-6">
          {/* Brand */}
          <div className="flex min-w-0 gap-4">
            <div className="mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5">
              <CloudSun className="h-6 w-6 text-sky-300" />
            </div>

            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-400">
                Weather Comfort
              </p>

              <h1 className="mt-1 text-2xl font-bold tracking-tight sm:text-4xl">
                Find your ideal city
              </h1>

              <p className="mt-2 max-w-xl text-sm leading-6 text-slate-400 sm:text-base">
                Real-time weather conditions ranked by overall comfort.
              </p>
            </div>
          </div>

          {/* Right side controls */}
          <div className="flex shrink-0 items-center gap-2">
            {/* City count */}
            <div className="hidden rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-center sm:block">
              <p className="text-lg font-bold">{cityCount}</p>

              <p className="text-[10px] uppercase tracking-wider text-slate-400">
                Cities
              </p>
            </div>

            <ThemeToggle />

            {/* Refresh */}
            <button
              type="button"
              onClick={onRefresh}
              disabled={loading}
              aria-label="Refresh weather data"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition hover:bg-white/10 hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
            >
              <RefreshCw
                className={`h-4 w-4 ${
                  loading ? "animate-spin" : ""
                }`}
              />
            </button>

            {/* User */}
            <div className="hidden items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2 sm:flex">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-sky-500/20 text-xs font-bold text-sky-300">
                {(
                  user?.name ||
                  user?.email ||
                  "U"
                )
                  .charAt(0)
                  .toUpperCase()}
              </div>

              <div className="max-w-[130px]">
                <p className="truncate text-xs font-semibold text-white">
                  {user?.name || user?.email}
                </p>

                <p className="text-[10px] text-slate-500">
                  Authorized user
                </p>
              </div>
            </div>

            {/* Logout */}
            <button
              type="button"
              onClick={handleLogout}
              aria-label="Sign out"
              className="flex h-10 items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 text-xs font-semibold text-slate-300 transition hover:bg-white/10 hover:text-white"
            >
              <LogOut className="h-4 w-4" />

              <span className="hidden sm:inline">
                Sign out
              </span>
            </button>
          </div>
        </div>

        {/* Live status */}
        <div className="mt-5 flex items-center gap-2 text-xs text-slate-500">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          Live weather data
        </div>
      </div>
    </header>
  );
}