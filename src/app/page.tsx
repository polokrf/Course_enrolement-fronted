"use client";

import Link from "next/link";
import { Footer } from "@/components/shared/footer";
import { Navbar } from "@/components/shared/navbar";
import { useCurrentUser } from "@/features/auth/hooks/use-current-user";
import { dashboardPathByRole } from "@/features/auth/types";
import { FeaturedCourses } from "@/features/courses/components/featured-courses";

const features = [
  {
    title: "Courses from CourseHub instructors",
    description:
      "Browse the catalog, read full course descriptions, and meet the instructor before you enroll.",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 6.25v11.5M5.5 8.5A2.5 2.5 0 018 6h8a2.5 2.5 0 012.5 2.5v9A2.5 2.5 0 0116 20H8a2.5 2.5 0 01-2.5-2.5v-9z"
      />
    ),
  },
  {
    title: "Simple enrollment for every course",
    description:
      "Free courses activate your enrollment immediately. Paid courses stay pending until checkout is complete.",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
      />
    ),
  },
  {
    title: "Secure Stripe checkout",
    description:
      "Paid courses redirect to Stripe Checkout. Your enrollment is activated only after our server verifies the payment.",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5z"
      />
    ),
  },
  {
    title: "Role-based workspaces",
    description:
      "Students track enrollments and payments, instructors manage their courses, and admins oversee the catalog.",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z"
      />
    ),
  },
];

const steps = [
  {
    title: "Browse the catalog",
    description:
      "Explore courses and compare descriptions and prices. Free courses are clearly marked.",
  },
  {
    title: "Sign in or create an account",
    description:
      "Use your CourseHub account to enroll and access your student dashboard.",
  },
  {
    title: "Enroll and complete checkout",
    description:
      "Free courses enroll instantly. Paid courses redirect to secure Stripe Checkout.",
  },
  {
    title: "Get verified and start learning",
    description:
      "Once payment is verified by our server, your enrollment becomes active in My Enrollments.",
  },
];

const heroHighlights = [
  "Free courses enroll instantly",
  "Secure Stripe checkout for paid courses",
  "Verified payment status and history",
  "Role-based dashboards for every user",
];

const trustPoints = [
  "Free courses enroll instantly",
  "Secure Stripe checkout",
  "Role-based dashboards",
];

