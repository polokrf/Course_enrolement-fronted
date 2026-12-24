"use client";

import { useForm } from "@tanstack/react-form";
import Link from "next/link";
import { z } from "zod";
import type { CourseInstructor } from "../types";

const courseFormSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, "Title must be at least 3 characters")
    .max(200, "Title must be at most 200 characters"),
  description: z
    .string()
    .trim()
    .min(10, "Description must be at least 10 characters")
    .max(5000, "Description must be at most 5000 characters"),
  thumbnail: z
    .string()
    .trim()
    .max(500, "Thumbnail must be at most 500 characters"),
  price: z
    .string()
    .trim()
    .min(1, "Price is required")
    .refine((value) => Number.isFinite(Number(value)), "Price must be a valid number")
    .refine((value) => Number(value) >= 0, "Price cannot be negative"),
  instructorId: z
    .string()
    .refine(
      (value) => value === "" || z.uuid().safeParse(value).success,
      "Invalid instructor ID",
    ),
});

export type CourseFormValues = {
  title: string;
  description: string;
  thumbnail: string;
  price: string;
  instructorId: string;
};

type CourseFormProps = {
  initialValues?: Partial<CourseFormValues>;
  showInstructorSelect?: boolean;
  instructors?: CourseInstructor[];
  instructorsLoading?: boolean;
  instructorsError?: string | null;
  submitLabel: string;
  pendingLabel: string;
  isPending: boolean;
  errorMessage?: string | null;
  successMessage?: string | null;
  onSubmit: (values: CourseFormValues) => Promise<void> | void;
  cancelHref?: string;
  onCancel?: () => void;
};

const labelClassName = "mb-2 block text-sm font-medium text-zinc-800";

const inputClassName =
  "w-full rounded-xl border bg-white px-4 py-3 text-sm text-zinc-900 placeholder:text-zinc-400 outline-none transition focus:border-yellow-400 focus:ring-4 focus:ring-yellow-400/20 disabled:cursor-not-allowed disabled:bg-zinc-100 disabled:text-zinc-500";

