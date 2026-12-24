"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { useCurrentUser } from "@/features/auth/hooks/use-current-user";
import { dashboardPathByRole } from "@/features/auth/types";

const exploreLinks = [
  { label: "Home", href: "/" },
  { label: "Courses", href: "/courses" },
  { label: "About", href: "/#about" },
];

const subscribeToYear = () => () => {};
const getClientYear = (): number | null => new Date().getFullYear();
const getServerYear = (): number | null => null;

export function Footer() {
  const { data: user, isPending: isUserPending } = useCurrentUser();
  // Use the server snapshot during prerender and the live year after hydration.
  const year = useSyncExternalStore(
    subscribeToYear,
    getClientYear,
    getServerYear,
  );

  const courseLinks = [
    { label: "All Courses", href: "/courses" },
    { label: "Featured Courses", href: "/#featured-courses" },
    ...(user?.role === "ADMIN" || user?.role === "INSTRUCTOR"
      ? []
      : [{ label: "My Enrollments", href: "/my-enrollments" }]),
  ];

  return (
    <footer className="border-t border-zinc-200 bg-zinc-50">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div className="max-w-sm">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 rounded-xl text-lg font-semibold tracking-tight text-zinc-950 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-yellow-400/40"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-yellow-400 text-base font-bold text-zinc-950">
                C
              </span>
              <span>CourseHub</span>
            </Link>
            <p className="mt-4 text-sm leading-6 text-zinc-600">
              CourseHub brings practical courses, simple enrollment, and secure
              Stripe checkout together in one place so you can focus on
              learning.
            </p>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-900">
              Explore
            </h2>
            <ul className="mt-4 space-y-2.5">
              {exploreLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-zinc-600 transition hover:text-zinc-950"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-900">
              Courses
            </h2>
            <ul className="mt-4 space-y-2.5">
              {courseLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-zinc-600 transition hover:text-zinc-950"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-900">
              Account
            </h2>
            <ul className="mt-4 space-y-2.5">
              {isUserPending ? (
                <li>
                  <span
                    aria-label="Loading account links"
                    role="status"
                    className="block h-4 w-24 animate-pulse rounded bg-zinc-200"
                  />
                </li>
              ) : user ? (
                <li>
                  <Link
                    href={dashboardPathByRole[user.role]}
                    className="text-sm font-medium text-zinc-700 transition hover:text-zinc-950"
                  >
                    Dashboard
                  </Link>
                </li>
              ) : (
                <>
                  <li>
                    <Link
                      href="/login"
                      className="text-sm text-zinc-600 transition hover:text-zinc-950"
                    >
                      Login
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/register"
                      className="text-sm text-zinc-600 transition hover:text-zinc-950"
                    >
                      Get Started
                    </Link>
                  </li>
                </>
              )}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-zinc-200 pt-6 text-sm text-zinc-500 sm:flex-row">
          <p>
            © {year ? `${year} ` : ""}CourseHub. All rights reserved.
          </p>
          <p>Learning made simple.</p>
        </div>
      </div>
    </footer>
  );
}
