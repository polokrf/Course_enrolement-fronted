"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { LogoutButton } from "@/components/shared/logout-button";
import { ProtectedRoute } from "@/components/shared/protected-route";

type DashboardRole = "ADMIN" | "INSTRUCTOR" | "STUDENT";

type NavItem = {
  label: string;
  href: string;
};

const navigationByRole: Record<DashboardRole, NavItem[]> = {
  STUDENT: [
    { label: "Dashboard", href: "/student" },
    { label: "My Enrollments", href: "/my-enrollments" },
    { label: "Payment History", href: "/payments/history" },
  ],
  INSTRUCTOR: [
    { label: "Dashboard", href: "/instructor" },
    { label: "My Courses", href: "/instructor/courses" },
    { label: "Create Course", href: "/instructor/courses/new" },
    { label: "Enrollments", href: "/instructor/enrollments" },
  ],
  ADMIN: [
    { label: "Dashboard", href: "/admin" },
    { label: "Manage Courses", href: "/admin/courses" },
    { label: "Enrollments", href: "/admin/enrollments" },
    { label: "Payment Management", href: "/admin/payments" },
  ],
};

const roleLabelByRole: Record<DashboardRole, string> = {
  ADMIN: "Admin",
  INSTRUCTOR: "Instructor",
  STUDENT: "Student",
};

const homePathByRole: Record<DashboardRole, string> = {
  ADMIN: "/admin",
  INSTRUCTOR: "/instructor",
  STUDENT: "/student",
};

type DashboardShellProps = {
  role: DashboardRole;
  title: string;
  description?: string;
  children: ReactNode;
};

export function DashboardShell({
  role,
  title,
  description,
  children,
}: DashboardShellProps) {
  const pathname = usePathname();
  const navigation = navigationByRole[role];
  const roleLabel = roleLabelByRole[role];
  const homePath = homePathByRole[role];

  function isActive(href: string) {
    if (href === homePath) {
      return pathname === href;
    }

    if (href === "/instructor/courses") {
      return (
        pathname === href ||
        (pathname.startsWith(`${href}/`) &&
          pathname !== "/instructor/courses/new")
      );
    }

    return pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <ProtectedRoute role={role}>
      <div className="min-h-screen bg-zinc-50 text-zinc-900">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-6 sm:px-6 lg:flex-row lg:gap-8 lg:px-8 lg:py-8">
          <aside className="lg:w-60 lg:shrink-0">
            <div className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm lg:sticky lg:top-8">
              <div className="flex items-center justify-between gap-3">
                <Link
                  href="/"
                  className="inline-flex items-center gap-2.5 text-lg font-semibold tracking-tight text-zinc-950"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-yellow-400 text-base font-bold text-zinc-950">
                    C
                  </span>
                  CourseHub
                </Link>
                <div className="lg:hidden">
                  <LogoutButton />
                </div>
              </div>

              <p className="mt-4 hidden text-xs font-semibold uppercase tracking-wider text-yellow-600 lg:block">
                {roleLabel} workspace
              </p>

              <nav
                aria-label={`${roleLabel} navigation`}
                className="mt-4 flex gap-1.5 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible lg:pb-0"
              >
                {navigation.map((item) => {
                  const active = isActive(item.href);

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={`inline-flex shrink-0 items-center rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                        active
                          ? "bg-yellow-400 text-zinc-950 shadow-sm"
                          : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950"
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </nav>

              <div className="mt-6 hidden border-t border-zinc-100 pt-4 lg:block">
                <LogoutButton />
              </div>
            </div>
          </aside>

          <main className="min-w-0 flex-1">
            <header className="mb-6">
              <h1 className="text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl">
                {title}
              </h1>
              {description ? (
                <p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-600">
                  {description}
                </p>
              ) : null}
            </header>
            {children}
          </main>
        </div>
      </div>
    </ProtectedRoute>
  );
}
