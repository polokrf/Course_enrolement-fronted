"use client";

import { useForm } from "@tanstack/react-form";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { z } from "zod";
import { getAuthErrorMessage } from "@/features/auth/api";
import { useLogin } from "@/features/auth/hooks/use-login";
import { dashboardPathByRole } from "@/features/auth/types";

const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .toLowerCase()
    .pipe(z.email({ error: "Invalid email address" })),
  password: z.string().min(1, "Password is required"),
});

const inputClassName =
  "w-full rounded-xl border bg-white px-4 py-3 text-sm text-zinc-900 placeholder:text-zinc-400 outline-none transition focus:border-yellow-400 focus:ring-4 focus:ring-yellow-400/20 disabled:cursor-not-allowed disabled:bg-zinc-100 disabled:text-zinc-500";

export default function LoginPage() {
  const router = useRouter();
  const loginMutation = useLogin();

  const form = useForm({
    defaultValues: {
      email: "",
      password: "",
    },
    validators: {
      onChange: loginSchema,
    },
    onSubmit: async ({ value }) => {
      try {
        const user = await loginMutation.mutateAsync({
          email: value.email.trim().toLowerCase(),
          password: value.password,
        });

        const requestedPath = new URLSearchParams(window.location.search).get(
          "redirect",
        );
        const redirectPath =
          requestedPath &&
          requestedPath.startsWith("/") &&
          !requestedPath.startsWith("//") &&
          requestedPath !== "/login" &&
          requestedPath !== "/register"
            ? requestedPath
            : null;

        router.replace(redirectPath ?? dashboardPathByRole[user.role]);
      } catch {
        // The mutation error is rendered in the alert below.
      }
    },
  });

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-zinc-50 px-4 py-8 text-zinc-900 sm:px-6 lg:px-8">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-yellow-300/30 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-yellow-300/20 blur-3xl"
      />

      <div className="relative grid w-full max-w-5xl overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-xl shadow-zinc-900/5 lg:grid-cols-[1.05fr_1fr]">
        <aside className="relative hidden flex-col justify-between overflow-hidden bg-zinc-950 p-10 text-white lg:flex">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-yellow-400/20 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-yellow-400/10 blur-3xl"
          />

          <div className="relative">
            <Link
              href="/"
              className="inline-flex items-center gap-3 text-lg font-semibold tracking-tight"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-yellow-400 text-lg font-bold text-zinc-950">
                C
              </span>
              CourseHub
            </Link>

            <div className="mt-16">
              <span className="inline-flex items-center gap-2 rounded-full border border-yellow-400/30 bg-yellow-400/10 px-3 py-1 text-xs font-medium uppercase tracking-wider text-yellow-300">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-yellow-400"
                  aria-hidden="true"
                />
                Welcome back
              </span>
              <h2 className="mt-6 max-w-sm text-4xl font-semibold leading-tight tracking-tight">
                Keep learning. Keep{" "}
                <span className="text-yellow-400">moving forward.</span>
              </h2>
              <p className="mt-4 max-w-sm text-base leading-7 text-zinc-400">
                Sign in to pick up where you left off and manage your courses in
                one simple place.
              </p>
            </div>
          </div>

          <ul className="relative mt-16 space-y-4 text-sm text-zinc-300">
            <li className="flex items-start gap-3">
              <svg
                className="mt-0.5 h-5 w-5 shrink-0 text-yellow-400"
                viewBox="0 0 20 20"
                fill="currentColor"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                  clipRule="evenodd"
                />
              </svg>
              Access your courses and enrollments
            </li>
            <li className="flex items-start gap-3">
              <svg
                className="mt-0.5 h-5 w-5 shrink-0 text-yellow-400"
                viewBox="0 0 20 20"
                fill="currentColor"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                  clipRule="evenodd"
                />
              </svg>
              Track payments and learning progress
            </li>
            <li className="flex items-start gap-3">
              <svg
                className="mt-0.5 h-5 w-5 shrink-0 text-yellow-400"
                viewBox="0 0 20 20"
                fill="currentColor"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                  clipRule="evenodd"
                />
              </svg>
              Secure, cookie-based sign in
            </li>
          </ul>

          <p className="relative mt-10 text-xs text-zinc-500">
            © 2026 CourseHub. Learning made simple.
          </p>
        </aside>

        <main className="flex flex-col justify-center p-6 sm:p-10 lg:p-12">
          <Link
            href="/"
            className="mb-8 inline-flex items-center gap-3 text-lg font-semibold tracking-tight text-zinc-950 lg:hidden"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-yellow-400 text-base font-bold text-zinc-950">
              C
            </span>
            CourseHub
          </Link>

          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-yellow-600">
              Welcome back
            </p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl">
              Sign in to your account
            </h1>
            <p className="mt-3 text-sm leading-6 text-zinc-600">
              Enter your email and password to continue to your dashboard.
            </p>
          </div>

          {loginMutation.isError ? (
            <div
              role="alert"
              className="mt-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
            >
              {getAuthErrorMessage(loginMutation.error)}
            </div>
          ) : null}

          <form
            noValidate
            className="mt-8 space-y-5"
            onSubmit={(event) => {
              event.preventDefault();
              event.stopPropagation();
              form.handleSubmit();
            }}
          >
            <form.Field name="email">
              {(field) => {
                const error = field.state.meta.errors[0];
                const showError = field.state.meta.isTouched && Boolean(error);

                return (
                  <div>
                    <label
                      htmlFor={field.name}
                      className="mb-2 block text-sm font-medium text-zinc-800"
                    >
                      Email address
                    </label>
                    <input
                      id={field.name}
                      name={field.name}
                      type="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                      value={field.state.value}
                      onChange={(event) =>
                        field.handleChange(event.target.value)
                      }
                      onBlur={field.handleBlur}
                      disabled={loginMutation.isPending}
                      aria-invalid={showError}
                      aria-describedby={
                        showError ? "login-email-error" : undefined
                      }
                      className={`${inputClassName} ${
                        showError ? "border-red-400" : "border-zinc-300"
                      }`}
                    />
                    {showError && error ? (
                      <p
                        id="login-email-error"
                        className="mt-2 text-sm text-red-600"
                      >
                        {typeof error === "string" ? error : error.message}
                      </p>
                    ) : null}
                  </div>
                );
              }}
            </form.Field>

            <form.Field name="password">
              {(field) => {
                const error = field.state.meta.errors[0];
                const showError = field.state.meta.isTouched && Boolean(error);

                return (
                  <div>
                    <label
                      htmlFor={field.name}
                      className="mb-2 block text-sm font-medium text-zinc-800"
                    >
                      Password
                    </label>
                    <input
                      id={field.name}
                      name={field.name}
                      type="password"
                      autoComplete="current-password"
                      placeholder="Enter your password"
                      value={field.state.value}
                      onChange={(event) =>
                        field.handleChange(event.target.value)
                      }
                      onBlur={field.handleBlur}
                      disabled={loginMutation.isPending}
                      aria-invalid={showError}
                      aria-describedby={
                        showError ? "login-password-error" : undefined
                      }
                      className={`${inputClassName} ${
                        showError ? "border-red-400" : "border-zinc-300"
                      }`}
                    />
                    {showError && error ? (
                      <p
                        id="login-password-error"
                        className="mt-2 text-sm text-red-600"
                      >
                        {typeof error === "string" ? error : error.message}
                      </p>
                    ) : null}
                  </div>
                );
              }}
            </form.Field>

            <button
              type="submit"
              disabled={loginMutation.isPending}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-yellow-400 px-4 py-3 text-sm font-semibold text-zinc-950 shadow-sm transition hover:bg-yellow-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-yellow-400/40 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {loginMutation.isPending ? (
                <>
                  <svg
                    className="h-4 w-4 animate-spin"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                    />
                  </svg>
                  Signing in...
                </>
              ) : (
                <>
                  Sign in
                  <svg
                    className="h-4 w-4"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fillRule="evenodd"
                      d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z"
                      clipRule="evenodd"
                    />
                  </svg>
                </>
              )}
            </button>
          </form>

          <p className="mt-8 text-center text-sm text-zinc-600">
            New to CourseHub?{" "}
            <Link
              href="/register"
              className="font-semibold text-zinc-950 underline decoration-yellow-400 decoration-2 underline-offset-4 transition hover:text-yellow-600"
            >
              Create an account
            </Link>
          </p>
        </main>
      </div>
    </div>
  );
}
