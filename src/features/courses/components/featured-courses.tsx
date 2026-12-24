"use client";

import Link from "next/link";
import { getCoursesErrorMessage } from "../api";
import { formatCoursePrice } from "../format";
import { useCourses } from "../hooks/use-courses";
import type { Course } from "../types";

const FEATURED_COURSES_LIMIT = 6;

function FeaturedCourseCard({ course }: { course: Course }) {
  return (
    <Link
      href={`/courses/${course.id}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-yellow-300 hover:shadow-lg hover:shadow-zinc-900/5"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-zinc-100">
        {course.thumbnail ? (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={course.thumbnail}
              alt={course.title}
              loading="lazy"
              className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
            />
          </>
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-yellow-300 via-yellow-100 to-zinc-100">
            <span className="text-5xl font-bold tracking-tight text-zinc-900/60">
              {course.title.charAt(0).toUpperCase()}
            </span>
          </div>
        )}

        <span className="absolute right-3 top-3 rounded-full bg-white/95 px-3 py-1 text-sm font-semibold text-zinc-950 shadow-sm backdrop-blur">
          {formatCoursePrice(course.price)}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="line-clamp-2 text-lg font-semibold tracking-tight text-zinc-950 transition group-hover:text-yellow-600">
          {course.title}
        </h3>
        <p className="mb-5 mt-2 line-clamp-3 text-sm leading-6 text-zinc-600">
          {course.description}
        </p>

        <div className="mt-auto flex items-center justify-between gap-3 border-t border-zinc-100 pt-4">
          <div className="flex min-w-0 items-center gap-2.5">
            {course.instructor.avatar ? (
              <>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={course.instructor.avatar}
                  alt=""
                  loading="lazy"
                  className="h-8 w-8 shrink-0 rounded-full object-cover"
                />
              </>
            ) : (
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-yellow-100 text-xs font-semibold text-yellow-700">
                {course.instructor.name.charAt(0).toUpperCase()}
              </span>
            )}
            <span className="truncate text-sm font-medium text-zinc-700">
              {course.instructor.name}
            </span>
          </div>

          <span
            aria-hidden="true"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-zinc-100 text-zinc-700 transition group-hover:bg-yellow-400 group-hover:text-zinc-950"
          >
            <svg
              className="h-4 w-4"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z"
                clipRule="evenodd"
              />
            </svg>
          </span>
        </div>
      </div>
    </Link>
  );
}

function FeaturedCoursesSkeleton() {
  return (
    <div
      aria-label="Loading featured courses"
      aria-busy="true"
      className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
    >
      {Array.from({ length: FEATURED_COURSES_LIMIT }).map((_, index) => (
        <div
          key={index}
          className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm"
        >
          <div className="aspect-[16/10] w-full animate-pulse bg-zinc-200" />
          <div className="space-y-3 p-5 sm:p-6">
            <div className="h-5 w-3/4 animate-pulse rounded bg-zinc-200" />
            <div className="h-4 w-full animate-pulse rounded bg-zinc-100" />
            <div className="h-4 w-5/6 animate-pulse rounded bg-zinc-100" />
            <div className="flex items-center gap-3 border-t border-zinc-100 pt-4">
              <div className="h-8 w-8 animate-pulse rounded-full bg-zinc-200" />
              <div className="h-4 w-28 animate-pulse rounded bg-zinc-100" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function FeaturedCourses() {
  const { data, isPending, isError, isFetching, error, refetch } = useCourses({
    page: 1,
    limit: FEATURED_COURSES_LIMIT,
  });
  const courses = data?.courses ?? [];

  if (isPending) {
    return <FeaturedCoursesSkeleton />;
  }

  if (isError) {
    return (
      <div
        role="alert"
        className="mt-10 rounded-2xl border border-red-200 bg-white px-6 py-12 text-center shadow-sm"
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
        <h3 className="mt-4 text-lg font-semibold tracking-tight text-zinc-950">
          We could not load featured courses
        </h3>
        <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-zinc-600">
          {getCoursesErrorMessage(
            error,
            "Unable to load featured courses. Please try again.",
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
            href="/courses"
            className="inline-flex items-center justify-center rounded-xl border border-zinc-300 bg-white px-5 py-3 text-sm font-medium text-zinc-700 transition hover:bg-zinc-50"
          >
            Browse all courses
          </Link>
        </div>
      </div>
    );
  }

  if (courses.length === 0) {
    return (
      <div className="mt-10 rounded-2xl border border-zinc-200 bg-white px-6 py-14 text-center shadow-sm">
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
        <h3 className="mt-4 text-lg font-semibold tracking-tight text-zinc-950">
          No featured courses yet
        </h3>
        <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-zinc-600">
          Courses will appear here as soon as instructors publish them. Check
          the full catalog to see everything currently available.
        </p>
        <Link
          href="/courses"
          className="mt-6 inline-flex items-center justify-center rounded-xl bg-yellow-400 px-5 py-3 text-sm font-semibold text-zinc-950 shadow-sm transition hover:bg-yellow-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-yellow-400/40"
        >
          Browse Course Catalog
        </Link>
      </div>
    );
  }

  return (
    <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {courses.map((course) => (
        <FeaturedCourseCard key={course.id} course={course} />
      ))}
    </div>
  );
}
