import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const GONE_ADMIN_PATHS = [
  "/admin",
  "/admin-login",
  "/admin-login.html",
  "/admin-dashboard",
  "/admin-dashboard.html",
];

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (
    GONE_ADMIN_PATHS.some(
      (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
    )
  ) {
    return new NextResponse(
      "410 Gone: The legacy admin panel has been permanently removed.",
      {
        status: 410,
        headers: {
          "Content-Type": "text/plain; charset=utf-8",
          "X-Robots-Tag": "noindex, nofollow",
        },
      }
    );
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/admin",
    "/admin/:path*",
    "/admin-login",
    "/admin-login.html",
    "/admin-dashboard",
    "/admin-dashboard.html",
  ],
};
