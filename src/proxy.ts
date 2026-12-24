import { NextResponse, type NextRequest } from "next/server";

// Keep in sync with AUTH_COOKIE_NAME in the backend auth module. The cookie is
// HTTP-only, so only the server-side proxy can read it; client JavaScript never
// receives the token.
const ACCESS_TOKEN_COOKIE = "accessToken";

const PROTECTED_ROUTE_PREFIXES = [
  "/admin",
  "/instructor",
  "/student",
  "/my-enrollments",
  "/payments/history",
] as const;

function isProtectedPath(pathname: string) {
  return PROTECTED_ROUTE_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );
}

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  if (!isProtectedPath(pathname)) {
    return NextResponse.next();
  }

  const accessToken = request.cookies.get(ACCESS_TOKEN_COOKIE)?.value;

  if (!accessToken) {
    const loginUrl = request.nextUrl.clone();
    loginUrl.pathname = "/login";
    loginUrl.search = "";
    loginUrl.searchParams.set("redirect", `${pathname}${search}`);

    return NextResponse.redirect(loginUrl);
  }

  // The cookie may be expired, invalid, or belong to a blocked user. The
  // existing ProtectedRoute + backend /auth/me flow verifies the session and
  // role before protected content is shown, so this proxy only checks presence.
  return NextResponse.next();
}

export const config = {
  matcher: [
    "/admin/:path*",
    "/instructor/:path*",
    "/student/:path*",
    "/my-enrollments/:path*",
    "/payments/history",
    "/payments/history/:path*",
  ],
};
