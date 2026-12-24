import {
  StatusBadge,
  type StatusTone,
} from "@/components/shared/status-badge";
import type { PaymentStatus } from "../types";

const statusConfig: Record<
  PaymentStatus,
  { label: string; tone: StatusTone }
> = {
  PENDING: { label: "Pending", tone: "amber" },
  COMPLETED: { label: "Completed", tone: "green" },
  FAILED: { label: "Failed", tone: "red" },
};

export function PaymentStatusBadge({ status }: { status: PaymentStatus }) {
  const config = statusConfig[status] ?? { label: status, tone: "zinc" };

  return (
    <StatusBadge label={config.label} tone={config.tone} title={status} />
  );
}
