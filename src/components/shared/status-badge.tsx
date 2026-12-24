import type { ReactNode } from "react";

export type StatusTone = "green" | "amber" | "red" | "zinc" | "yellow";

const toneClasses: Record<StatusTone, string> = {
  green: "border-green-200 bg-green-50 text-green-700",
  amber: "border-amber-200 bg-amber-50 text-amber-800",
  red: "border-red-200 bg-red-50 text-red-700",
  zinc: "border-zinc-200 bg-zinc-100 text-zinc-700",
  yellow: "border-yellow-300 bg-yellow-50 text-yellow-800",
};

const dotClasses: Record<StatusTone, string> = {
  green: "bg-green-500",
  amber: "bg-amber-500",
  red: "bg-red-500",
  zinc: "bg-zinc-400",
  yellow: "bg-yellow-500",
};

type StatusBadgeProps = {
  label: ReactNode;
  tone?: StatusTone;
  title?: string;
};

export function StatusBadge({
  label,
  tone = "zinc",
  title,
}: StatusBadgeProps) {
  return (
    <span
      title={title}
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold ${toneClasses[tone]}`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${dotClasses[tone]}`}
        aria-hidden="true"
      />
      {label}
    </span>
  );
}
