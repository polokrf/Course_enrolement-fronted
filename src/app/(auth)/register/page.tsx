"use client";

import { useForm } from "@tanstack/react-form";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { z } from "zod";
import { getAuthErrorMessage } from "@/features/auth/api";
import { useRegister } from "@/features/auth/hooks/use-register";
import { dashboardPathByRole } from "@/features/auth/types";

const registerSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name must be at most 100 characters"),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .pipe(z.email({ error: "Invalid email address" })),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .max(72, "Password must be at most 72 characters"),
});

const inputClassName =
  "w-full rounded-xl border bg-white px-4 py-3 text-sm text-zinc-900 placeholder:text-zinc-400 outline-none transition focus:border-yellow-400 focus:ring-4 focus:ring-yellow-400/20 disabled:cursor-not-allowed disabled:bg-zinc-100 disabled:text-zinc-500";

export default function RegisterPage() {
  const router = useRouter();
  const registerMutation = useRegister();
  const isBusy = registerMutation.isPending || registerMutation.isSuccess;

  const form = useForm({
    defaultValues: {
      name: "",
      email: "",
      password: "",
    },
    validators: {
      onChange: registerSchema,
    },
    onSubmit: async ({ value }) => {
      try {
        const user = await registerMutation.mutateAsync({
          name: value.name.trim(),
          email: value.email.trim().toLowerCase(),
          password: value.password,
        });

        // Keep the success message visible briefly before redirecting.
        await new Promise((resolve) => setTimeout(resolve, 900));

        router.replace(dashboardPathByRole[user.role]);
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
                Join CourseHub
              </span>
              <h2 className="mt-6 max-w-sm text-4xl font-semibold leading-tight tracking-tight">
                Your next skill{" "}
                <span className="text-yellow-400">starts here.</span>
              </h2>
              <p className="mt-4 max-w-sm text-base leading-7 text-zinc-400">
                Create a student account and explore practical courses built to
                help you grow.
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
              Create a student account in under a minute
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
              Enroll in courses that fit your goals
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
              Simple, secure checkout when you are ready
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
              Get started
            </p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl">
              Create your account
            </h1>
            <p className="mt-3 text-sm leading-6 text-zinc-600">
              Join CourseHub as a student and start exploring courses today.
            </p>
          </div>

          {registerMutation.isSuccess ? (
            <div
              role="status"
              className="mt-6 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800"
            >
              Account created successfully. Redirecting to your dashboard...
            </div>
          ) : null}

          {registerMutation.isError ? (
            <div
              role="alert"
              className="mt-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
            >
              {getAuthErrorMessage(registerMutation.error)}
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
            <form.Field name="name">
              {(field) => {
                const error = field.state.meta.errors[0];
                const showError = field.state.meta.isTouched && Boolean(error);

                return (
                  <div>
                    <label
                      htmlFor={field.name}
                      className="mb-2 block text-sm font-medium text-zinc-800"
                    >
                      Full name
                    </label>
                    <input
                      id={field.name}
                      name={field.name}
                      type="text"
                      autoComplete="name"
                      placeholder="Jane Doe"
                      value={field.state.value}
                      onChange={(event) =>
                        field.handleChange(event.target.value)
                      }
                      onBlur={field.handleBlur}
                      disabled={isBusy}
                      aria-invalid={showError}
                      aria-describedby={
                        showError ? "register-name-error" : undefined
                      }
                      className={`${inputClassName} ${
                        showError ? "border-red-400" : "border-zinc-300"
                      }`}
                    />
                    {showError && error ? (
                      <p
                        id="register-name-error"
                        className="mt-2 text-sm text-red-600"
                      >
                        {typeof error === "string" ? error : error.message}
                      </p>
                    ) : null}
                  </div>
                );
              }}
            </form.Field>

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
                      disabled={isBusy}
                      aria-invalid={showError}
                      aria-describedby={
                        showError ? "register-email-error" : undefined
                      }
                      className={`${inputClassName} ${
                        showError ? "border-red-400" : "border-zinc-300"
                      }`}
                    />
                    {showError && error ? (
                      <p
                        id="register-email-error"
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
                      autoComplete="new-password"
                      placeholder="Create a password"
                      value={field.state.value}
                      onChange={(event) =>
                        field.handleChange(event.target.value)
                      }
                      onBlur={field.handleBlur}
                      disabled={isBusy}
                      aria-invalid={showError}
                      aria-describedby={
                        showError ? "register-password-error" : undefined
                      }
                      className={`${inputClassName} ${
                        showError ? "border-red-400" : "border-zinc-300"
                      }`}
                    />
                    {showError && error ? (
                      <p
                        id="register-password-error"
                        className="mt-2 text-sm text-red-600"
                      >
                        {typeof error === "string" ? error : error.message}
                      </p>
                    ) : (
                      <p className="mt-2 text-sm text-zinc-500">
                        Use at least 8 characters.
                      </p>
                    )}
                  </div>
                );
              }}
            </form.Field>

            <button
              type="submit"
              disabled={isBusy}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-yellow-400 px-4 py-3 text-sm font-semibold text-zinc-950 shadow-sm transition hover:bg-yellow-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-yellow-400/40 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isBusy ? (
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
                  {registerMutation.isSuccess
                    ? "Account created"
                    : "Creating account..."}
                </>
              ) : (
                <>
                  Create account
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
            Already have an account?{" "}
            <Link
              href="/login"
              className="font-semibold text-zinc-950 underline decoration-yellow-400 decoration-2 underline-offset-4 transition hover:text-yellow-600"
            >
              Sign in
            </Link>
          </p>
        </main>
      </div>
    </div>
  );
}
