import {
  StatusBadge,
  type StatusTone,
} from "@/components/shared/status-badge";
import type { EnrollmentStatus } from "../types";

const statusConfig: Record<
  EnrollmentStatus,
  { label: string; tone: StatusTone }
> = {
  ENROLLED: { label: "Enrolled", tone: "green" },
  PENDING: { label: "Pending", tone: "amber" },
};

export function EnrollmentStatusBadge({
  status,
}: {
  status: EnrollmentStatus;
}) {
  const config = statusConfig[status] ?? { label: status, tone: "zinc" };

  return (
    <StatusBadge label={config.label} tone={config.tone} title={status} />
  );
}
