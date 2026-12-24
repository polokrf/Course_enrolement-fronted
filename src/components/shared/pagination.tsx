"use client";

export type PaginationMeta = {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
};

type PaginationProps = {
  pagination: PaginationMeta;
  itemLabel: string;
  itemLabelPlural?: string;
  isFetching?: boolean;
  onPageChange: (page: number) => void;
};

export function Pagination({
  pagination,
  itemLabel,
  itemLabelPlural,
  isFetching = false,
  onPageChange,
}: PaginationProps) {
  if (pagination.total === 0) {
    return null;
  }

  const pluralLabel = itemLabelPlural ?? `${itemLabel}s`;
  const firstItem = (pagination.page - 1) * pagination.limit + 1;
  const lastItem = Math.min(
    pagination.page * pagination.limit,
    pagination.total,
  );

  return (
    <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-zinc-200 pt-6 sm:flex-row">
      <p className="text-sm text-zinc-500">
        Showing <span className="font-medium text-zinc-800">{firstItem}</span>{" "}
        to <span className="font-medium text-zinc-800">{lastItem}</span> of{" "}
        <span className="font-medium text-zinc-800">{pagination.total}</span>{" "}
        {pagination.total === 1 ? itemLabel : pluralLabel}
      </p>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => onPageChange(pagination.page - 1)}
          disabled={pagination.page <= 1 || isFetching}
          className="rounded-xl border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-700 transition hover:bg-zinc-50 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Previous
        </button>
        <span className="px-2 text-sm font-medium text-zinc-700">
          Page {pagination.page} of {pagination.totalPages}
        </span>
        <button
          type="button"
          onClick={() => onPageChange(pagination.page + 1)}
          disabled={pagination.page >= pagination.totalPages || isFetching}
          className="rounded-xl border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-700 transition hover:bg-zinc-50 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </div>
  );
}
