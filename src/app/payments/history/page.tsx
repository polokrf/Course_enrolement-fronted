"use client";

import { useCurrentUser } from "@/features/auth/hooks/use-current-user";
import { AdminPayments } from "@/features/payments/components/admin-payments";
import { StudentPaymentHistory } from "@/features/payments/components/student-payment-history";

export default function PaymentHistoryPage() {
  const { data: user, isPending } = useCurrentUser();

  if (isPending) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-50 px-4 text-zinc-900">
        <div className="flex items-center gap-3 rounded-2xl border border-zinc-200 bg-white px-5 py-4 text-sm font-medium text-zinc-600 shadow-sm">
          <span
            className="h-4 w-4 animate-spin rounded-full border-2 border-zinc-300 border-t-yellow-400"
            aria-hidden="true"
          />
          Checking your access...
        </div>
      </div>
    );
  }

  if (user?.role === "ADMIN") {
    return (
      <AdminPayments
        title="Payment History"
        description="Review all payments across CourseHub, including pending, completed, and failed transactions."
      />
    );
  }

  return <StudentPaymentHistory />;
}
