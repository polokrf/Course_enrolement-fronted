"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { Footer } from "@/components/shared/footer";
import { Navbar } from "@/components/shared/navbar";
import { getCoursesErrorMessage } from "@/features/courses/api";
import { useCourses } from "@/features/courses/hooks/use-courses";
import type { Course } from "@/features/courses/types";

const PAGE_SIZE = 9;
const priceFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

function formatPrice(price: number) {
  return price === 0 ? "Free" : priceFormatter.format(price);
}

function CourseCard({ course }: { course: Course }) {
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
          {formatPrice(course.price)}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h2 className="line-clamp-2 text-lg font-semibold tracking-tight text-zinc-950 transition group-hover:text-yellow-600">
          {course.title}
        </h2>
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

export default function CoursesPage() {
  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const [instructorId, setInstructorId] = useState("");
  const [page, setPage] = useState(1);

  const { data, isPending, isError, isFetching, error, refetch } = useCourses({
    search: search || undefined,
    instructorId: instructorId || undefined,
    page,
    limit: PAGE_SIZE,
  });

  // Load a larger course sample so the instructor dropdown can list instructors.
  const { data: catalogData } = useCourses({ page: 1, limit: 100 });
  const instructors = Array.from(
    new Map(
      (catalogData?.courses ?? []).map(
        (course) => [course.instructor.id, course.instructor] as const,
      ),
    ).values(),
  );

  const hasActiveFilters = Boolean(search || instructorId);
  const pagination = data?.pagination;

  function handleSearchSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSearch(searchInput.trim());
    setPage(1);
  }

  function clearFilters() {
    setSearchInput("");
    setSearch("");
    setInstructorId("");
    setPage(1);
  }

  function goToPage(nextPage: number) {
    setPage(nextPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className="min-h-screen bg-white text-zinc-900">
      <Navbar />

      <section className="relative overflow-hidden border-b border-zinc-200 bg-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-yellow-300/30 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 left-1/3 h-64 w-64 rounded-full bg-yellow-200/30 blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-yellow-300 bg-yellow-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-yellow-700">
            <span
              className="h-1.5 w-1.5 rounded-full bg-yellow-400"
              aria-hidden="true"
            />
            Course catalog
          </span>
          <h1 className="mt-5 max-w-2xl text-4xl font-semibold leading-tight tracking-tight text-zinc-950 sm:text-5xl">
            Find a course that moves you{" "}
            <span className="text-yellow-500">forward.</span>
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-zinc-600">
            Browse courses from CourseHub instructors and choose the next skill
            you want to learn.
          </p>
        </div>
      </section>

      <main className="bg-zinc-50/80">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
          <div className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm sm:p-5">
            <form
              className="flex flex-col gap-4 lg:flex-row lg:items-end"
              onSubmit={handleSearchSubmit}
            >
              <div className="flex-1">
                <label
                  htmlFor="course-search"
                  className="mb-2 block text-sm font-medium text-zinc-800"
                >
                  Search courses
                </label>
                <div className="relative">
                  <svg
                    className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fillRule="evenodd"
                      d="M9 3.5a5.5 5.5 0 100 11 5.5 5.5 0 000-11zM2 9a7 7 0 1112.452 4.391l3.328 3.329a.75.75 0 11-1.06 1.06l-3.329-3.328A7 7 0 012 9z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <input
                    id="course-search"
                    type="search"
                    value={searchInput}
                    onChange={(event) => setSearchInput(event.target.value)}
                    placeholder="Search by course title..."
                    className="w-full rounded-xl border border-zinc-300 bg-white py-3 pl-10 pr-4 text-sm text-zinc-900 placeholder:text-zinc-400 outline-none transition focus:border-yellow-400 focus:ring-4 focus:ring-yellow-400/20"
                  />
                </div>
              </div>

              <div className="w-full lg:w-64">
                <label
                  htmlFor="instructor-filter"
                  className="mb-2 block text-sm font-medium text-zinc-800"
                >
                  Instructor
                </label>
                <select
                  id="instructor-filter"
                  value={instructorId}
                  onChange={(event) => {
                    setInstructorId(event.target.value);
                    setPage(1);
                  }}
                  className="w-full rounded-xl border border-zinc-300 bg-white px-4 py-3 text-sm text-zinc-900 outline-none transition focus:border-yellow-400 focus:ring-4 focus:ring-yellow-400/20"
                >
                  <option value="">All instructors</option>
                  {instructors.map((instructor) => (
                    <option key={instructor.id} value={instructor.id}>
                      {instructor.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex gap-2">
                <button
                  type="submit"
                  className="inline-flex flex-1 items-center justify-center rounded-xl bg-yellow-400 px-5 py-3 text-sm font-semibold text-zinc-950 shadow-sm transition hover:bg-yellow-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-yellow-400/40 lg:flex-none"
                >
                  Search
                </button>
                {searchInput || hasActiveFilters ? (
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="rounded-xl border border-zinc-300 bg-white px-4 py-3 text-sm font-medium text-zinc-700 transition hover:bg-zinc-50"
                  >
                    Clear
                  </button>
                ) : null}
              </div>
            </form>
          </div>

          <div className="mt-8 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="text-xl font-semibold tracking-tight text-zinc-950">
                {hasActiveFilters ? "Filtered courses" : "All courses"}
              </h2>
              {data && !isError ? (
                <p className="mt-1 text-sm text-zinc-500">
                  {data.pagination.total}{" "}
                  {data.pagination.total === 1 ? "course" : "courses"} found
                </p>
              ) : null}
            </div>
            {isFetching && !isPending ? (
              <span className="text-sm text-zinc-500">Updating...</span>
            ) : null}
          </div>

          {isPending ? (
            <div
              className="mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-3"
              aria-label="Loading courses"
            >
              {Array.from({ length: 6 }).map((_, index) => (
                <div
                  key={index}
                  className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm"
                >
                  <div className="aspect-[16/10] w-full animate-pulse bg-zinc-200" />
                  <div className="space-y-3 p-5 sm:p-6">
                    <div className="h-5 w-3/4 animate-pulse rounded bg-zinc-200" />
                    <div className="h-4 w-full animate-pulse rounded bg-zinc-200" />
                    <div className="h-4 w-5/6 animate-pulse rounded bg-zinc-200" />
                    <div className="flex items-center gap-3 border-t border-zinc-100 pt-5">
                      <div className="h-8 w-8 animate-pulse rounded-full bg-zinc-200" />
                      <div className="h-4 w-28 animate-pulse rounded bg-zinc-200" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : isError ? (
            <div
              role="alert"
              className="mt-6 rounded-2xl border border-red-200 bg-white px-6 py-12 text-center shadow-sm"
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
              <h3 className="mt-4 text-lg font-semibold text-zinc-950">
                We could not load the courses
              </h3>
              <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-zinc-600">
                {getCoursesErrorMessage(error)}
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
          ) : data && data.courses.length === 0 ? (
            <div className="mt-6 rounded-2xl border border-zinc-200 bg-white px-6 py-12 text-center shadow-sm">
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
              <h3 className="mt-4 text-lg font-semibold text-zinc-950">
                No courses found
              </h3>
              <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-zinc-600">
                {hasActiveFilters
                  ? "Try a different course title, choose another instructor, or clear your filters."
                  : "New courses will appear here as soon as they are published."}
              </p>
              {hasActiveFilters ? (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="mt-6 inline-flex items-center justify-center rounded-xl bg-yellow-400 px-5 py-3 text-sm font-semibold text-zinc-950 shadow-sm transition hover:bg-yellow-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-yellow-400/40"
                >
                  Clear filters
                </button>
              ) : null}
            </div>
          ) : (
            <>
              <div className="mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {data?.courses.map((course) => (
                  <CourseCard key={course.id} course={course} />
                ))}
              </div>

              {pagination && pagination.total > 0 ? (
                <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-zinc-200 pt-6 sm:flex-row">
                  <p className="text-sm text-zinc-500">
                    Showing{" "}
                    <span className="font-medium text-zinc-800">
                      {(pagination.page - 1) * pagination.limit + 1}
                    </span>
                    {" to "}
                    <span className="font-medium text-zinc-800">
                      {Math.min(
                        pagination.page * pagination.limit,
                        pagination.total,
                      )}
                    </span>
                    {" of "}
                    <span className="font-medium text-zinc-800">
                      {pagination.total}
                    </span>{" "}
                    {pagination.total === 1 ? "course" : "courses"}
                  </p>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => goToPage(pagination.page - 1)}
                      disabled={pagination.page <= 1 || isFetching}
                      className="rounded-xl border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-700 transition hover:bg-zinc-50 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      Previous
                    </button>
                    <span className="px-2 text-sm font-medium text-zinc-700">
                      Page {pagination.page} of {pagination.totalPages}
                    </span>
                    <button
                      type="button"
                      onClick={() => goToPage(pagination.page + 1)}
                      disabled={
                        pagination.page >= pagination.totalPages || isFetching
                      }
                      className="rounded-xl border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-700 transition hover:bg-zinc-50 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      Next
                    </button>
                  </div>
                </div>
              ) : null}
            </>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
