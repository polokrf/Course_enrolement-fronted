"use client";

import Link from "next/link";
import { useState } from "react";
import { Pagination } from "@/components/shared/pagination";
import { DashboardShell } from "@/components/shared/dashboard-shell";
import { EnrollmentsTable } from "@/features/enrollments/components/enrollments-table";
import { EnrollmentsTableSkeleton } from "@/features/enrollments/components/enrollments-table";
import { getApiErrorMessage } from "@/lib/api-error";
import { useInstructorEnrollments } from "@/features/enrollments/hooks/use-enrollments";

const PAGE_SIZE = 10;

export default function InstructorEnrollmentsPage() {
  const [page, setPage] = useState(1);
  const { data, isPending, isError, isFetching, error, refetch } =
    useInstructorEnrollments({ page, limit: PAGE_SIZE });

  const enrollments = data?.enrollments ?? [];
  const pagination = data?.pagination;

  function handlePageChange(nextPage: number) {
    setPage(nextPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <DashboardShell
      role="INSTRUCTOR"
      title="My Course Enrollments"
      description="View students who have enrolled in your courses, including their enrollment status and date."
    >
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-zinc-500">
          {data
            ? `${pagination!.total} ${
                pagination!.total === 1 ? "enrollment" : "enrollments"
              }`
            : "Your course enrollments."}
        </p>
        <Link
          href="/instructor/courses"
          className="inline-flex items-center justify-center rounded-xl border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-700 transition hover:bg-zinc-50"
        >
          My Courses
        </Link>
        <Link
          href="/courses"
          className="inline-flex items-center justify-center rounded-xl bg-yellow-400 px-4 py-2 text-sm font-semibold text-zinc-950 shadow-sm transition hover:bg-yellow-300"
        >
          Browse Courses
        </Link>
      </div>

      {isPending ? (
        <EnrollmentsTableSkeleton rows={5} />
      ) : isError ? (
        <div
          role="alert"
          className="rounded-2xl border border-red-200 bg-white px-6 py-12 text-center shadow-sm"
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
          <h2 className="mt-4 text-lg font-semibold tracking-tight text-zinc-950">
            We could not load your enrollments
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-zinc-600">
            {getApiErrorMessage(
              error,
              "Unable to load enrollments. Please try again.",
            )}
          </p>
          <button
            type="button"
            onClick={() => refetch()}
            disabled={isFetching}
            className="mt-6 inline-flex items-center justify-center rounded-xl bg-yellow-400 px-5 py-3 text-sm font-semibold text-zinc-950 shadow-sm transition hover:bg-yellow-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-yellow-400/40 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isFetching ? "Trying again..." : "Try again"}
          </button>
        </div>
      ) : enrollments.length === 0 ? (
        <div className="rounded-2xl border border-zinc-200 bg-white px-6 py-14 text-center shadow-sm">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-yellow-100 text-yellow-700">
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
                d="M12 6.25v11.5M5.5 8.5A2.5 2.5 0 018 6h8a2.5 2.5 0 012.5 2.5v9A2.5 2.5 0 0116 20H8a2.5 2.5 0 01-2.5-2.5v-9z"
              />
            </svg>
          </div>
          <h2 className="mt-4 text-lg font-semibold tracking-tight text-zinc-950">
            No enrollments yet
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-zinc-600">
            Students who enroll in your courses will appear here. Publish a
            course to start receiving enrollments.
          </p>
          <Link
            href="/instructor/courses"
            className="mt-6 inline-flex items-center justify-center rounded-xl bg-yellow-400 px-5 py-3 text-sm font-semibold text-zinc-950 shadow-sm transition hover:bg-yellow-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-yellow-400/40"
          >
            Go to My Courses
          </Link>
        </div>
      ) : (
        <div
          className={`transition-opacity ${isFetching ? "opacity-60" : "opacity-100"}`}
        >
          <EnrollmentsTable enrollments={enrollments} />
          {pagination && (
            <Pagination
              pagination={pagination}
              itemLabel="enrollment"
              isFetching={isFetching}
              onPageChange={handlePageChange}
            />
          )}
        </div>
      )}
    </DashboardShell>
  );
}
