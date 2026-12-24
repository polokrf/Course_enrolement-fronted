"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { Suspense, useState } from "react";
import { Footer } from "@/components/shared/footer";
import { Navbar } from "@/components/shared/navbar";
import { useCurrentUser } from "@/features/auth/hooks/use-current-user";
import { getCoursesErrorMessage } from "@/features/courses/api";
import {
  formatCourseDate,
  formatCoursePrice,
} from "@/features/courses/format";
import { useCourseDetails } from "@/features/courses/hooks/use-course-details";
import { useCreateEnrollment } from "@/features/enrollments/hooks/use-create-enrollment";
import { useMyEnrollments } from "@/features/enrollments/hooks/use-enrollments";
import { useCreateCheckout } from "@/features/payments/hooks/use-create-checkout";
import { rememberPendingEnrollment } from "@/features/payments/pending-enrollment";
import { getApiErrorMessage } from "@/lib/api-error";

function CourseDetailsContent() {
  const params = useParams<{ id: string }>();
  const courseId = typeof params.id === "string" ? params.id : "";
  const { data: course, isPending, isError, isFetching, error, refetch } =
    useCourseDetails(courseId);

  const router = useRouter();
  const { data: user, isPending: isUserPending } = useCurrentUser();
  const isStudent = user?.role === "STUDENT";
  const { data: myEnrollments, isPending: isEnrollmentsPending } =
    useMyEnrollments({ enabled: isStudent });
  const existingEnrollment = isStudent
    ? myEnrollments?.find((enrollment) => enrollment.courseId === courseId)
    : undefined;
  const enrollMutation = useCreateEnrollment();
  const checkoutMutation = useCreateCheckout();
  const [isEnrolling, setIsEnrolling] = useState(false);
  const [enrollError, setEnrollError] = useState<string | null>(null);
  const [justEnrolled, setJustEnrolled] = useState(false);

  async function startCheckout(enrollmentId: string) {
    const checkout = await checkoutMutation.mutateAsync(enrollmentId);
    // Remember this pending enrollment so the Stripe cancel page can retry checkout.
    rememberPendingEnrollment(enrollmentId);
    window.location.assign(checkout.checkoutUrl);
  }

  async function handleEnroll() {
    if (!user) {
      router.push(
        `/login?redirect=${encodeURIComponent(`/courses/${courseId}`)}`,
      );
      return;
    }

    if (user.role !== "STUDENT") {
      setEnrollError("Only students can enroll in courses.");
      return;
    }

    if (existingEnrollment) {
      return;
    }

    setIsEnrolling(true);
    setEnrollError(null);

    try {
      const enrollment = await enrollMutation.mutateAsync({ courseId });

      if (enrollment.status === "ENROLLED") {
        setJustEnrolled(true);
        return;
      }

      await startCheckout(enrollment.id);
    } catch (enrollmentError) {
      setEnrollError(
        getApiErrorMessage(
          enrollmentError,
          "Unable to enroll in this course. Please try again.",
        ),
      );
    } finally {
      setIsEnrolling(false);
    }
  }

  async function handleCompletePayment(enrollmentId: string) {
    if (isEnrolling) {
      return;
    }

    setIsEnrolling(true);
    setEnrollError(null);

    try {
      await startCheckout(enrollmentId);
    } catch (checkoutError) {
      setEnrollError(
        getApiErrorMessage(
          checkoutError,
          "Unable to start checkout. Please try again.",
        ),
      );
    } finally {
      setIsEnrolling(false);
    }
  }

  return (
    <div className="min-h-screen bg-white text-zinc-900">
      <Navbar />

      <main className="bg-zinc-50/80">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
          <Link
            href="/courses"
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
            Back to Courses
          </Link>

          {isPending ? (
            <div
              aria-label="Loading course details"
              className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,1.65fr)_minmax(300px,1fr)] lg:items-start"
            >
              <div className="space-y-6">
                <div className="aspect-[16/9] w-full animate-pulse rounded-3xl border border-zinc-200 bg-zinc-200" />
                <div className="space-y-4 rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm sm:p-8">
                  <div className="h-6 w-24 animate-pulse rounded-full bg-zinc-200" />
                  <div className="h-9 w-4/5 animate-pulse rounded bg-zinc-200" />
                  <div className="h-4 w-56 animate-pulse rounded bg-zinc-100" />
                  <div className="space-y-2 border-t border-zinc-100 pt-6">
                    <div className="h-4 w-full animate-pulse rounded bg-zinc-100" />
                    <div className="h-4 w-11/12 animate-pulse rounded bg-zinc-100" />
                    <div className="h-4 w-3/4 animate-pulse rounded bg-zinc-100" />
                  </div>
                </div>
              </div>
              <div className="h-72 animate-pulse rounded-2xl border border-zinc-200 bg-white shadow-sm" />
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
              <h1 className="mt-4 text-xl font-semibold tracking-tight text-zinc-950">
                We could not load this course
              </h1>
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
                  href="/courses"
                  className="inline-flex items-center justify-center rounded-xl border border-zinc-300 bg-white px-5 py-3 text-sm font-medium text-zinc-700 transition hover:bg-zinc-50"
                >
                  Back to Courses
                </Link>
              </div>
            </div>
          ) : !course ? (
            <div className="mt-6 rounded-2xl border border-zinc-200 bg-white px-6 py-12 text-center shadow-sm">
              <h1 className="text-xl font-semibold tracking-tight text-zinc-950">
                Course not found
              </h1>
              <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-zinc-600">
                This course may have been removed or is no longer available.
              </p>
              <Link
                href="/courses"
                className="mt-6 inline-flex items-center justify-center rounded-xl bg-yellow-400 px-5 py-3 text-sm font-semibold text-zinc-950 shadow-sm transition hover:bg-yellow-300"
              >
                Back to Courses
              </Link>
            </div>
          ) : (
            <article className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,1.65fr)_minmax(300px,1fr)] lg:items-start">
              <div className="space-y-6">
                <div className="overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm">
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-zinc-100">
                    {course.thumbnail ? (
                      <>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={course.thumbnail}
                          alt={course.title}
                          className="h-full w-full object-cover"
                        />
                      </>
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-yellow-300 via-yellow-100 to-zinc-100">
                        <span className="text-7xl font-bold tracking-tight text-zinc-900/60">
                          {course.title.charAt(0).toUpperCase()}
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                <section className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm sm:p-8">
                  <span className="inline-flex items-center gap-2 rounded-full border border-yellow-300 bg-yellow-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-yellow-700">
                    Course
                  </span>
                  <h1 className="mt-4 text-3xl font-semibold leading-tight tracking-tight text-zinc-950 sm:text-4xl">
                    {course.title}
                  </h1>
                  <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-zinc-500">
                    <span>Created {formatCourseDate(course.createdAt)}</span>
                    <span
                      className="hidden h-1 w-1 rounded-full bg-zinc-300 sm:inline-block"
                      aria-hidden="true"
                    />
                    <span>Updated {formatCourseDate(course.updatedAt)}</span>
                  </div>

                  <div className="mt-6 border-t border-zinc-100 pt-6">
                    <h2 className="text-lg font-semibold tracking-tight text-zinc-950">
                      About this course
                    </h2>
                    <p className="mt-3 whitespace-pre-line text-base leading-7 text-zinc-600">
                      {course.description}
                    </p>
                  </div>
                </section>
              </div>

              <aside className="space-y-5 lg:sticky lg:top-8">
                <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
                  <p className="text-sm font-medium text-zinc-500">
                    Course price
                  </p>
                  <p className="mt-1 text-4xl font-semibold tracking-tight text-zinc-950">
                    {formatCoursePrice(course.price)}
                  </p>

                  {user && user.role !== "STUDENT" ? (
                    <p className="mt-5 text-center text-xs text-zinc-500">
                      Enrollment is available to students only.
                    </p>
                  ) : existingEnrollment?.status === "ENROLLED" ? (
                    <div className="mt-5 flex flex-col items-center gap-2 rounded-xl border border-green-200 bg-green-50 p-4">
                      <p className="text-sm font-semibold text-green-800">
                        {justEnrolled
                          ? "Enrolled successfully!"
                          : "You are enrolled in this course"}
                      </p>
                      <p className="text-xs text-green-700">
                        You can now access this course from My Enrollments.
                      </p>
                      <Link
                        href="/my-enrollments"
                        className="mt-1 inline-flex items-center justify-center rounded-lg bg-green-700 px-3 py-2 text-xs font-semibold text-white transition hover:bg-green-800"
                      >
                        Go to My Enrollments
                      </Link>
                    </div>
                  ) : (
                    <>
                      {enrollError ? (
                        <div
                          role="alert"
                          className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                        >
                          <p>{enrollError}</p>
                          <Link
                            href="/my-enrollments"
                            className="mt-2 inline-block font-semibold text-red-800 underline underline-offset-2 hover:text-red-900"
                          >
                            View My Enrollments
                          </Link>
                        </div>
                      ) : null}

                      {isUserPending ||
                      (isStudent && isEnrollmentsPending) ? (
                        <button
                          type="button"
                          disabled
                          className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-yellow-400 px-5 py-3.5 text-sm font-semibold text-zinc-950 shadow-sm disabled:cursor-not-allowed disabled:opacity-70"
                        >
                          <span
                            className="h-4 w-4 animate-spin rounded-full border-2 border-zinc-700/30 border-t-zinc-900"
                            aria-hidden="true"
                          />
                          Checking enrollment...
                        </button>
                      ) : existingEnrollment ? (
                        <>
                          <p className="mt-5 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
                            Your enrollment is pending payment. Complete
                            checkout to activate it.
                          </p>
                          <button
                            type="button"
                            onClick={() =>
                              void handleCompletePayment(existingEnrollment.id)
                            }
                            disabled={isEnrolling}
                            className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-yellow-400 px-5 py-3.5 text-sm font-semibold text-zinc-950 shadow-sm transition hover:bg-yellow-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-yellow-400/40 disabled:cursor-not-allowed disabled:opacity-70"
                          >
                            {isEnrolling ? (
                              <>
                                <span
                                  className="h-4 w-4 animate-spin rounded-full border-2 border-zinc-700/30 border-t-zinc-900"
                                  aria-hidden="true"
                                />
                                Starting checkout...
                              </>
                            ) : (
                              "Complete Payment"
                            )}
                          </button>
                        </>
                      ) : (
                        <button
                          type="button"
                          onClick={() => void handleEnroll()}
                          disabled={isEnrolling}
                          className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-yellow-400 px-5 py-3.5 text-sm font-semibold text-zinc-950 shadow-sm transition hover:bg-yellow-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-yellow-400/40 disabled:cursor-not-allowed disabled:opacity-70"
                        >
                          {isEnrolling ? (
                            <>
                              <span
                                className="h-4 w-4 animate-spin rounded-full border-2 border-zinc-700/30 border-t-zinc-900"
                                aria-hidden="true"
                              />
                              Enrolling...
                            </>
                          ) : (
                            "Enroll Now"
                          )}
                        </button>
                      )}
                    </>
                  )}

                  <dl className="mt-6 space-y-3 border-t border-zinc-100 pt-5 text-sm">
                    <div className="flex items-center justify-between gap-3">
                      <dt className="text-zinc-500">Created</dt>
                      <dd className="font-medium text-zinc-800">
                        {formatCourseDate(course.createdAt)}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-3">
                      <dt className="text-zinc-500">Last updated</dt>
                      <dd className="font-medium text-zinc-800">
                        {formatCourseDate(course.updatedAt)}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-3">
                      <dt className="text-zinc-500">Course ID</dt>
                      <dd
                        className="max-w-[190px] truncate font-mono text-xs text-zinc-500"
                        title={course.id}
                      >
                        {course.id}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
                  <p className="text-xs font-semibold uppercase tracking-wider text-yellow-600">
                    Instructor
                  </p>
                  <div className="mt-4 flex items-center gap-3">
                    {course.instructor.avatar ? (
                      <>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={course.instructor.avatar}
                          alt=""
                          className="h-12 w-12 shrink-0 rounded-full object-cover"
                        />
                      </>
                    ) : (
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-yellow-100 text-base font-semibold text-yellow-700">
                        {course.instructor.name.charAt(0).toUpperCase()}
                      </span>
                    )}
                    <div className="min-w-0">
                      <p className="truncate font-semibold text-zinc-950">
                        {course.instructor.name}
                      </p>
                      <p className="text-sm text-zinc-500">Course instructor</p>
                    </div>
                  </div>
                </div>
              </aside>
            </article>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default function CourseDetailsPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-white text-zinc-900">
          <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
            <div className="h-4 w-32 animate-pulse rounded bg-zinc-100" />
            <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,1.65fr)_minmax(300px,1fr)]">
              <div className="space-y-6">
                <div className="aspect-[16/9] w-full animate-pulse rounded-3xl bg-zinc-200" />
                <div className="h-56 w-full animate-pulse rounded-2xl bg-zinc-100" />
              </div>
              <div className="h-72 animate-pulse rounded-2xl bg-zinc-100" />
            </div>
          </div>
        </div>
      }
    >
      <CourseDetailsContent />
    </Suspense>
  );
}
