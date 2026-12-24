"use client";

import { useLogout } from "@/features/auth/hooks/use-logout";
import { getApiErrorMessage } from "@/lib/api-error";

export function LogoutButton() {
  const logoutMutation = useLogout();

  return (
    <div>
      <button
        type="button"
        onClick={() => logoutMutation.mutate()}
        disabled={logoutMutation.isPending}
        className="inline-flex items-center justify-center gap-2 rounded-xl bg-zinc-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-zinc-700 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-yellow-400/40 disabled:cursor-not-allowed disabled:opacity-70"
      >
        {logoutMutation.isPending ? "Signing out..." : "Sign out"}
      </button>
      {logoutMutation.isError ? (
        <p role="alert" className="mt-2 text-xs text-red-600">
          {getApiErrorMessage(
            logoutMutation.error,
            "Unable to sign out. Please try again.",
          )}
        </p>
      ) : null}
    </div>
  );
}
