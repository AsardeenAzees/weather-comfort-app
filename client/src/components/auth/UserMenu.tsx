import { LogOut } from "lucide-react";
import { useAuth0 } from "@auth0/auth0-react";

export function UserMenu() {
  const { user, logout } = useAuth0();

  return (
    <div className="flex items-center gap-3">
      <div className="hidden text-right sm:block">
        <p className="text-sm font-semibold text-white">
          {user?.name || user?.email}
        </p>

        <p className="text-xs text-slate-400">
          Authorized user
        </p>
      </div>

      <button
        type="button"
        onClick={() =>
          logout({
            logoutParams: {
              returnTo: window.location.origin,
            },
          })
        }
        className="flex h-10 items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 text-xs font-semibold text-slate-300 transition hover:bg-white/10 hover:text-white"
      >
        <LogOut className="h-4 w-4" />

        <span className="hidden sm:inline">
          Sign out
        </span>
      </button>
    </div>
  );
}