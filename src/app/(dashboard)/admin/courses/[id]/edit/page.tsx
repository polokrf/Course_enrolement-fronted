"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { Suspense, useState } from "react";
import { DashboardShell } from "@/components/shared/dashboard-shell";
import { getCoursesErrorMessage } from "@/features/courses/api";
import {
  CourseForm,
  type CourseFormValues,
} from "@/features/courses/components/course-form";
import { useCourseDetails } from "@/features/courses/hooks/use-course-details";
import { useUpdateCourse } from "@/features/courses/hooks/use-update-course";

function AdminEditCourseContent() {
  const params = useParams<{ id: string }>();
  const courseId = typeof params.id === "string" ? params.id : "";
  const {
    data: course,
    isPending,
    isError,
    isFetching,
    error,
    refetch,
  } = useCourseDetails(courseId);
  const updateMutation = useUpdateCourse();
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  async function handleSubmit(values: CourseFormValues) {
    setSuccessMessage(null);
    setErrorMessage(null);

    try {
      await updateMutation.mutateAsync({
        courseId,
        input: {
          title: values.title.trim(),
          description: values.description.trim(),
          thumbnail: values.thumbnail.trim() || null,
          price: Number(values.price),
        },
      });

      setSuccessMessage("Course updated successfully.");
    } catch (error) {
      setErrorMessage(
        getCoursesErrorMessage(
          error,
          "Unable to update this course. Please try again.",
        ),
      );
    }
  }

  return (
    <DashboardShell
      role="ADMIN"
      title="Edit Course"
      description="Update course information as an administrator."
    >
      <div className="max-w-3xl">
        <Link
          href="/admin/courses"
          className="inline-flex items-center gap-2 text-sm font-medium text-zinc-600 transition hover:text-zinc-950"
        >
          <svg
            className="h-4 w-4"
            viewBox="0 0 20 20"
            fill="currentColor"
            aria-hidden="true"
          >
            <path
              fillRule="evenodd"
              d="M12.79 5.23a.75.75 0 01-.02 1.06L8.832 10l3.938 3.71a.75.75 0 11-1.04 1.08l-4.5-4.25a.75.75 0 010-1.08l4.5-4.25a.75.75 0 011.06.02z"
              clipRule="evenodd"
            />
          </svg>
          Back to Manage Courses
        </Link>

        {!courseId || isPending ? (
          <div
            aria-label="Loading course"
            className="mt-4 space-y-5 rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm sm:p-8"
          >
            <div className="h-6 w-40 animate-pulse rounded bg-zinc-200" />
            <div className="space-y-2">
              <div className="h-4 w-28 animate-pulse rounded bg-zinc-100" />
              <div className="h-12 w-full animate-pulse rounded-xl bg-zinc-100" />
            </div>
            <div className="space-y-2">
              <div className="h-4 w-28 animate-pulse rounded bg-zinc-100" />
              <div className="h-36 w-full animate-pulse rounded-xl bg-zinc-100" />
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="h-12 animate-pulse rounded-xl bg-zinc-100" />
              <div className="h-12 animate-pulse rounded-xl bg-zinc-100" />
            </div>
            <div className="h-11 w-full animate-pulse rounded-xl bg-zinc-100 sm:ml-auto sm:w-36" />
          </div>
        ) : isError ? (
          <div
            role="alert"
            className="mt-4 rounded-2xl border border-red-200 bg-white px-6 py-12 text-center shadow-sm"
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
              We could not load this course
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-zinc-600">
              {getCoursesErrorMessage(
                error,
                "Unable to load this course. Please try again.",
              )}
            </p>
            <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => refetch()}
                disabled={isFetching}
                className="inline-flex items-center justify-center rounded-xl bg-yellow-400 px-5 py-3 text-sm font-semibold text-zinc-950 shadow-sm transition hover:bg-yellow-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-yellow-400/40 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {isFetching ? "Trying again..." : "Try again"}
              </button>
              <Link
                href="/admin/courses"
                className="inline-flex items-center justify-center rounded-xl border border-zinc-300 bg-white px-5 py-3 text-sm font-medium text-zinc-700 transition hover:bg-zinc-50"
              >
                Back to Manage Courses
              </Link>
            </div>
          </div>
        ) : !course ? (
          <div className="mt-4 rounded-2xl border border-zinc-200 bg-white px-6 py-12 text-center shadow-sm">
            <h2 className="text-lg font-semibold tracking-tight text-zinc-950">
              Course not found
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-zinc-600">
              This course may have been deleted or is no longer available.
            </p>
            <Link
              href="/admin/courses"
              className="mt-6 inline-flex items-center justify-center rounded-xl bg-yellow-400 px-5 py-3 text-sm font-semibold text-zinc-950 shadow-sm transition hover:bg-yellow-300"
            >
              Back to Manage Courses
            </Link>
          </div>
        ) : (
          <div className="mt-4 rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="mb-6 flex flex-col gap-3 border-b border-zinc-100 pb-5 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <h2 className="text-lg font-semibold tracking-tight text-zinc-950">
                  Course details
                </h2>
                <p className="mt-1 text-sm text-zinc-500">
                  Changes are visible on the public course page once saved.
                </p>
              </div>
              <Link
                href={`/courses/${course.id}`}
                className="inline-flex shrink-0 items-center justify-center rounded-xl border border-zinc-300 bg-white px-3.5 py-2 text-sm font-medium text-zinc-700 transition hover:bg-zinc-50"
              >
                View public page
              </Link>
            </div>

            <div className="mb-6 rounded-xl border border-yellow-200 bg-yellow-50/70 px-4 py-3 text-sm text-zinc-700">
              <p>
                <span className="font-semibold text-zinc-900">
                  Assigned instructor:
                </span>{" "}
                {course.instructor.name}
              </p>
              <p className="mt-1 text-xs leading-5 text-zinc-500">
                Instructor assignment is set when a course is created and cannot
                be changed from this form.
              </p>
            </div>

            <CourseForm
              initialValues={{
                title: course.title,
                description: course.description,
                thumbnail: course.thumbnail ?? "",
                price: String(course.price),
              }}
              submitLabel="Save changes"
              pendingLabel="Saving changes..."
              isPending={updateMutation.isPending}
              errorMessage={errorMessage}
              successMessage={successMessage}
              onSubmit={handleSubmit}
              cancelHref="/admin/courses"
            />
          </div>
        )}
      </div>
    </DashboardShell>
  );
}

export default function AdminEditCoursePage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-zinc-50 px-4 text-zinc-900">
          <div className="flex items-center gap-3 rounded-2xl border border-zinc-200 bg-white px-5 py-4 text-sm font-medium text-zinc-600 shadow-sm">
            <span
              className="h-4 w-4 animate-spin rounded-full border-2 border-zinc-300 border-t-yellow-400"
              aria-hidden="true"
            />
            Loading course editor...
          </div>
        </div>
      }
    >
      <AdminEditCourseContent />
    </Suspense>
  );
}