export function CourseForm({
  initialValues,
  showInstructorSelect = false,
  instructors = [],
  instructorsLoading = false,
  instructorsError,
  submitLabel,
  pendingLabel,
  isPending,
  errorMessage,
  successMessage,
  onSubmit,
  cancelHref,
  onCancel,
}: CourseFormProps) {
  const form = useForm({
    defaultValues: {
      title: initialValues?.title ?? "",
      description: initialValues?.description ?? "",
      thumbnail: initialValues?.thumbnail ?? "",
      price: initialValues?.price ?? "",
      instructorId: initialValues?.instructorId ?? "",
    } satisfies CourseFormValues,
    validators: {
      onChange: courseFormSchema,
    },
    onSubmit: async ({ value }) => {
      await onSubmit(value);
    },
  });

  return (
    <form
      noValidate
      className="space-y-5"
      onSubmit={(event) => {
        event.preventDefault();
        event.stopPropagation();
        form.handleSubmit();
      }}
    >
      {errorMessage ? (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {errorMessage}
        </div>
      ) : null}

      {successMessage ? (
        <div
          role="status"
          className="rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800"
        >
          {successMessage}
        </div>
      ) : null}

      <form.Field name="title">
        {(field) => {
          const error = field.state.meta.errors[0];
          const showError = (field.state.meta.isTouched || form.state.submissionAttempts > 0) && Boolean(error);
          const inputId = `course-${field.name}`;

          return (
            <div>
              <label htmlFor={inputId} className={labelClassName}>
                Course title{" "}
                <span className="text-red-500" aria-hidden="true">
                  *
                </span>
              </label>
              <input
                id={inputId}
                name={field.name}
                type="text"
                placeholder="e.g. Complete Web Development Bootcamp"
                value={field.state.value}
                onChange={(event) => field.handleChange(event.target.value)}
                onBlur={field.handleBlur}
                disabled={isPending}
                aria-invalid={showError}
                aria-describedby={showError ? `${inputId}-error` : undefined}
                className={`${inputClassName} ${
                  showError ? "border-red-400" : "border-zinc-300"
                }`}
              />
              {showError && error ? (
                <p id={`${inputId}-error`} className="mt-2 text-sm text-red-600">
                  {typeof error === "string" ? error : error.message}
                </p>
              ) : (
                <p className="mt-2 text-sm text-zinc-500">
                  Use 3 to 200 characters.
                </p>
              )}
            </div>
          );
        }}
      </form.Field>

      <form.Field name="description">
        {(field) => {
          const error = field.state.meta.errors[0];
          const showError = (field.state.meta.isTouched || form.state.submissionAttempts > 0) && Boolean(error);
          const inputId = `course-${field.name}`;

          return (
            <div>
              <label htmlFor={inputId} className={labelClassName}>
                Description{" "}
                <span className="text-red-500" aria-hidden="true">
                  *
                </span>
              </label>
              <textarea
                id={inputId}
                name={field.name}
                rows={6}
                placeholder="Describe what students will learn in this course..."
                value={field.state.value}
                onChange={(event) => field.handleChange(event.target.value)}
                onBlur={field.handleBlur}
                disabled={isPending}
                aria-invalid={showError}
                aria-describedby={showError ? `${inputId}-error` : undefined}
                className={`${inputClassName} min-h-36 resize-y ${
                  showError ? "border-red-400" : "border-zinc-300"
                }`}
              />
              {showError && error ? (
                <p id={`${inputId}-error`} className="mt-2 text-sm text-red-600">
                  {typeof error === "string" ? error : error.message}
                </p>
              ) : (
                <p className="mt-2 text-sm text-zinc-500">
                  Use 10 to 5000 characters.
                </p>
              )}
            </div>
          );
        }}
      </form.Field>

      <div className="grid gap-5 sm:grid-cols-2">
        <form.Field name="thumbnail">
          {(field) => {
            const error = field.state.meta.errors[0];
            const showError = (field.state.meta.isTouched || form.state.submissionAttempts > 0) && Boolean(error);
            const inputId = `course-${field.name}`;

            return (
              <div>
                <label htmlFor={inputId} className={labelClassName}>
                  Thumbnail URL{" "}
                  <span className="font-normal text-zinc-400">(optional)</span>
                </label>
                <input
                  id={inputId}
                  name={field.name}
                  type="url"
                  placeholder="https://example.com/course-cover.jpg"
                  value={field.state.value}
                  onChange={(event) => field.handleChange(event.target.value)}
                  onBlur={field.handleBlur}
                  disabled={isPending}
                  aria-invalid={showError}
                  aria-describedby={showError ? `${inputId}-error` : undefined}
                  className={`${inputClassName} ${
                    showError ? "border-red-400" : "border-zinc-300"
                  }`}
                />
                {showError && error ? (
                  <p
                    id={`${inputId}-error`}
                    className="mt-2 text-sm text-red-600"
                  >
                    {typeof error === "string" ? error : error.message}
                  </p>
                ) : (
                  <p className="mt-2 text-sm text-zinc-500">
                    Leave blank to use the default course cover.
                  </p>
                )}
              </div>
            );
          }}
        </form.Field>

        <form.Field name="price">
          {(field) => {
            const error = field.state.meta.errors[0];
            const showError = (field.state.meta.isTouched || form.state.submissionAttempts > 0) && Boolean(error);
            const inputId = `course-${field.name}`;

            return (
              <div>
                <label htmlFor={inputId} className={labelClassName}>
                  Price (USD){" "}
                  <span className="text-red-500" aria-hidden="true">
                    *
                  </span>
                </label>
                <div className="relative">
                  <span
                    className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sm font-medium text-zinc-500"
                    aria-hidden="true"
                  >
                    $
                  </span>
                  <input
                    id={inputId}
                    name={field.name}
                    type="number"
                    min="0"
                    step="0.01"
                    inputMode="decimal"
                    placeholder="0.00"
                    value={field.state.value}
                    onChange={(event) =>
                      field.handleChange(event.target.value)
                    }
                    onBlur={field.handleBlur}
                    disabled={isPending}
                    aria-invalid={showError}
                    aria-describedby={showError ? `${inputId}-error` : undefined}
                    className={`${inputClassName} pl-8 ${
                      showError ? "border-red-400" : "border-zinc-300"
                    }`}
                  />
                </div>
                {showError && error ? (
                  <p
                    id={`${inputId}-error`}
                    className="mt-2 text-sm text-red-600"
                  >
                    {typeof error === "string" ? error : error.message}
                  </p>
                ) : (
                  <p className="mt-2 text-sm text-zinc-500">
                    Set to 0 for a free course.
                  </p>
                )}
              </div>
            );
          }}
        </form.Field>
      </div>

      {showInstructorSelect ? (
        <form.Field name="instructorId">
          {(field) => {
            const inputId = `course-${field.name}`;

            return (
              <div>
                <label htmlFor={inputId} className={labelClassName}>
                  Instructor
                </label>
                <select
                  id={inputId}
                  name={field.name}
                  value={field.state.value}
                  onChange={(event) => field.handleChange(event.target.value)}
                  onBlur={field.handleBlur}
                  disabled={isPending || instructorsLoading}
                  className={`${inputClassName} border-zinc-300`}
                >
                  <option value="">
                    {instructorsLoading
                      ? "Loading instructors..."
                      : "Assign to me (admin)"}
                  </option>
                  {instructors.map((instructor) => (
                    <option key={instructor.id} value={instructor.id}>
                      {instructor.name}
                    </option>
                  ))}
                </select>
                {instructorsError ? (
                  <p className="mt-2 text-sm text-red-600">{instructorsError}</p>
                ) : (
                  <p className="mt-2 text-sm text-zinc-500">
                    Optional. Leave blank to assign the course to yourself.
                  </p>
                )}
              </div>
            );
          }}
        </form.Field>
      ) : null}

      <div className="flex flex-col-reverse gap-3 border-t border-zinc-100 pt-5 sm:flex-row sm:justify-end">
        {cancelHref ? (
          <Link
            href={cancelHref}
            className="inline-flex items-center justify-center rounded-xl border border-zinc-300 bg-white px-5 py-3 text-sm font-medium text-zinc-700 transition hover:bg-zinc-50"
          >
            Cancel
          </Link>
        ) : onCancel ? (
          <button
            type="button"
            onClick={onCancel}
            disabled={isPending}
            className="rounded-xl border border-zinc-300 bg-white px-5 py-3 text-sm font-medium text-zinc-700 transition hover:bg-zinc-50 disabled:cursor-not-allowed disabled:opacity-60"
          >
            Cancel
          </button>
        ) : null}

        <button
          type="submit"
          disabled={isPending}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-yellow-400 px-5 py-3 text-sm font-semibold text-zinc-950 shadow-sm transition hover:bg-yellow-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-yellow-400/40 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isPending ? (
            <>
              <svg
                className="h-4 w-4 animate-spin"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                />
              </svg>
              {pendingLabel}
            </>
          ) : (
            submitLabel
          )}
        </button>
      </div>
    </form>
  );
}
