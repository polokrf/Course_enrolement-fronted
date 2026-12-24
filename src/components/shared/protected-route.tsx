"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, type ReactNode } from "react";
import { useCurrentUser } from "@/features/auth/hooks/use-current-user";
import { dashboardPathByRole, type UserRole } from "@/features/auth/types";
import { getApiErrorMessage } from "@/lib/api-error";

type ProtectedRouteProps = {
  role: UserRole;
  children: ReactNode;
};

export function ProtectedRoute({ role, children }: ProtectedRouteProps) {
  const {
    data: user,
    isPending,
    isError,
    isFetching,
    error,
    refetch,
  } = useCurrentUser();
  const router = useRouter();
  const pathname = usePathname();
  const hasSessionError = isError && !user;

  useEffect(() => {
    if (isPending || hasSessionError) {
      return;
    }

    if (!user) {
      const requestedPath = `${pathname}${window.location.search}`;
      router.replace(`/login?redirect=${encodeURIComponent(requestedPath)}`);
      return;
    }

    if (user.role !== role) {
      router.replace(dashboardPathByRole[user.role]);
    }
  }, [hasSessionError, isPending, pathname, role, router, user]);

  if (hasSessionError) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-50 px-4 py-10 text-zinc-900">
        <div
          role="alert"
          className="w-full max-w-md rounded-2xl border border-red-200 bg-white p-8 text-center shadow-sm"
        >
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-red-50 text-red-600">
            <svg
              className="h-6 w-6"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 9v4m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"
              />
            </svg>
          </div>
          <h1 className="mt-4 text-xl font-semibold tracking-tight text-zinc-950">
            We could not verify your session
          </h1>
          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-zinc-600">
            {getApiErrorMessage(
              error,
              "Unable to check your access right now. Please try again.",
            )}
          </p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => void refetch()}
              disabled={isFetching}
              className="inline-flex items-center justify-center rounded-xl bg-yellow-400 px-5 py-3 text-sm font-semibold text-zinc-950 shadow-sm transition hover:bg-yellow-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-yellow-400/40 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isFetching ? "Trying again..." : "Try again"}
            </button>
            <Link
              href="/login"
              className="inline-flex items-center justify-center rounded-xl border border-zinc-300 bg-white px-5 py-3 text-sm font-medium text-zinc-700 transition hover:bg-zinc-50"
            >
              Go to Sign in
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (isPending || !user || user.role !== role) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-50 px-4 text-zinc-900">
        <div className="flex items-center gap-3 rounded-2xl border border-zinc-200 bg-white px-5 py-4 text-sm font-medium text-zinc-600 shadow-sm">
          <span
            className="h-4 w-4 animate-spin rounded-full border-2 border-zinc-300 border-t-yellow-400"
            aria-hidden="true"
          />
          Checking your access...
        </div>
      </div>
    );
  }

  return children;
}
