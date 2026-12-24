"use client";

import Link from "next/link";
import { DashboardShell } from "@/components/shared/dashboard-shell";
import { useCurrentUser } from "@/features/auth/hooks/use-current-user";

export default function InstructorDashboardPage() {
  const { data: user } = useCurrentUser();

  return (
    <DashboardShell
      role="INSTRUCTOR"
      title="Instructor Dashboard"
      description={
        user
          ? `Welcome back, ${user.name}. Manage your courses and share your expertise with students.`
          : "Manage your courses and share your expertise with students."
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
            My Courses
          </h2>
          <p className="mt-2 flex-1 text-sm leading-6 text-zinc-600">
            View all courses you have created, update their details, or remove
            courses you no longer want to offer.
          </p>
          <Link
            href="/instructor/courses"
            className="mt-5 inline-flex items-center justify-center self-start rounded-xl bg-zinc-950 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-yellow-400/40"
          >
            Go to My Courses
          </Link>
        </section>

        <section className="flex flex-col rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-yellow-400 text-zinc-950">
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
            Create a Course
          </h2>
          <p className="mt-2 flex-1 text-sm leading-6 text-zinc-600">
            Publish a new course with a title, description, cover image, and
            price. It will appear in the public catalog right away.
          </p>
          <Link
            href="/instructor/courses/new"
            className="mt-5 inline-flex items-center justify-center self-start rounded-xl bg-yellow-400 px-4 py-2.5 text-sm font-semibold text-zinc-950 shadow-sm transition hover:bg-yellow-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-yellow-400/40"
          >
            Create Course
          </Link>
        </section>
      </div>

      <section className="mt-5 rounded-2xl border border-zinc-200 bg-white p-6 text-sm text-zinc-600 shadow-sm">
        <h2 className="text-base font-semibold text-zinc-950">
          Getting started
        </h2>
        <p className="mt-2 max-w-2xl leading-6">
          Keep your course descriptions clear and helpful so students know
          exactly what they will learn. You can edit your courses at any time
          from the My Courses page.
        </p>
      </section>
    </DashboardShell>
  );
}
