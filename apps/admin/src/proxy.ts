import { NextResponse, type NextRequest } from "next/server";

const AUTH_ROUTES = [
  "/signin",
  "/callback",
  "/verify",
  "/reset",
  "/forgot",
  "/magic",
];

const PROTECTED_PREFIXES = ["/dashboard", "/org", "/account", "/cms"];

const isAuthRoute = (path: string) =>
  AUTH_ROUTES.some((r) => path === r || path.startsWith(r + "/"));

const isProtectedRoute = (path: string) =>
  PROTECTED_PREFIXES.some((r) => path === r || path.startsWith(r + "/"));

function hasSessionCookie(req: NextRequest): boolean {
  for (const { name } of req.cookies.getAll()) {
    const normalized = name.toLowerCase();
    if (normalized.includes("company") && normalized.includes("session")) {
      return true;
    }
  }
  return false;
}

export function proxy(req: NextRequest) {
  const { pathname, search } = req.nextUrl;

  if (pathname.startsWith("/_next") || pathname.includes(".")) {
    return NextResponse.next();
  }

  const loggedIn = hasSessionCookie(req);

  if (loggedIn && isAuthRoute(pathname)) {
    const nextParam = req.nextUrl.searchParams.get("next");
    const dest =
      nextParam && nextParam.startsWith("/") && !nextParam.startsWith("//")
        ? new URL(nextParam, req.nextUrl.origin)
        : new URL("/dashboard", req.nextUrl.origin);

    return NextResponse.redirect(dest);
  }

  if (!loggedIn && isProtectedRoute(pathname)) {
    const signin = new URL("/signin", req.nextUrl.origin);
    const next = pathname + search;
    signin.search = `?next=${encodeURIComponent(next)}`;
    return NextResponse.redirect(signin);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!.+\\.[\\w]+$|_next/|api/).*)"],
};
