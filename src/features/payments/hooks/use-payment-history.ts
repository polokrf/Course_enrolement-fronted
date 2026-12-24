import { useQuery } from "@tanstack/react-query";
import { getAllPayments, getMyPayments } from "../api";
import type { GetPaymentsParams } from "../types";

export const paymentKeys = {
  all: ["payments"] as const,
  my: ["payments", "my"] as const,
  lists: ["payments", "list"] as const,
  list: (params: GetPaymentsParams = {}) =>
    ["payments", "list", params] as const,
};

export function useMyPayments(options: { enabled?: boolean } = {}) {
  return useQuery({
    queryKey: paymentKeys.my,
    queryFn: getMyPayments,
    enabled: options.enabled ?? true,
    retry: false,
  });
}

export function useAllPayments(params: GetPaymentsParams = {}) {
  return useQuery({
    queryKey: paymentKeys.list(params),
    queryFn: () => getAllPayments(params),
    retry: false,
  });
}
