import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { AGENT_LINK_HEADER } from "@/lib/agent/constants";

const GONE_ADMIN_PATHS = [
  "/admin",
  "/admin-login",
  "/admin-login.html",
  "/admin-dashboard",
  "/admin-dashboard.html",
];

function prefersMarkdown(acceptHeader: string | null): boolean {
  if (!acceptHeader) return false;
  const lower = acceptHeader.toLowerCase();
  if (!lower.includes("text/markdown")) return false;

  const parseQ = (mime: string): number => {
    const part = lower
      .split(",")
      .map((s) => s.trim())
      .find((s) => s.startsWith(mime));
    if (!part) return 0;
    const match = part.match(/;\s*q=([0-9.]+)/);
    return match ? Number(match[1]) : 1;
  };

  const mdQ = parseQ("text/markdown");
  const htmlQ = parseQ("text/html");
  return mdQ > 0 && mdQ >= htmlQ;
}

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

  if (
    (request.method === "GET" || request.method === "HEAD") &&
    prefersMarkdown(request.headers.get("accept"))
  ) {
    const rewriteUrl = new URL(
      `/api/markdown?path=${encodeURIComponent(pathname)}`,
      request.url
    );
    const mdRes = NextResponse.rewrite(rewriteUrl);
    mdRes.headers.set("Link", AGENT_LINK_HEADER);
    mdRes.headers.set("Vary", "Accept");
    return mdRes;
  }

  const response = NextResponse.next();
  if (request.method === "GET" || request.method === "HEAD") {
    response.headers.set("Link", AGENT_LINK_HEADER);
    response.headers.set("Vary", "Accept");
  }
  return response;
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|brand/|images/|concepts/|favicon\\.ico|robots\\.txt|sitemap\\.xml|llms\\.txt|\\.well-known/|.*\\.(?:png|jpg|jpeg|webp|svg|ico|css|js|txt|xml|json)$).*)",
  ],
};
