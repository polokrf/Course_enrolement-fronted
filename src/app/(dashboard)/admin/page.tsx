"use client";

import Link from "next/link";
import { DashboardShell } from "@/components/shared/dashboard-shell";
import { useCurrentUser } from "@/features/auth/hooks/use-current-user";

export default function AdminDashboardPage() {
  const { data: user } = useCurrentUser();

  return (
    <DashboardShell
      role="ADMIN"
      title="Admin Dashboard"
      description={
        user
          ? `Welcome back, ${user.name}. Oversee courses and keep the CourseHub catalog up to date.`
          : "Oversee courses and keep the CourseHub catalog up to date."
      }
    >
      <div className="grid gap-5 md:grid-cols-2">
        <section className="flex flex-col rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-yellow-100 text-yellow-700">
            <svg
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 6.25v11.5M5.5 8.5A2.5 2.5 0 018 6h8a2.5 2.5 0 012.5 2.5v9A2.5 2.5 0 0116 20H8a2.5 2.5 0 01-2.5-2.5v-9z"
              />
            </svg>
          </div>
          <h2 className="mt-4 text-lg font-semibold tracking-tight text-zinc-950">
            Manage Courses
          </h2>
          <p className="mt-2 flex-1 text-sm leading-6 text-zinc-600">
            Search every course in the catalog, review instructor assignments,
            edit course details, or delete courses.
          </p>
          <Link
            href="/admin/courses"
            className="mt-5 inline-flex items-center justify-center self-start rounded-xl bg-yellow-400 px-4 py-2.5 text-sm font-semibold text-zinc-950 shadow-sm transition hover:bg-yellow-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-yellow-400/40"
          >
            Manage Courses
          </Link>
        </section>

        <section className="flex flex-col rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-zinc-950 text-yellow-400">
            <svg
              className="h-5 w-5"
              viewBox="0 0 20 20"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M10.75 4.75a.75.75 0 00-1.5 0v4.5h-4.5a.75.75 0 000 1.5h4.5v4.5a.75.75 0 001.5 0v-4.5h4.5a.75.75 0 000-1.5h-4.5v-4.5z" />
            </svg>
          </div>
          <h2 className="mt-4 text-lg font-semibold tracking-tight text-zinc-950">
            Create Course
          </h2>
          <p className="mt-2 flex-1 text-sm leading-6 text-zinc-600">
            Add a new course on behalf of an instructor. You can assign it to
            any existing instructor or keep it assigned to yourself.
          </p>
          <Link
            href="/admin/courses/new"
            className="mt-5 inline-flex items-center justify-center self-start rounded-xl bg-zinc-950 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-yellow-400/40"
          >
            Create Course
          </Link>
        </section>
      </div>

      <section className="mt-5 rounded-2xl border border-zinc-200 bg-white p-6 text-sm text-zinc-600 shadow-sm">
        <h2 className="text-base font-semibold text-zinc-950">
          Course management
        </h2>
        <p className="mt-2 max-w-2xl leading-6">
          Use the Manage Courses page to search and filter the catalog by
          instructor. You can open any course to view its public page, update
          its content, or remove it permanently.
        </p>
      </section>
    </DashboardShell>
  );
}
