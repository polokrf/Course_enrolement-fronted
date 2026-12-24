"use client";

import Link from "next/link";
import { formatDate } from "@/lib/format";
import type { Enrollment } from "../types";
import { EnrollmentStatusBadge } from "./enrollment-status-badge";

export function EnrollmentsTableSkeleton({ rows = 5 }: { rows?: number }) {
  return (
    <div
      aria-label="Loading enrollments"
      className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm"
    >
      <div className="hidden border-b border-zinc-200 bg-zinc-50 px-5 py-3.5 sm:block">
        <div className="h-3 w-56 animate-pulse rounded bg-zinc-200" />
      </div>
      <div className="divide-y divide-zinc-100">
        {Array.from({ length: rows }).map((_, index) => (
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
            <div className="hidden h-8 w-52 animate-pulse rounded-lg bg-zinc-100 md:block" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function EnrollmentsTable({
  enrollments,
}: {
  enrollments: Enrollment[];
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[820px] text-left text-sm">
          <thead className="border-b border-zinc-200 bg-zinc-50 text-xs uppercase tracking-wider text-zinc-500">
            <tr>
              <th scope="col" className="px-5 py-3.5 font-semibold">
                Student
              </th>
              <th scope="col" className="px-5 py-3.5 font-semibold">
                Course
              </th>
              <th scope="col" className="px-5 py-3.5 font-semibold">
                Status
              </th>
              <th scope="col" className="px-5 py-3.5 font-semibold">
                Enrollment Date
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-100">
            {enrollments.map((enrollment) => (
              <tr
                key={enrollment.id}
                className="align-middle transition hover:bg-zinc-50/70"
              >
                <td className="px-5 py-4">
                  <div className="flex items-center gap-3">
                    {enrollment.student.avatar ? (
                      <>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={enrollment.student.avatar}
                          alt=""
                          loading="lazy"
                          className="h-9 w-9 shrink-0 rounded-full object-cover"
                        />
                      </>
                    ) : (
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-yellow-100 text-xs font-semibold text-yellow-700">
                        {enrollment.student.name.charAt(0).toUpperCase()}
                      </span>
                    )}
                    <div className="min-w-0">
                      <p className="font-semibold text-zinc-950">
                        {enrollment.student.name}
                      </p>
                      <p className="mt-0.5 max-w-[220px] truncate text-xs text-zinc-500">
                        {enrollment.student.email}
                      </p>
                    </div>
                  </div>
                </td>
                <td className="px-5 py-4">
                  <div className="flex items-center gap-3">
                    <div className="h-12 w-16 shrink-0 overflow-hidden rounded-lg bg-zinc-100">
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
                        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-yellow-300 via-yellow-100 to-zinc-100 text-base font-bold text-zinc-900/60">
                          {enrollment.course.title.charAt(0).toUpperCase()}
                        </div>
                      )}
                    </div>
                    <Link
                      href={`/courses/${enrollment.course.id}`}
                      className="line-clamp-2 max-w-[240px] font-semibold text-zinc-950 transition hover:text-yellow-600"
                    >
                      {enrollment.course.title}
                    </Link>
                  </div>
                </td>
                <td className="whitespace-nowrap px-5 py-4">
                  <EnrollmentStatusBadge status={enrollment.status} />
                </td>
                <td className="whitespace-nowrap px-5 py-4 text-zinc-500">
                  {formatDate(enrollment.createdAt)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
