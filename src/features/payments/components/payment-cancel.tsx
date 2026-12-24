"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ProtectedRoute } from "@/components/shared/protected-route";
import { getApiErrorMessage } from "@/lib/api-error";
import { useCreateCheckout } from "../hooks/use-create-checkout";
import {
  getPendingEnrollmentId,
  rememberPendingEnrollment,
} from "../pending-enrollment";
import { PaymentPageLayout } from "./payment-page-layout";

function PaymentCancelContent() {
  const router = useRouter();
  const checkoutMutation = useCreateCheckout();
  const [pendingEnrollmentId] = useState<string | null>(() =>
    getPendingEnrollmentId(),
  );
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isRedirecting, setIsRedirecting] = useState(false);

  const isPending = checkoutMutation.isPending || isRedirecting;

  async function handleRetryPayment() {
    if (isPending) {
      return;
    }

    setErrorMessage(null);

    if (!pendingEnrollmentId) {
      router.push("/my-enrollments");
      return;
    }

    setIsRedirecting(true);

    try {
      const checkout = await checkoutMutation.mutateAsync(pendingEnrollmentId);
      rememberPendingEnrollment(pendingEnrollmentId);
      window.location.assign(checkout.checkoutUrl);
    } catch (error) {
      setErrorMessage(
        getApiErrorMessage(
          error,
          "Unable to restart checkout. Please try again.",
        ),
      );
    } finally {
      setIsRedirecting(false);
    }
  }

  return (
    <PaymentPageLayout>
      <div className="rounded-2xl border border-zinc-200 bg-white p-8 text-center shadow-sm sm:p-10">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-amber-100 text-amber-700">
          <svg
            className="h-8 w-8"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </div>

        <h1 className="mt-5 text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl">
          Payment cancelled
        </h1>
        <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-zinc-600">
          Your payment was not completed, and no payment has been confirmed for
          this checkout. Your enrollment stays pending until payment succeeds.
        </p>

        {errorMessage ? (
          <div
            role="alert"
            className="mx-auto mt-5 max-w-md rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-left text-sm text-red-700"
          >
            {errorMessage}
          </div>
        ) : null}

        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={handleRetryPayment}
            disabled={isPending}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-yellow-400 px-5 py-3 text-sm font-semibold text-zinc-950 shadow-sm transition hover:bg-yellow-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-yellow-400/40 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isPending ? (
              <>
                <span
                  className="h-4 w-4 animate-spin rounded-full border-2 border-zinc-700/30 border-t-zinc-900"
                  aria-hidden="true"
                />
                Starting checkout...
              </>
            ) : (
              "Retry Payment"
            )}
          </button>
          <Link
            href="/courses"
            className="inline-flex items-center justify-center rounded-xl border border-zinc-300 bg-white px-5 py-3 text-sm font-medium text-zinc-700 transition hover:bg-zinc-50"
          >
            Back to Courses
          </Link>
        </div>

        <p className="mt-5 text-sm text-zinc-500">
          You can also{" "}
          <Link
            href="/my-enrollments"
            className="font-semibold text-yellow-700 underline-offset-2 transition hover:text-yellow-800 hover:underline"
          >
            view your enrollments
          </Link>{" "}
          to complete payment later.
        </p>
      </div>
    </PaymentPageLayout>
  );
}

export function PaymentCancel() {
  return (
    <ProtectedRoute role="STUDENT">
      <PaymentCancelContent />
    </ProtectedRoute>
  );
}