export default function Home() {
  const { data: user } = useCurrentUser();
  const dashboardHref = user ? dashboardPathByRole[user.role] : null;

  return (
    <div className="min-h-screen scroll-smooth bg-white text-zinc-900">
      <Navbar />

      <main>
        <section className="relative overflow-hidden border-b border-zinc-200 bg-white">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-yellow-300/30 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-32 left-1/4 h-72 w-72 rounded-full bg-yellow-200/30 blur-3xl"
          />

          <div className="relative mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:px-8 lg:py-24">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-yellow-300 bg-yellow-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-yellow-700">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-yellow-400"
                  aria-hidden="true"
                />
                Learning made simple
              </span>
              <h1 className="mt-5 max-w-2xl text-4xl font-semibold leading-[1.08] tracking-tight text-zinc-950 sm:text-5xl lg:text-6xl">
                Find a course that moves you{" "}
                <span className="text-yellow-500">forward.</span>
              </h1>
              <p className="mt-5 max-w-xl text-base leading-7 text-zinc-600 sm:text-lg">
                CourseHub brings practical courses, simple enrollment, and
                secure Stripe checkout together in one place. Browse the
                catalog, enroll with ease, and keep your learning organized.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/courses"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-yellow-400 px-6 py-3.5 text-sm font-semibold text-zinc-950 shadow-sm transition hover:bg-yellow-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-yellow-400/40"
                >
                  Browse Courses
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
                </Link>
                <Link
                  href={dashboardHref ?? "/register"}
                  className="inline-flex items-center justify-center rounded-xl border border-zinc-300 bg-white px-6 py-3.5 text-sm font-semibold text-zinc-800 transition hover:bg-zinc-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-yellow-400/40"
                >
                  {dashboardHref ? "Go to Dashboard" : "Create an Account"}
                </Link>
              </div>

              <ul className="mt-8 flex flex-col gap-2.5 text-sm text-zinc-600 sm:flex-row sm:flex-wrap sm:gap-x-6">
                {trustPoints.map((point) => (
                  <li key={point} className="flex items-center gap-2">
                    <svg
                      className="h-4 w-4 shrink-0 text-yellow-600"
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
                    {point}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl border border-zinc-800 bg-zinc-950 p-6 text-white shadow-2xl shadow-zinc-900/15 sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-yellow-400">
                    Student workspace
                  </p>
                  <h2 className="mt-2 text-2xl font-semibold tracking-tight">
                    Everything you need to keep learning
                  </h2>
                </div>
                <span
                  aria-hidden="true"
                  className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-yellow-400 text-lg font-bold text-zinc-950 sm:flex"
                >
                  C
                </span>
              </div>

              <ul className="mt-7 space-y-4 text-sm text-zinc-300">
                {heroHighlights.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span
                      className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-yellow-400"
                      aria-hidden="true"
                    />
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-8 rounded-2xl border border-zinc-800 bg-zinc-900/70 p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                  Built for every role
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {["Students", "Instructors", "Admins"].map((role) => (
                    <span
                      key={role}
                      className="rounded-full border border-zinc-700 bg-zinc-900 px-3 py-1 text-xs font-medium text-zinc-200"
                    >
                      {role}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          id="featured-courses"
          className="scroll-mt-24 border-b border-zinc-200 bg-zinc-50/80"
        >
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-2xl">
                <p className="text-sm font-semibold uppercase tracking-wider text-yellow-600">
                  Featured courses
                </p>
                <h2 className="mt-2 text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl">
                  Explore courses on CourseHub
                </h2>
                <p className="mt-3 text-base leading-7 text-zinc-600">
                  A live look at courses from the CourseHub catalog. Open any
                  listing to see full details, pricing, and enrollment options.
                </p>
              </div>
              <Link
                href="/courses"
                className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-zinc-800 transition hover:text-yellow-600"
              >
                View all courses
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
              </Link>
            </div>

            <FeaturedCourses />
          </div>
        </section>

        <section id="about" className="scroll-mt-24 bg-white">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-wider text-yellow-600">
                About CourseHub
              </p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl">
                A focused place to find, enroll, and keep learning
              </h2>
              <p className="mt-3 text-base leading-7 text-zinc-600">
                CourseHub is built around a clear course enrollment flow.
                Browse the catalog, enroll as a student, and track every step
                from your dashboard.
              </p>
            </div>

            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              {features.map((feature) => (
                <section
                  key={feature.title}
                  className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-yellow-300 hover:shadow-md"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-yellow-100 text-yellow-700">
                    <svg
                      className="h-5 w-5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      aria-hidden="true"
                    >
                      {feature.icon}
                    </svg>
                  </div>
                  <h3 className="mt-4 text-lg font-semibold tracking-tight text-zinc-950">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-zinc-600">
                    {feature.description}
                  </p>
                </section>
              ))}
            </div>
          </div>
        </section>

        <section
          id="how-it-works"
          className="scroll-mt-24 border-y border-zinc-200 bg-zinc-50/80"
        >
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-wider text-yellow-600">
                How it works
              </p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl">
                From browsing to enrolled in four simple steps
              </h2>
              <p className="mt-3 text-base leading-7 text-zinc-600">
                A clear path from finding the right course to confirming your
                enrollment.
              </p>
            </div>

            <ol className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {steps.map((step, index) => (
                <li
                  key={step.title}
                  className="flex h-full flex-col rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-zinc-950 text-sm font-bold text-yellow-400">
                    {index + 1}
                  </span>
                  <h3 className="mt-4 text-lg font-semibold tracking-tight text-zinc-950">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-zinc-600">
                    {step.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="bg-white">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
            <div className="relative overflow-hidden rounded-3xl bg-zinc-950 px-6 py-12 text-white shadow-xl shadow-zinc-900/10 sm:px-10 sm:py-14 lg:px-14">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-yellow-400/20 blur-3xl"
              />
              <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
                <div className="max-w-2xl">
                  <p className="text-xs font-semibold uppercase tracking-wider text-yellow-400">
                    Start your learning journey
                  </p>
                  <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                    Ready to find your next course?
                  </h2>
                  <p className="mt-3 text-sm leading-6 text-zinc-300 sm:text-base">
                    Browse the CourseHub catalog, enroll in free courses
                    instantly, or complete secure checkout for paid courses.{" "}
                    {dashboardHref
                      ? "Your dashboard is ready when you are."
                      : "Create a free student account to get started."}
                  </p>
                </div>
                <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
                  <Link
                    href="/courses"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-yellow-400 px-6 py-3.5 text-sm font-semibold text-zinc-950 shadow-sm transition hover:bg-yellow-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-yellow-400/40"
                  >
                    Explore Courses
                  </Link>
                  <Link
                    href={dashboardHref ?? "/register"}
                    className="inline-flex items-center justify-center rounded-xl border border-zinc-700 bg-zinc-900 px-6 py-3.5 text-sm font-semibold text-white transition hover:border-zinc-500 hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-yellow-400/40"
                  >
                    {dashboardHref ? "Open Dashboard" : "Get Started Free"}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
