import { AdminPayments } from "@/features/payments/components/admin-payments";

export default function AdminPaymentsPage() {
  return (
    <AdminPayments
      title="Payment Management"
      description="Review every student payment on CourseHub, including pending, completed, and failed transactions."
    />
  );
}
