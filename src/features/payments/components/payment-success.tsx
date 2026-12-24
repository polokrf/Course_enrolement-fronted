"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect } from "react";
import { ProtectedRoute } from "@/components/shared/protected-route";
import { EnrollmentStatusBadge } from "@/features/enrollments/components/enrollment-status-badge";
import { getApiErrorMessage } from "@/lib/api-error";
import { formatAmount, formatDate } from "@/lib/format";
import { useVerifyPayment } from "../hooks/use-verify-payment";
import { clearPendingEnrollment } from "../pending-enrollment";
import { PaymentPageLayout } from "./payment-page-layout";
import { PaymentStatusBadge } from "./payment-status-badge";

function VerificationLoadingCard() {
  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-8 text-center shadow-sm sm:p-10">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-yellow-100">
        <span
          className="h-7 w-7 animate-spin rounded-full border-4 border-yellow-300 border-t-yellow-600"
          aria-hidden="true"
        />
      </div>
      <h1 className="mt-5 text-2xl font-semibold tracking-tight text-zinc-950">
        Verifying your payment...
      </h1>
      <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-zinc-600">
        Please wait while we confirm your payment securely with Stripe. This
        usually takes only a few seconds.
      </p>
    </div>
  );
}

function VerificationErrorCard({
  title,
  message,
  isRetrying,
  onRetry,
}: {
  title: string;
  message: string;
  isRetrying: boolean;
  onRetry: () => void;
}) {
  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-8 text-center shadow-sm sm:p-10">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-red-50 text-red-600">
        <svg
          className="h-7 w-7"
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
      <h1 className="mt-5 text-2xl font-semibold tracking-tight text-zinc-950">
        {title}
      </h1>
      <p
        role="alert"
        className="mx-auto mt-2 max-w-md text-sm leading-6 text-zinc-600"
      >
        {message}
      </p>
      <p className="mx-auto mt-3 max-w-md text-xs leading-5 text-zinc-500">
        Payments are only confirmed after our server verifies them with Stripe.
        If you completed payment, try verifying again.
      </p>
      <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
        <button
          type="button"
          onClick={onRetry}
          disabled={isRetrying}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-yellow-400 px-5 py-3 text-sm font-semibold text-zinc-950 shadow-sm transition hover:bg-yellow-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-yellow-400/40 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isRetrying ? "Verifying..." : "Try verification again"}
        </button>
        <Link
          href="/my-enrollments"
          className="inline-flex items-center justify-center rounded-xl border border-zinc-300 bg-white px-5 py-3 text-sm font-medium text-zinc-700 transition hover:bg-zinc-50"
        >
          Go to My Enrollments
        </Link>
      </div>
      <div className="mt-4 flex flex-wrap justify-center gap-x-5 gap-y-1 text-sm">
        <Link
          href="/payments/history"
          className="font-medium text-zinc-500 transition hover:text-zinc-900"
        >
          Payment History
        </Link>
        <Link
          href="/courses"
          className="font-medium text-zinc-500 transition hover:text-zinc-900"
        >
          Back to Courses
        </Link>
      </div>
    </div>
  );
}

function MissingSessionCard() {
  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-8 text-center shadow-sm sm:p-10">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-amber-100 text-amber-700">
        <svg
          className="h-7 w-7"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z"
          />
        </svg>
      </div>
      <h1 className="mt-5 text-2xl font-semibold tracking-tight text-zinc-950">
        Missing payment session
      </h1>
      <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-zinc-600">
        This page does not include a Stripe Checkout session ID, so there is no
        payment to verify. Open My Enrollments to check your enrollment status.
      </p>
      <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
        <Link
          href="/my-enrollments"
          className="inline-flex items-center justify-center rounded-xl bg-yellow-400 px-5 py-3 text-sm font-semibold text-zinc-950 shadow-sm transition hover:bg-yellow-300"
        >
          Go to My Enrollments
        </Link>
        <Link
          href="/courses"
          className="inline-flex items-center justify-center rounded-xl border border-zinc-300 bg-white px-5 py-3 text-sm font-medium text-zinc-700 transition hover:bg-zinc-50"
        >
          Back to Courses
        </Link>
      </div>
    </div>
  );
}

