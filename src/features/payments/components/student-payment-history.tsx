"use client";

import Link from "next/link";
import { DashboardShell } from "@/components/shared/dashboard-shell";
import { EnrollmentStatusBadge } from "@/features/enrollments/components/enrollment-status-badge";
import { getApiErrorMessage } from "@/lib/api-error";
import { formatAmount, formatDate } from "@/lib/format";
import { useMyPayments } from "../hooks/use-payment-history";
import { PaymentStatusBadge } from "./payment-status-badge";

export function StudentPaymentHistory() {
  const { data, isPending, isError, isFetching, error, refetch } =
    useMyPayments();

  return (
    <DashboardShell
      role="STUDENT"
      title="Payment History"
      description="Review the payments you have made for CourseHub courses. Payment status is confirmed by our server after Stripe verification."
    >
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-zinc-500">
          {data
            ? `${data.length} ${data.length === 1 ? "payment" : "payments"} recorded`
            : "Your payment records."}
        </p>
        <div className="flex flex-wrap gap-2">
          <Link
            href="/my-enrollments"
            className="inline-flex items-center justify-center rounded-xl border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-700 transition hover:bg-zinc-50"
          >
            My Enrollments
          </Link>
          <Link
            href="/courses"
            className="inline-flex items-center justify-center rounded-xl bg-yellow-400 px-4 py-2 text-sm font-semibold text-zinc-950 shadow-sm transition hover:bg-yellow-300"
          >
            Browse Courses
          </Link>
        </div>
      </div>

      {isPending ? (
        <div
          aria-label="Loading payment history"
          className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm"
        >
          <div className="hidden border-b border-zinc-200 bg-zinc-50 px-5 py-3.5 sm:block">
            <div className="h-3 w-52 animate-pulse rounded bg-zinc-200" />
          </div>
          <div className="divide-y divide-zinc-100">
            {Array.from({ length: 4 }).map((_, index) => (
              <div
                key={index}
                className="flex items-center justify-between gap-4 px-5 py-4"
              >
                <div className="flex items-center gap-3">
                  <div className="h-12 w-16 shrink-0 animate-pulse rounded-lg bg-zinc-200" />
                  <div className="space-y-2">
                    <div className="h-4 w-44 animate-pulse rounded bg-zinc-200" />
                    <div className="h-3 w-24 animate-pulse rounded bg-zinc-100" />
                  </div>
                </div>
                <div className="hidden h-8 w-28 animate-pulse rounded-lg bg-zinc-100 sm:block" />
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
            We could not load your payment history
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-zinc-600">
            {getApiErrorMessage(
              error,
              "Unable to load payments. Please try again.",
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
      ) : !data || data.length === 0 ? (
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
                d="M3 10h18M7 15h4m-4 4h10a2 2 0 002-2V7a2 2 0 00-2-2H6a2 2 0 00-2 2v10a2 2 0 002 2z"
              />
            </svg>
          </div>
          <h2 className="mt-4 text-lg font-semibold tracking-tight text-zinc-950">
            No payments yet
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-zinc-600">
            Payments for paid courses will appear here after you start a
            checkout. Free course enrollments do not require a payment.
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
          className={`overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm transition-opacity ${isFetching ? "opacity-60" : "opacity-100"}`}
        >
          <div className="overflow-x-auto">
            <table className="w-full min-w-[820px] text-left text-sm">
              <thead className="border-b border-zinc-200 bg-zinc-50 text-xs uppercase tracking-wider text-zinc-500">
                <tr>
                  <th scope="col" className="px-5 py-3.5 font-semibold">
                    Course
                  </th>
                  <th scope="col" className="px-5 py-3.5 font-semibold">
                    Amount
                  </th>
                  <th scope="col" className="px-5 py-3.5 font-semibold">
                    Payment Status
                  </th>
                  <th scope="col" className="px-5 py-3.5 font-semibold">
                    Enrollment
                  </th>
                  <th scope="col" className="px-5 py-3.5 font-semibold">
                    Date
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100">
                {data.map((payment) => (
                  <tr
                    key={payment.id}
                    className="align-middle transition hover:bg-zinc-50/70"
                  >
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="h-12 w-16 shrink-0 overflow-hidden rounded-lg bg-zinc-100">
                          {payment.enrollment.course.thumbnail ? (
                            <>
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img
                                src={payment.enrollment.course.thumbnail}
                                alt=""
                                loading="lazy"
                                className="h-full w-full object-cover"
                              />
                            </>
                          ) : (
                            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-yellow-300 via-yellow-100 to-zinc-100 text-base font-bold text-zinc-900/60">
                              {payment.enrollment.course.title
                                .charAt(0)
                                .toUpperCase()}
                            </div>
                          )}
                        </div>
                        <Link
                          href={`/courses/${payment.enrollment.course.id}`}
                          className="line-clamp-2 max-w-[250px] font-semibold text-zinc-950 transition hover:text-yellow-600"
                        >
                          {payment.enrollment.course.title}
                        </Link>
                      </div>
                    </td>
                    <td className="whitespace-nowrap px-5 py-4">
                      <p className="font-semibold text-zinc-900">
                        {formatAmount(payment.amount, payment.currency)}
                      </p>
                      <p className="mt-0.5 text-xs font-medium uppercase tracking-wide text-zinc-400">
                        {payment.currency}
                      </p>
                    </td>
                    <td className="whitespace-nowrap px-5 py-4">
                      <PaymentStatusBadge status={payment.status} />
                    </td>
                    <td className="whitespace-nowrap px-5 py-4">
                      <EnrollmentStatusBadge
                        status={payment.enrollment.status}
                      />
                    </td>
                    <td className="whitespace-nowrap px-5 py-4 text-zinc-500">
                      {formatDate(payment.createdAt)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </DashboardShell>
  );
}
