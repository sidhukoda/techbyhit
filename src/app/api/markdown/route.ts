import type { NextRequest } from "next/server";
import { AGENT_LINK_HEADER, buildMarkdownForPath } from "@/lib/agent/markdown";

export async function GET(request: NextRequest) {
  const path = request.nextUrl.searchParams.get("path") || "/";
  const markdown = buildMarkdownForPath(path);

  return new Response(markdown, {
    status: 200,
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=300, stale-while-revalidate=3600",
      "Access-Control-Allow-Origin": "*",
      Link: AGENT_LINK_HEADER,
      Vary: "Accept",
    },
  });
}
