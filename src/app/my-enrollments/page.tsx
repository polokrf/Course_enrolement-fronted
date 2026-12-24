"use client";

import Link from "next/link";
import { useState } from "react";
import { DashboardShell } from "@/components/shared/dashboard-shell";
import { StatusBadge } from "@/components/shared/status-badge";
import { formatCoursePrice } from "@/features/courses/format";
import { EnrollmentStatusBadge } from "@/features/enrollments/components/enrollment-status-badge";
import { useMyEnrollments } from "@/features/enrollments/hooks/use-enrollments";
import type { MyEnrollment } from "@/features/enrollments/types";
import { PaymentStatusBadge } from "@/features/payments/components/payment-status-badge";
import { useCreateCheckout } from "@/features/payments/hooks/use-create-checkout";
import { useMyPayments } from "@/features/payments/hooks/use-payment-history";
import { rememberPendingEnrollment } from "@/features/payments/pending-enrollment";
import type { Payment } from "@/features/payments/types";
import { getApiErrorMessage } from "@/lib/api-error";
import { formatAmount, formatDate } from "@/lib/format";

function getEnrollmentMessage(enrollment: MyEnrollment, payment?: Payment) {
  const isFreeCourse = enrollment.course.price === 0;

  if (enrollment.status === "ENROLLED") {
    if (payment?.status === "COMPLETED") {
      return `Payment of ${formatAmount(payment.amount, payment.currency)} was verified. Your enrollment is active.`;
    }

    if (isFreeCourse) {
      return "This is a free course. Your enrollment is active with no payment required.";
    }

    return "Your enrollment is active.";
  }

  if (payment?.status === "FAILED") {
    return "Your last payment attempt was not completed. You can retry checkout to activate this enrollment.";
  }

  if (payment) {
    return `A payment of ${formatAmount(payment.amount, payment.currency)} is pending. Complete checkout to activate your enrollment.`;
  }

  return "This enrollment is waiting for payment. Start checkout to activate it.";
}

