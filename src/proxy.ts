import { auth } from "@/lib/auth";
import type { AppRole } from "@/lib/auth/modules/authorization/permissions";
import { NextRequest, NextResponse } from "next/server";

const AUTH_ONLY_PATHS = ["/auth/sign-in"];
const SESSION_COOKIE_NAME =
  process.env.NODE_ENV === "development"
    ? "better-auth.session_token"
    : "__Secure-better-auth.session_token";

const ROLE_PROTECTED: { prefix: string; requiredRole: AppRole }[] = [
  { prefix: "/team", requiredRole: "admin" },
  { prefix: "/settings", requiredRole: "admin" },
];

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const callbackUrl = `${pathname}${request.nextUrl.search}`;

  // Direct signup block for non-authenticated public users (redirect to sign-in)
  if (pathname.startsWith("/auth/sign-up")) {
    // Check if the request is from an admin. If not, redirect to sign-in.
    const sessionCookie = request.cookies.get(SESSION_COOKIE_NAME)?.value;
    if (!sessionCookie) {
      return NextResponse.redirect(new URL("/auth/sign-in", request.url));
    }
  }

  const isAuthOnly = AUTH_ONLY_PATHS.some((path) => pathname.startsWith(path));
  const sessionCookie = request.cookies.get(SESSION_COOKIE_NAME)?.value;

  if (!sessionCookie) {
    if (!isAuthOnly) {
      const url = request.nextUrl.clone();
      url.searchParams.set("callbackUrl", callbackUrl);
      url.pathname = "/auth/sign-in";
      return NextResponse.redirect(url);
    }

    return NextResponse.next();
  }

  try {
    const session = await auth.api.getSession({
      headers: request.headers,
    });

    if (!session?.session && !isAuthOnly) {
      const url = request.nextUrl.clone();
      url.searchParams.set("callbackUrl", callbackUrl);
      url.pathname = "/auth/sign-in";
      return NextResponse.redirect(url);
    }

    const sessionRole = (session?.user as { role?: string } | undefined)?.role || "viewer";
    const roleProtectedRoute = ROLE_PROTECTED.find((route) =>
      pathname.startsWith(route.prefix)
    );

    if (roleProtectedRoute && sessionRole !== roleProtectedRoute.requiredRole) {
      return NextResponse.redirect(new URL("/", request.url));
    }

    if (isAuthOnly && session?.session) {
      return NextResponse.redirect(new URL("/", request.url));
    }
  } catch (error) {
    console.error(error);
    if (!isAuthOnly) {
      const url = request.nextUrl.clone();
      url.searchParams.set("callbackUrl", callbackUrl);
      url.pathname = "/auth/sign-in";
      return NextResponse.redirect(url);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|.*\\..*).*)"],
};
