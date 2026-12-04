import { AGENT_LINK_HEADER, buildLlmsTxt } from "@/lib/agent/markdown";

export const dynamic = "force-static";

export async function GET() {
  return new Response(buildLlmsTxt(), {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
      "Access-Control-Allow-Origin": "*",
      Link: AGENT_LINK_HEADER,
      Vary: "Accept",
    },
  });
}