export default function MyEnrollmentsPage() {
  const [processingEnrollmentId, setProcessingEnrollmentId] = useState<
    string | null
  >(null);
  const [checkoutError, setCheckoutError] = useState<string | null>(null);
  const checkoutMutation = useCreateCheckout();

  const {
    data: enrollments = [],
    isPending,
    isError,
    isFetching,
    error,
    refetch,
  } = useMyEnrollments();
  const { data: payments = [], isError: isPaymentsError } = useMyPayments();

  const latestPaymentByEnrollment = new Map<string, Payment>();

  for (const payment of payments) {
    const current = latestPaymentByEnrollment.get(payment.enrollmentId);

    if (
      !current ||
      new Date(payment.createdAt).getTime() >
        new Date(current.createdAt).getTime()
    ) {
      latestPaymentByEnrollment.set(payment.enrollmentId, payment);
    }
  }

  async function handleCompletePayment(enrollmentId: string) {
    if (processingEnrollmentId) {
      return;
    }

    setCheckoutError(null);
    setProcessingEnrollmentId(enrollmentId);

    try {
      const checkout = await checkoutMutation.mutateAsync(enrollmentId);
      rememberPendingEnrollment(enrollmentId);
      window.location.assign(checkout.checkoutUrl);
    } catch (checkoutRequestError) {
      setCheckoutError(
        getApiErrorMessage(
          checkoutRequestError,
          "Unable to start checkout. Please try again.",
        ),
      );
    } finally {
      setProcessingEnrollmentId(null);
    }
  }

  return (
    <DashboardShell
      role="STUDENT"
      title="My Enrollments"
      description="Track every course you have enrolled in, its status, and payment progress."
    >
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-zinc-500">
          {isPending
            ? "Loading your enrollments..."
            : isError
              ? "Your enrollments could not be loaded."
              : `${enrollments.length} ${
                  enrollments.length === 1 ? "enrollment" : "enrollments"
                }`}
        </p>
        <div className="flex flex-wrap gap-2">
          <Link
            href="/payments/history"
            className="inline-flex items-center justify-center rounded-xl border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-700 transition hover:bg-zinc-50"
          >
            Payment History
          </Link>
          <Link
            href="/courses"
            className="inline-flex items-center justify-center rounded-xl bg-yellow-400 px-4 py-2 text-sm font-semibold text-zinc-950 shadow-sm transition hover:bg-yellow-300"
          >
            Browse Courses
          </Link>
        </div>
      </div>

      {checkoutError ? (
        <div
          role="alert"
          className="mb-5 flex items-start justify-between gap-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          <span>{checkoutError}</span>
          <button
            type="button"
            onClick={() => setCheckoutError(null)}
            className="shrink-0 text-xs font-semibold uppercase tracking-wide text-red-600 hover:text-red-800"
          >
            Dismiss
          </button>
        </div>
      ) : null}

      {isPaymentsError ? (
        <div className="mb-5 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
          Payment statuses are temporarily unavailable. Your enrollments are
          still shown below.
        </div>
      ) : null}

      {isPending ? (
        <div className="space-y-5" aria-label="Loading enrollments">
          {Array.from({ length: 3 }).map((_, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm"
            >
              <div className="flex flex-col md:flex-row">
                <div className="h-44 w-full animate-pulse bg-zinc-200 md:h-auto md:w-56" />
                <div className="flex-1 space-y-3 p-5 sm:p-6">
                  <div className="h-6 w-2/3 animate-pulse rounded bg-zinc-200" />
                  <div className="h-4 w-40 animate-pulse rounded bg-zinc-100" />
                  <div className="flex gap-2">
                    <div className="h-6 w-20 animate-pulse rounded-full bg-zinc-100" />
                    <div className="h-6 w-20 animate-pulse rounded-full bg-zinc-100" />
                  </div>
                  <div className="h-4 w-full animate-pulse rounded bg-zinc-100" />
                  <div className="flex gap-2 border-t border-zinc-100 pt-4">
                    <div className="h-10 w-28 animate-pulse rounded-xl bg-zinc-100" />
                    <div className="h-10 w-36 animate-pulse rounded-xl bg-zinc-100" />
                  </div>
                </div>
              </div>
            </div>
          ))}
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
            We could not load your enrollments
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-zinc-600">
            {getApiErrorMessage(
              error,
              "Unable to load your enrollments. Please try again.",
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
            You have not enrolled in any courses yet. Browse the catalog to
            find a course and start learning.
          </p>
          <Link
            href="/courses"
            className="mt-6 inline-flex items-center justify-center rounded-xl bg-yellow-400 px-5 py-3 text-sm font-semibold text-zinc-950 shadow-sm transition hover:bg-yellow-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-yellow-400/40"
          >
            Browse Courses
          </Link>
        </div>
      ) : (
        <div
          className={`space-y-5 transition-opacity ${isFetching ? "opacity-60" : "opacity-100"}`}
        >
          {enrollments.map((enrollment) => {
            const payment = latestPaymentByEnrollment.get(enrollment.id);
            const isProcessing = processingEnrollmentId === enrollment.id;
            const anyProcessing = processingEnrollmentId !== null;

            return (
              <article
                key={enrollment.id}
                className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm"
              >
                <div className="flex flex-col md:flex-row">
                  <Link
                    href={`/courses/${enrollment.course.id}`}
                    className="relative block h-44 w-full shrink-0 overflow-hidden bg-zinc-100 md:h-auto md:w-56"
                  >
                    {enrollment.course.thumbnail ? (
                      <>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={enrollment.course.thumbnail}
                          alt=""
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />
                      </>
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-yellow-300 via-yellow-100 to-zinc-100">
                        <span className="text-5xl font-bold tracking-tight text-zinc-900/60">
                          {enrollment.course.title.charAt(0).toUpperCase()}
                        </span>
                      </div>
                    )}
                  </Link>

                  <div className="flex min-w-0 flex-1 flex-col p-5 sm:p-6">
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                      <div className="min-w-0">
                        <Link
                          href={`/courses/${enrollment.course.id}`}
                          className="text-lg font-semibold tracking-tight text-zinc-950 transition hover:text-yellow-600"
                        >
                          {enrollment.course.title}
                        </Link>
                        <p className="mt-1 text-sm text-zinc-500">
                          Enrollment date: {formatDate(enrollment.createdAt)}
                        </p>
                      </div>
                      <p className="shrink-0 text-lg font-semibold tracking-tight text-zinc-950">
                        {formatCoursePrice(enrollment.course.price)}
                      </p>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center gap-2">
                      <EnrollmentStatusBadge status={enrollment.status} />
                      {payment ? (
                        <PaymentStatusBadge status={payment.status} />
                      ) : enrollment.course.price === 0 ? (
                        <StatusBadge label="Free course" tone="green" />
                      ) : (
                        <StatusBadge label="Payment not started" tone="zinc" />
                      )}
                    </div>

                    <p className="mt-3 text-sm leading-6 text-zinc-600">
                      {getEnrollmentMessage(enrollment, payment)}
                    </p>

                    <div className="mt-4 flex flex-col gap-3 border-t border-zinc-100 pt-4 sm:flex-row sm:items-center sm:justify-between">
                      <div className="flex flex-wrap gap-2">
                        <Link
                          href={`/courses/${enrollment.course.id}`}
                          className="inline-flex items-center justify-center rounded-xl border border-zinc-300 bg-white px-4 py-2.5 text-sm font-medium text-zinc-700 transition hover:bg-zinc-50"
                        >
                          View Course
                        </Link>
                        {enrollment.status === "PENDING" ? (
                          <button
                            type="button"
                            onClick={() =>
                              handleCompletePayment(enrollment.id)
                            }
                            disabled={anyProcessing}
                            className="inline-flex items-center justify-center gap-2 rounded-xl bg-yellow-400 px-4 py-2.5 text-sm font-semibold text-zinc-950 shadow-sm transition hover:bg-yellow-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-yellow-400/40 disabled:cursor-not-allowed disabled:opacity-70"
                          >
                            {isProcessing ? (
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
                        ) : null}
                      </div>

                      {enrollment.status === "ENROLLED" ? (
                        <span className="inline-flex items-center gap-1.5 text-sm font-medium text-green-700">
                          <svg
                            className="h-4 w-4"
                            viewBox="0 0 20 20"
                            fill="currentColor"
                            aria-hidden="true"
                          >
                            <path
                              fillRule="evenodd"
                              d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z"
                              clipRule="evenodd"
                            />
                          </svg>
                          Enrollment active
                        </span>
                      ) : (
                        <span className="text-xs font-semibold uppercase tracking-wide text-amber-700">
                          Payment required
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </DashboardShell>
  );
}
