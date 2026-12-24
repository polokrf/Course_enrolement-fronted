import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createCheckoutSession } from "../api";
import { paymentKeys } from "./use-payment-history";

export function useCreateCheckout() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (enrollmentId: string) =>
      createCheckoutSession(enrollmentId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: paymentKeys.all });
    },
  });
}
