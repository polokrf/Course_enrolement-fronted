"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useCurrentUser } from "@/features/auth/hooks/use-current-user";
import { dashboardPathByRole } from "@/features/auth/types";
import { ProfileDropdown } from "./profile-dropdown";

type NavLink = {
  label: string;
  href: string;
};

const publicLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Courses", href: "/courses" },
  // This links to the real "About CourseHub" section on the home page.
  { label: "About", href: "/#about" },
];

function isActiveLink(pathname: string, href: string) {
  if (href.includes("#")) {
    return false;
  }

  if (href === "/") {
    return pathname === "/";
  }

  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Navbar() {
  const pathname = usePathname();
  const { data: user, isPending: isUserPending } = useCurrentUser();
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  const links = user
    ? [
        ...publicLinks,
        { label: "Dashboard", href: dashboardPathByRole[user.role] },
      ]
    : publicLinks;

  // Close the mobile menu when clicking outside or pressing Escape.
  useEffect(() => {
    if (!isMobileOpen) {
      return;
    }

    function handlePointerDown(event: PointerEvent) {
      if (
        headerRef.current &&
        !headerRef.current.contains(event.target as Node)
      ) {
        setIsMobileOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsMobileOpen(false);
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMobileOpen]);

  function closeMobileMenu() {
    setIsMobileOpen(false);
  }

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-40 border-b border-zinc-200 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/85"
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          onClick={closeMobileMenu}
          className="inline-flex shrink-0 items-center gap-2.5 rounded-xl text-lg font-semibold tracking-tight text-zinc-950 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-yellow-400/40"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-yellow-400 text-base font-bold text-zinc-950">
            C
          </span>
          <span>CourseHub</span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 md:flex"
        >
          {links.map((link) => {
            const active = isActiveLink(pathname, link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`rounded-xl px-3.5 py-2 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-yellow-400/40 lg:px-4 ${
                  active
                    ? "bg-yellow-50 text-yellow-800"
                    : "text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          {isUserPending ? (
            <span
              role="status"
              aria-label="Checking your session"
              className="h-9 w-9 animate-pulse rounded-full bg-zinc-100 md:w-24 md:rounded-xl"
            />
          ) : user ? (
            <ProfileDropdown user={user} />
          ) : (
            <div className="hidden items-center gap-2 sm:flex">
              <Link
                href="/login"
                className="rounded-xl px-3 py-2 text-sm font-medium text-zinc-700 transition hover:bg-zinc-100 hover:text-zinc-950 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-yellow-400/40 lg:px-4"
              >
                Login
              </Link>
              <Link
                href="/register"
                className="rounded-xl bg-yellow-400 px-3 py-2 text-sm font-semibold text-zinc-950 shadow-sm transition hover:bg-yellow-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-yellow-400/40 lg:px-4"
              >
                Get Started
              </Link>
            </div>
          )}

          <button
            type="button"
            aria-expanded={isMobileOpen}
            aria-controls="mobile-navigation"
            aria-label={
              isMobileOpen ? "Close navigation menu" : "Open navigation menu"
            }
            onClick={() => setIsMobileOpen((open) => !open)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-200 bg-white text-zinc-700 transition hover:bg-zinc-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-yellow-400/40 md:hidden"
          >
            {isMobileOpen ? (
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            )}
          </button>
        </div>
      </div>

      {isMobileOpen ? (
        <div
          id="mobile-navigation"
          className="border-t border-zinc-200 bg-white md:hidden"
        >
          <nav
            aria-label="Mobile navigation"
            className="mx-auto max-w-7xl px-4 py-3 sm:px-6"
          >
            <ul className="space-y-1">
              {links.map((link) => {
                const active = isActiveLink(pathname, link.href);

                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={closeMobileMenu}
                      aria-current={active ? "page" : undefined}
                      className={`block rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                        active
                          ? "bg-yellow-50 text-yellow-800"
                          : "text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950"
                      }`}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {!isUserPending && !user ? (
            <div className="border-t border-zinc-100 px-4 py-4 sm:hidden">
              <div className="mx-auto flex max-w-7xl flex-col gap-2">
                <Link
                  href="/login"
                  onClick={closeMobileMenu}
                  className="inline-flex items-center justify-center rounded-xl border border-zinc-300 bg-white px-4 py-2.5 text-sm font-semibold text-zinc-800 transition hover:bg-zinc-50"
                >
                  Login
                </Link>
                <Link
                  href="/register"
                  onClick={closeMobileMenu}
                  className="inline-flex items-center justify-center rounded-xl bg-yellow-400 px-4 py-2.5 text-sm font-semibold text-zinc-950 shadow-sm transition hover:bg-yellow-300"
                >
                  Get Started
                </Link>
              </div>
            </div>
          ) : null}
        </div>
      ) : null}
    </header>
  );
}
