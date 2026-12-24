"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { DashboardShell } from "@/components/shared/dashboard-shell";
import { getCoursesErrorMessage } from "@/features/courses/api";
import {
  CourseForm,
  type CourseFormValues,
} from "@/features/courses/components/course-form";
import { useCreateCourse } from "@/features/courses/hooks/use-create-course";
import { getUsersErrorMessage } from "@/features/users/api";
import { useInstructors } from "@/features/users/hooks/use-instructors";

export default function AdminNewCoursePage() {
  const router = useRouter();
  const createMutation = useCreateCourse();
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const {
    data: instructors = [],
    isPending: instructorsPending,
    error: instructorsQueryError,
  } = useInstructors();

  const instructorsErrorMessage = instructorsQueryError
    ? getUsersErrorMessage(instructorsQueryError)
    : null;

  async function handleSubmit(values: CourseFormValues) {
    setErrorMessage(null);

    try {
      await createMutation.mutateAsync({
        title: values.title.trim(),
        description: values.description.trim(),
        thumbnail: values.thumbnail.trim() || null,
        price: Number(values.price),
        instructorId: values.instructorId || undefined,
      });

      router.push("/admin/courses");
    } catch (error) {
      setErrorMessage(
        getCoursesErrorMessage(
          error,
          "Unable to create this course. Please try again.",
        ),
      );
    }
  }

  return (
    <DashboardShell
      role="ADMIN"
      title="Create Course"
      description="Create a new course and optionally assign it to an instructor. Only admins can assign a course to another instructor."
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

        <div className="mt-4 rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="mb-6 border-b border-zinc-100 pb-5">
            <h2 className="text-lg font-semibold tracking-tight text-zinc-950">
              Course details
            </h2>
            <p className="mt-1 text-sm text-zinc-500">
              Title, description, and price are required. Thumbnail and
              instructor assignment are optional.
            </p>
          </div>

          <CourseForm
            showInstructorSelect
            instructors={instructors}
            instructorsLoading={instructorsPending}
            instructorsError={instructorsErrorMessage}
            submitLabel="Create course"
            pendingLabel="Creating course..."
            isPending={createMutation.isPending}
            errorMessage={errorMessage}
            onSubmit={handleSubmit}
            cancelHref="/admin/courses"
          />
        </div>
      </div>
    </DashboardShell>
  );
}