function PaymentSuccessContent() {
  const searchParams = useSearchParams();
  const sessionId =
    searchParams.get("session_id") ?? searchParams.get("sessionId");
  const verifyQuery = useVerifyPayment(sessionId);
  const payment = verifyQuery.data;
  const isConfirmed =
    payment?.status === "COMPLETED" &&
    payment.enrollment.status === "ENROLLED";

  useEffect(() => {
    if (isConfirmed) {
      clearPendingEnrollment();
    }
  }, [isConfirmed]);

  if (!sessionId) {
    return <MissingSessionCard />;
  }

  if (verifyQuery.isPending || (verifyQuery.isFetching && !payment)) {
    return <VerificationLoadingCard />;
  }

  if (verifyQuery.isError || !payment) {
    return (
      <VerificationErrorCard
        title="We could not confirm your payment"
        message={getApiErrorMessage(
          verifyQuery.error,
          "Unable to verify this payment. Please try again.",
        )}
        isRetrying={verifyQuery.isFetching}
        onRetry={() => {
          void verifyQuery.refetch();
        }}
      />
    );
  }

  if (!isConfirmed) {
    return (
      <VerificationErrorCard
        title="Payment not confirmed yet"
        message="Your payment has not been confirmed as completed. If you finished checkout, try verifying again."
        isRetrying={verifyQuery.isFetching}
        onRetry={() => {
          void verifyQuery.refetch();
        }}
      />
    );
  }

  const course = payment.enrollment.course;

  return (
    <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm">
      <div className="p-8 text-center sm:p-10">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-green-600">
          <svg
            className="h-8 w-8"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>
        <h1 className="mt-5 text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl">
          Payment confirmed
        </h1>
        <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-zinc-600">
          Your payment was verified with Stripe and your enrollment is now
          active. You are all set to start learning.
        </p>
      </div>

      <div className="border-t border-zinc-100 px-6 py-6 sm:px-8">
        <div className="flex flex-col gap-4 rounded-2xl border border-zinc-200 bg-zinc-50/70 p-4 sm:flex-row sm:items-center">
          <div className="h-28 w-full shrink-0 overflow-hidden rounded-xl bg-zinc-100 sm:h-16 sm:w-24">
            {course.thumbnail ? (
              <>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={course.thumbnail}
                  alt=""
                  className="h-full w-full object-cover"
                />
              </>
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-yellow-300 via-yellow-100 to-zinc-100 text-xl font-bold text-zinc-900/60">
                {course.title.charAt(0).toUpperCase()}
              </div>
            )}
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-semibold uppercase tracking-wider text-yellow-600">
              Course
            </p>
            <Link
              href={`/courses/${course.id}`}
              className="mt-1 block text-base font-semibold text-zinc-950 transition hover:text-yellow-600"
            >
              {course.title}
            </Link>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <EnrollmentStatusBadge status={payment.enrollment.status} />
              <PaymentStatusBadge status={payment.status} />
            </div>
          </div>
        </div>

        <dl className="mt-5 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-zinc-200 p-4">
            <dt className="text-xs font-medium uppercase tracking-wider text-zinc-500">
              Amount paid
            </dt>
            <dd className="mt-1 text-xl font-semibold tracking-tight text-zinc-950">
              {formatAmount(payment.amount, payment.currency)}
            </dd>
            <dd className="mt-0.5 text-xs uppercase tracking-wide text-zinc-400">
              {payment.currency}
            </dd>
          </div>

          <div className="rounded-xl border border-zinc-200 p-4">
            <dt className="text-xs font-medium uppercase tracking-wider text-zinc-500">
              Payment date
            </dt>
            <dd className="mt-1 text-sm font-medium text-zinc-900">
              {formatDate(payment.updatedAt)}
            </dd>
            <dd className="mt-0.5 text-xs text-zinc-500">
              Started {formatDate(payment.createdAt)}
            </dd>
          </div>

          <div className="rounded-xl border border-zinc-200 p-4 sm:col-span-2">
            <dt className="text-xs font-medium uppercase tracking-wider text-zinc-500">
              Payment reference
            </dt>
            <dd className="mt-1 break-all font-mono text-xs text-zinc-600">
              {payment.id}
            </dd>
          </div>
        </dl>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/my-enrollments"
            className="inline-flex flex-1 items-center justify-center rounded-xl bg-yellow-400 px-5 py-3 text-sm font-semibold text-zinc-950 shadow-sm transition hover:bg-yellow-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-yellow-400/40"
          >
            Go to My Enrollments
          </Link>
          <Link
            href={`/courses/${course.id}`}
            className="inline-flex flex-1 items-center justify-center rounded-xl border border-zinc-300 bg-white px-5 py-3 text-sm font-medium text-zinc-700 transition hover:bg-zinc-50"
          >
            View Course
          </Link>
        </div>

        <Link
          href="/payments/history"
          className="mt-4 block text-center text-sm font-medium text-zinc-500 transition hover:text-zinc-900"
        >
          View payment history
        </Link>
      </div>
    </div>
  );
}

export function PaymentSuccess() {
  return (
    <Suspense
      fallback={
        <PaymentPageLayout>
          <VerificationLoadingCard />
        </PaymentPageLayout>
      }
    >
      <ProtectedRoute role="STUDENT">
        <PaymentPageLayout>
          <PaymentSuccessContent />
        </PaymentPageLayout>
      </ProtectedRoute>
    </Suspense>
  );
}
