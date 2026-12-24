"use client";

import Link from "next/link";
import { useState } from "react";
import { Pagination } from "@/components/shared/pagination";
import { DashboardShell } from "@/components/shared/dashboard-shell";
import { getApiErrorMessage } from "@/lib/api-error";
import { formatAmount, formatDate } from "@/lib/format";
import { useAllPayments } from "../hooks/use-payment-history";
import { PaymentStatusBadge } from "./payment-status-badge";

const PAGE_SIZE = 10;

type AdminPaymentsProps = {
  title: string;
  description: string;
};

export function AdminPayments({ title, description }: AdminPaymentsProps) {
  const [page, setPage] = useState(1);
  const { data, isPending, isError, isFetching, error, refetch } =
    useAllPayments({ page, limit: PAGE_SIZE });

  function handlePageChange(nextPage: number) {
    setPage(nextPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <DashboardShell role="ADMIN" title={title} description={description}>
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-zinc-500">
          {data && !isError
            ? `${data.pagination.total} ${
                data.pagination.total === 1 ? "payment" : "payments"
              } recorded`
            : "All payment records across CourseHub."}
        </p>
        <Link
          href="/admin/enrollments"
          className="inline-flex items-center justify-center rounded-xl border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-700 transition hover:bg-zinc-50"
        >
          View Enrollments
        </Link>
      </div>

      {isPending ? (
        <div
          aria-label="Loading payments"
          className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm"
        >
          <div className="hidden border-b border-zinc-200 bg-zinc-50 px-5 py-3.5 sm:block">
            <div className="h-3 w-64 animate-pulse rounded bg-zinc-200" />
          </div>
          <div className="divide-y divide-zinc-100">
            {Array.from({ length: 5 }).map((_, index) => (
              <div
                key={index}
                className="flex items-center justify-between gap-4 px-5 py-4"
              >
                <div className="flex items-center gap-3">
                  <div className="h-9 w-9 shrink-0 animate-pulse rounded-full bg-zinc-200" />
                  <div className="space-y-2">
                    <div className="h-4 w-36 animate-pulse rounded bg-zinc-200" />
                    <div className="h-3 w-44 animate-pulse rounded bg-zinc-100" />
                  </div>
                </div>
                <div className="hidden h-8 w-40 animate-pulse rounded-lg bg-zinc-100 md:block" />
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
            We could not load payments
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
      ) : !data || data.payments.length === 0 ? (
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
            Student payments for paid courses will appear here as soon as
            checkout sessions are created.
          </p>
        </div>
      ) : (
        <div
          className={`transition-opacity ${isFetching ? "opacity-60" : "opacity-100"}`}
        >
          <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[920px] text-left text-sm">
                <thead className="border-b border-zinc-200 bg-zinc-50 text-xs uppercase tracking-wider text-zinc-500">
                  <tr>
                    <th scope="col" className="px-5 py-3.5 font-semibold">
                      Student
                    </th>
                    <th scope="col" className="px-5 py-3.5 font-semibold">
                      Course
                    </th>
                    <th scope="col" className="px-5 py-3.5 font-semibold">
                      Amount
                    </th>
                    <th scope="col" className="px-5 py-3.5 font-semibold">
                      Status
                    </th>
                    <th scope="col" className="px-5 py-3.5 font-semibold">
                      Date
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100">
                  {data.payments.map((payment) => (
                    <tr
                      key={payment.id}
                      className="align-middle transition hover:bg-zinc-50/70"
                    >
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          {payment.enrollment.student.avatar ? (
                            <>
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img
                                src={payment.enrollment.student.avatar}
                                alt=""
                                loading="lazy"
                                className="h-9 w-9 shrink-0 rounded-full object-cover"
                              />
                            </>
                          ) : (
                            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-yellow-100 text-xs font-semibold text-yellow-700">
                              {payment.enrollment.student.name
                                .charAt(0)
                                .toUpperCase()}
                            </span>
                          )}
                          <div className="min-w-0">
                            <p className="font-semibold text-zinc-950">
                              {payment.enrollment.student.name}
                            </p>
                            <p className="mt-0.5 max-w-[200px] truncate text-xs text-zinc-500">
                              {payment.enrollment.student.email}
                            </p>
                          </div>
                        </div>
                      </td>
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
                            className="line-clamp-2 max-w-[220px] font-semibold text-zinc-950 transition hover:text-yellow-600"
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
                      <td className="whitespace-nowrap px-5 py-4 text-zinc-500">
                        {formatDate(payment.createdAt)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <Pagination
            pagination={data.pagination}
            itemLabel="payment"
            isFetching={isFetching}
            onPageChange={handlePageChange}
          />
        </div>
      )}
    </DashboardShell>
  );
}
