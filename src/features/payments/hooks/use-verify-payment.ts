import { useQuery, useQueryClient } from "@tanstack/react-query";
import { enrollmentKeys } from "@/features/enrollments/hooks/use-enrollments";
import { verifyPayment } from "../api";
import { paymentKeys } from "./use-payment-history";

export function useVerifyPayment(sessionId: string | null) {
  const queryClient = useQueryClient();

  return useQuery({
    queryKey: ["payment-verification", sessionId],
    queryFn: async () => {
      if (!sessionId) {
        throw new Error("Missing Stripe session ID");
      }

      const payment = await verifyPayment(sessionId);

      // Refresh enrollment and payment lists so verified status shows everywhere.
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: enrollmentKeys.all }),
        queryClient.invalidateQueries({ queryKey: paymentKeys.all }),
      ]);

      return payment;
    },
    enabled: Boolean(sessionId),
    retry: false,
    refetchOnWindowFocus: false,
  });
}
