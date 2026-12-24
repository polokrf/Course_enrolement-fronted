import type { EnrollmentStatus } from "@/features/enrollments/types";

export type PaymentStatus = "PENDING" | "COMPLETED" | "FAILED";

export type PaymentCourse = {
  id: string;
  title: string;
  thumbnail: string | null;
  price: number;
};

export type PaymentEnrollment = {
  id: string;
  status: EnrollmentStatus;
  courseId: string;
  course: PaymentCourse;
};

export type Payment = {
  id: string;
  enrollmentId: string;
  amount: string;
  currency: string;
  status: PaymentStatus;
  stripeSessionId: string;
  createdAt: string;
  updatedAt: string;
  enrollment: PaymentEnrollment;
};

export type PaymentStudent = {
  id: string;
  name: string;
  email: string;
  avatar: string | null;
};

export type AdminPaymentEnrollment = {
  id: string;
  status: EnrollmentStatus;
  studentId: string;
  courseId: string;
  student: PaymentStudent;
  course: PaymentCourse & {
    instructorId: string;
  };
};

export type AdminPayment = Omit<Payment, "enrollment"> & {
  enrollment: AdminPaymentEnrollment;
};

export type PaymentsPagination = {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
};

export type PaymentsListData = {
  payments: AdminPayment[];
  pagination: PaymentsPagination;
};

export type GetPaymentsParams = {
  page?: number;
  limit?: number;
};

export type CreateCheckoutResult = {
  checkoutUrl: string;
  sessionId: string;
  payment: Payment;
};

export type ApiResponse<T> = {
  success: boolean;
  message: string;
  data: T;
};
