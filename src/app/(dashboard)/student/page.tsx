"use client";

import Link from "next/link";
import { DashboardShell } from "@/components/shared/dashboard-shell";
import { useCurrentUser } from "@/features/auth/hooks/use-current-user";
import { useMyEnrollments } from "@/features/enrollments/hooks/use-enrollments";
import { useMyPayments } from "@/features/payments/hooks/use-payment-history";

function StatCard({
  label,
  value,
  hint,
}: {
  label: string;
  value: string;
  hint: string;
}) {
  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
      <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
        {label}
      </p>
      <p className="mt-2 text-3xl font-semibold tracking-tight text-zinc-950">
        {value}
      </p>
      <p className="mt-1 text-sm text-zinc-600">{hint}</p>
    </div>
  );
}

export default function StudentDashboardPage() {
  const { data: user } = useCurrentUser();
  const isStudent = user?.role === "STUDENT";
  const {
    data: enrollments,
    isPending: isEnrollmentsPending,
    isError: isEnrollmentsError,
  } = useMyEnrollments({ enabled: isStudent });
  const { data: payments, isPending: isPaymentsPending } = useMyPayments({
    enabled: isStudent,
  });

  const enrolledCount = enrollments?.filter(
    (enrollment) => enrollment.status === "ENROLLED",
  ).length;
  const pendingCount = enrollments?.filter(
    (enrollment) => enrollment.status === "PENDING",
  ).length;

  const showEnrollmentStats = !isEnrollmentsPending && !isEnrollmentsError;
  const showPaymentStats = !isPaymentsPending;

  return (
    <DashboardShell
      role="STUDENT"
      title="Student Dashboard"
      description={
        user
          ? `Welcome back, ${user.name}. Keep track of your courses, enrollments, and payments in one place.`
          : "Keep track of your courses, enrollments, and payments in one place."
      }
    >
      <div className="grid gap-5 sm:grid-cols-3">
        <StatCard
          label="My Enrollments"
          value={
            showEnrollmentStats ? String(enrollments?.length ?? 0) : "—"
          }
          hint={
            showEnrollmentStats
              ? `${enrolledCount ?? 0} active, ${pendingCount ?? 0} pending`
              : isEnrollmentsError
                ? "Enrollment data is unavailable right now."
                : "Loading your enrollments..."
          }
        />
        <StatCard
          label="Active Courses"
          value={showEnrollmentStats ? String(enrolledCount ?? 0) : "—"}
          hint={
            showEnrollmentStats
              ? "Enrollments that are active and ready to learn from."
              : isEnrollmentsError
                ? "Enrollment data is unavailable right now."
                : "Loading your enrollments..."
          }
        />
        <StatCard
          label="Payments Recorded"
          value={showPaymentStats ? String(payments?.length ?? 0) : "—"}
          hint={
            showPaymentStats
              ? "Checkout attempts recorded for your paid courses."
              : "Loading your payment history..."
          }
        />
      </div>

      <div className="mt-6 grid gap-5 md:grid-cols-3">
        <section className="flex flex-col rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-yellow-100 text-yellow-700">
            <svg
              className="h-5 w-5"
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
            Browse Courses
          </h2>
          <p className="mt-2 flex-1 text-sm leading-6 text-zinc-600">
            Explore the catalog and find a free or paid course that fits your
            goals.
          </p>
          <Link
            href="/courses"
            className="mt-5 inline-flex items-center justify-center self-start rounded-xl bg-yellow-400 px-4 py-2.5 text-sm font-semibold text-zinc-950 shadow-sm transition hover:bg-yellow-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-yellow-400/40"
          >
            Browse Courses
          </Link>
        </section>

        <section className="flex flex-col rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-zinc-950 text-yellow-400">
            <svg
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25"
              />
            </svg>
          </div>
          <h2 className="mt-4 text-lg font-semibold tracking-tight text-zinc-950">
            My Enrollments
          </h2>
          <p className="mt-2 flex-1 text-sm leading-6 text-zinc-600">
            Check your enrollment status and complete payment for any pending
            paid courses.
          </p>
          <Link
            href="/my-enrollments"
            className="mt-5 inline-flex items-center justify-center self-start rounded-xl bg-zinc-950 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-yellow-400/40"
          >
            View My Enrollments
          </Link>
        </section>

        <section className="flex flex-col rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-yellow-400 text-zinc-950">
            <svg
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5z"
              />
            </svg>
          </div>
          <h2 className="mt-4 text-lg font-semibold tracking-tight text-zinc-950">
            Payment History
          </h2>
          <p className="mt-2 flex-1 text-sm leading-6 text-zinc-600">
            Review every checkout you have started and see which payments were
            verified by our server.
          </p>
          <Link
            href="/payments/history"
            className="mt-5 inline-flex items-center justify-center self-start rounded-xl border border-zinc-300 bg-white px-4 py-2.5 text-sm font-semibold text-zinc-800 transition hover:bg-zinc-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-yellow-400/40"
          >
            View Payment History
          </Link>
        </section>
      </div>

      <section className="mt-6 rounded-2xl border border-zinc-200 bg-white p-6 text-sm text-zinc-600 shadow-sm">
        <h2 className="text-base font-semibold text-zinc-950">
          How enrollment works
        </h2>
        <p className="mt-2 max-w-3xl leading-6">
          Free courses activate your enrollment immediately. For paid courses,
          your enrollment stays pending until Stripe checkout is completed and
          our server verifies the payment. Verified enrollments are marked as
          enrolled in My Enrollments.
        </p>
      </section>
    </DashboardShell>
  );
}
