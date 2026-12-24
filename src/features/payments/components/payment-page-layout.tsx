import Link from "next/link";
import type { ReactNode } from "react";

export function PaymentPageLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-white text-zinc-900">
      <header className="border-b border-zinc-200 bg-white">
        <div className="mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6">
          <Link
            href="/"
            className="inline-flex items-center gap-3 text-lg font-semibold tracking-tight text-zinc-950"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-yellow-400 text-base font-bold text-zinc-950">
              C
            </span>
            CourseHub
          </Link>

          <Link
            href="/courses"
            className="rounded-xl px-3 py-2 text-sm font-medium text-zinc-700 transition hover:bg-zinc-100 hover:text-zinc-950 sm:px-4"
          >
            Browse courses
          </Link>
        </div>
      </header>

      <main className="flex flex-1 justify-center bg-zinc-50/80 px-4 py-10 sm:px-6 sm:py-16">
        <div className="w-full max-w-2xl">{children}</div>
      </main>
    </div>
  );
}
