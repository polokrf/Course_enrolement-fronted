import { api } from "@/lib/axios";
import type {
  ApiResponse,
  CreateCheckoutResult,
  GetPaymentsParams,
  Payment,
  PaymentsListData,
} from "./types";

export async function createCheckoutSession(
  enrollmentId: string,
): Promise<CreateCheckoutResult> {
  const response = await api.post<ApiResponse<CreateCheckoutResult>>(
    "/payments/checkout",
    { enrollmentId },
  );

  return response.data.data;
}

export async function verifyPayment(sessionId: string): Promise<Payment> {
  const response = await api.post<ApiResponse<{ payment: Payment }>>(
    "/payments/verify",
    { sessionId },
  );

  return response.data.data.payment;
}

export async function getMyPayments(): Promise<Payment[]> {
  const response = await api.get<ApiResponse<{ payments: Payment[] }>>(
    "/payments/my",
  );

  return response.data.data.payments;
}

export async function getAllPayments(
  params: GetPaymentsParams = {},
): Promise<PaymentsListData> {
  const response = await api.get<ApiResponse<PaymentsListData>>("/payments", {
    params,
  });

  return response.data.data;
}
