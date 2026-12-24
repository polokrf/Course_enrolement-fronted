"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { DashboardShell } from "@/components/shared/dashboard-shell";
import { getCoursesErrorMessage } from "@/features/courses/api";
import { ConfirmDialog } from "@/features/courses/components/confirm-dialog";
import { CoursePagination } from "@/features/courses/components/course-pagination";
import {
  formatCourseDate,
  formatCoursePrice,
} from "@/features/courses/format";
import { useCourses } from "@/features/courses/hooks/use-courses";
import { useDeleteCourse } from "@/features/courses/hooks/use-delete-course";
import type { Course } from "@/features/courses/types";
import { getUsersErrorMessage } from "@/features/users/api";
import { useInstructors } from "@/features/users/hooks/use-instructors";

const PAGE_SIZE = 10;

export default function AdminCoursesPage() {
  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const [instructorId, setInstructorId] = useState("");
  const [page, setPage] = useState(1);
  const [courseToDelete, setCourseToDelete] = useState<Course | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const {
    data: instructors = [],
    isPending: instructorsPending,
    error: instructorsQueryError,
  } = useInstructors();
  const deleteMutation = useDeleteCourse();

  const { data, isPending, isError, isFetching, error, refetch } = useCourses({
    search: search || undefined,
    instructorId: instructorId || undefined,
    page,
    limit: PAGE_SIZE,
  });

  const hasActiveFilters = Boolean(search || instructorId);
  const instructorsErrorMessage = instructorsQueryError
    ? getUsersErrorMessage(instructorsQueryError)
    : null;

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

  function handlePageChange(nextPage: number) {
    setPage(nextPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function openDeleteDialog(course: Course) {
    deleteMutation.reset();
    setSuccessMessage(null);
    setCourseToDelete(course);
  }

  function closeDeleteDialog() {
    deleteMutation.reset();
    setCourseToDelete(null);
  }

  function handleDeleteConfirm() {
    if (!courseToDelete) {
      return;
    }

    const deletedTitle = courseToDelete.title;

    deleteMutation.mutate(courseToDelete.id, {
      onSuccess: () => {
        setCourseToDelete(null);
        setSuccessMessage(`"${deletedTitle}" was deleted successfully.`);

        if (data && data.courses.length === 1 && page > 1) {
          setPage(page - 1);
        }
      },
    });
  }

  const deleteErrorMessage = deleteMutation.isError
    ? getCoursesErrorMessage(
        deleteMutation.error,
        "Unable to delete this course. Please try again.",
      )
    : null;

  return (
    <DashboardShell
      role="ADMIN"
      title="Manage Courses"
      description="Review every course on CourseHub. Search, inspect, edit, or remove courses and assign instructors when creating new ones."
    >
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-zinc-500">
          {data && !isError
            ? `${data.pagination.total} ${
                data.pagination.total === 1 ? "course" : "courses"
              } found`
            : "Manage all courses across the platform."}
        </p>
        <Link
          href="/admin/courses/new"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-yellow-400 px-4 py-2.5 text-sm font-semibold text-zinc-950 shadow-sm transition hover:bg-yellow-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-yellow-400/40"
        >
          <svg
            className="h-4 w-4"
            viewBox="0 0 20 20"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M10.75 4.75a.75.75 0 00-1.5 0v4.5h-4.5a.75.75 0 000 1.5h4.5v4.5a.75.75 0 001.5 0v-4.5h4.5a.75.75 0 000-1.5h-4.5v-4.5z" />
          </svg>
          New Course
        </Link>
      </div>

      <div className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm sm:p-5">
        <form
          className="flex flex-col gap-4 lg:flex-row lg:items-end"
          onSubmit={handleSearchSubmit}
        >
          <div className="flex-1">
            <label
              htmlFor="admin-course-search"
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
                id="admin-course-search"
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
              htmlFor="admin-instructor-filter"
              className="mb-2 block text-sm font-medium text-zinc-800"
            >
              Instructor
            </label>
            <select
              id="admin-instructor-filter"
              value={instructorId}
              onChange={(event) => {
                setInstructorId(event.target.value);
                setPage(1);
              }}
              disabled={instructorsPending}
              className="w-full rounded-xl border border-zinc-300 bg-white px-4 py-3 text-sm text-zinc-900 outline-none transition focus:border-yellow-400 focus:ring-4 focus:ring-yellow-400/20 disabled:cursor-not-allowed disabled:bg-zinc-100 disabled:text-zinc-500"
            >
              <option value="">
                {instructorsPending ? "Loading instructors..." : "All instructors"}
              </option>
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

        {instructorsErrorMessage ? (
          <p className="mt-3 text-xs text-red-600">
            {instructorsErrorMessage}
          </p>
        ) : null}
      </div>

      {successMessage ? (
        <div
          role="status"
          className="mt-5 flex items-start justify-between gap-4 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800"
        >
          <span>{successMessage}</span>
          <button
            type="button"
            onClick={() => setSuccessMessage(null)}
            className="shrink-0 text-xs font-semibold uppercase tracking-wide text-green-700 hover:text-green-900"
          >
            Dismiss
          </button>
        </div>
      ) : null}

      <div className="mt-5">
        {isPending ? (
          <div
            aria-label="Loading courses"
            className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm"
          >
            <div className="hidden border-b border-zinc-200 bg-zinc-50 px-5 py-3.5 sm:block">
              <div className="h-3 w-52 animate-pulse rounded bg-zinc-200" />
            </div>
            <div className="divide-y divide-zinc-100">
              {Array.from({ length: 5 }).map((_, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between gap-4 px-5 py-4"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="h-12 w-16 shrink-0 animate-pulse rounded-lg bg-zinc-200" />
                    <div className="space-y-2">
                      <div className="h-4 w-48 max-w-full animate-pulse rounded bg-zinc-200" />
                      <div className="h-3 w-32 animate-pulse rounded bg-zinc-100" />
                    </div>
                  </div>
                  <div className="hidden h-8 w-32 shrink-0 animate-pulse rounded-lg bg-zinc-100 sm:block" />
                </div>
              ))}
            </div>
          </div>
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
              We could not load the courses
            </h2>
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
              {hasActiveFilters ? "No matching courses" : "No courses yet"}
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-zinc-600">
              {hasActiveFilters
                ? "Try a different course title, choose another instructor, or clear your filters."
                : "Courses created by instructors will appear here for management."}
            </p>
            {hasActiveFilters ? (
              <button
                type="button"
                onClick={clearFilters}
                className="mt-6 inline-flex items-center justify-center rounded-xl bg-yellow-400 px-5 py-3 text-sm font-semibold text-zinc-950 shadow-sm transition hover:bg-yellow-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-yellow-400/40"
              >
                Clear filters
              </button>
            ) : (
              <Link
                href="/admin/courses/new"
                className="mt-6 inline-flex items-center justify-center rounded-xl bg-yellow-400 px-5 py-3 text-sm font-semibold text-zinc-950 shadow-sm transition hover:bg-yellow-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-yellow-400/40"
              >
                Create a course
              </Link>
            )}
          </div>
        ) : data ? (
          <div
            className={`transition-opacity ${isFetching ? "opacity-60" : "opacity-100"}`}
          >
            <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[880px] text-left text-sm">
                  <thead className="border-b border-zinc-200 bg-zinc-50 text-xs uppercase tracking-wider text-zinc-500">
                    <tr>
                      <th scope="col" className="px-5 py-3.5 font-semibold">
                        Course
                      </th>
                      <th scope="col" className="px-5 py-3.5 font-semibold">
                        Instructor
                      </th>
                      <th scope="col" className="px-5 py-3.5 font-semibold">
                        Price
                      </th>
                      <th scope="col" className="px-5 py-3.5 font-semibold">
                        Created
                      </th>
                      <th
                        scope="col"
                        className="px-5 py-3.5 text-right font-semibold"
                      >
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-100">
                    {data.courses.map((course) => (
                      <tr
                        key={course.id}
                        className="align-middle transition hover:bg-zinc-50/70"
                      >
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-3">
                            <div className="h-12 w-16 shrink-0 overflow-hidden rounded-lg bg-zinc-100">
                              {course.thumbnail ? (
                                <>
                                  {/* eslint-disable-next-line @next/next/no-img-element */}
                                  <img
                                    src={course.thumbnail}
                                    alt=""
                                    loading="lazy"
                                    className="h-full w-full object-cover"
                                  />
                                </>
                              ) : (
                                <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-yellow-300 via-yellow-100 to-zinc-100 text-base font-bold text-zinc-900/60">
                                  {course.title.charAt(0).toUpperCase()}
                                </div>
                              )}
                            </div>
                            <div className="min-w-0">
                              <Link
                                href={`/courses/${course.id}`}
                                className="line-clamp-1 max-w-xs font-semibold text-zinc-950 transition hover:text-yellow-600"
                              >
                                {course.title}
                              </Link>
                              <p className="mt-0.5 line-clamp-1 max-w-xs text-xs text-zinc-500">
                                {course.description}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="whitespace-nowrap px-5 py-4">
                          <div className="flex items-center gap-2.5">
                            {course.instructor.avatar ? (
                              <>
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                  src={course.instructor.avatar}
                                  alt=""
                                  loading="lazy"
                                  className="h-7 w-7 shrink-0 rounded-full object-cover"
                                />
                              </>
                            ) : (
                              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-yellow-100 text-xs font-semibold text-yellow-700">
                                {course.instructor.name.charAt(0).toUpperCase()}
                              </span>
                            )}
                            <span className="max-w-[150px] truncate font-medium text-zinc-700">
                              {course.instructor.name}
                            </span>
                          </div>
                        </td>
                        <td className="whitespace-nowrap px-5 py-4 font-medium text-zinc-800">
                          {formatCoursePrice(course.price)}
                        </td>
                        <td className="whitespace-nowrap px-5 py-4 text-zinc-500">
                          {formatCourseDate(course.createdAt)}
                        </td>
                        <td className="whitespace-nowrap px-5 py-4 text-right">
                          <div className="inline-flex items-center gap-2">
                            <Link
                              href={`/courses/${course.id}`}
                              className="rounded-lg border border-zinc-300 bg-white px-3 py-1.5 text-xs font-semibold text-zinc-700 transition hover:bg-zinc-50"
                            >
                              View
                            </Link>
                            <Link
                              href={`/admin/courses/${course.id}/edit`}
                              className="rounded-lg border border-zinc-300 bg-white px-3 py-1.5 text-xs font-semibold text-zinc-700 transition hover:bg-zinc-50"
                            >
                              Edit
                            </Link>
                            <button
                              type="button"
                              onClick={() => openDeleteDialog(course)}
                              className="rounded-lg border border-red-200 bg-white px-3 py-1.5 text-xs font-semibold text-red-600 transition hover:bg-red-50"
                            >
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <CoursePagination
              pagination={data.pagination}
              isFetching={isFetching}
              onPageChange={handlePageChange}
            />
          </div>
        ) : null}
      </div>

      {courseToDelete ? (
        <ConfirmDialog
          title="Delete this course?"
          message={`"${courseToDelete.title}" by ${courseToDelete.instructor.name} will be permanently removed from CourseHub. This action cannot be undone.`}
          confirmLabel="Delete course"
          pendingLabel="Deleting..."
          isPending={deleteMutation.isPending}
          errorMessage={deleteErrorMessage}
          onConfirm={handleDeleteConfirm}
          onCancel={closeDeleteDialog}
        />
      ) : null}
    </DashboardShell>
  );
}
