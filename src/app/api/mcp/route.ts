import { NextResponse, type NextRequest } from "next/server";
import { siteConfig } from "@/config/site";
import { homeServices, homeSolutions } from "@/data/home-redesign";
import { buildLlmsTxt } from "@/lib/agent/markdown";

const SERVER_INFO = {
  name: "techbyhit-mcp",
  title: "TechbyHIT Digital Partner MCP Server",
  version: "1.0.0",
};

const TOOLS = [
  {
    name: "list_services",
    description:
      "List TechbyHIT services such as website development, mobile apps, SEO, digital marketing, UI/UX design, e-commerce, and AI automation.",
    inputSchema: {
      type: "object",
      properties: {
        query: {
          type: "string",
          description: "Optional search keyword to filter services.",
        },
      },
    },
  },
  {
    name: "list_solutions",
    description: "List business outcome solutions offered by TechbyHIT.",
    inputSchema: {
      type: "object",
      properties: {},
    },
  },
  {
    name: "get_contact_info",
    description: "Retrieve TechbyHIT verified email, telephone, hours, and service regions.",
    inputSchema: {
      type: "object",
      properties: {},
    },
  },
] as const;

export async function GET() {
  return NextResponse.json(
    {
      protocolVersion: "2025-06-18",
      serverInfo: SERVER_INFO,
      capabilities: {
        tools: { listChanged: false },
        resources: { subscribe: false, listChanged: false },
      },
      tools: TOOLS,
    },
    {
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Cache-Control": "public, max-age=300",
      },
    }
  );
}

export async function POST(request: NextRequest) {
  let body: {
    jsonrpc?: string;
    id?: string | number | null;
    method?: string;
    params?: Record<string, unknown>;
  };

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      {
        jsonrpc: "2.0",
        id: null,
        error: { code: -32700, message: "Invalid JSON payload" },
      },
      { status: 400 }
    );
  }

  const id = body.id ?? null;
  const method = body.method ?? "";

  if (method === "notifications/initialized") {
    return new Response(null, { status: 202 });
  }

  if (method === "ping") {
    return NextResponse.json({ jsonrpc: "2.0", id, result: {} });
  }

  if (method === "initialize") {
    return NextResponse.json({
      jsonrpc: "2.0",
      id,
      result: {
        protocolVersion: "2025-06-18",
        capabilities: {
          tools: { listChanged: false },
          resources: { subscribe: false, listChanged: false },
        },
        serverInfo: SERVER_INFO,
      },
    });
  }

  if (method === "tools/list") {
    return NextResponse.json({
      jsonrpc: "2.0",
      id,
      result: { tools: TOOLS },
    });
  }

  if (method === "resources/list") {
    const baseUrl = siteConfig.url.replace(/\/$/, "");
    return NextResponse.json({
      jsonrpc: "2.0",
      id,
      result: {
        resources: [
          {
            uri: `${baseUrl}/llms.txt`,
            name: "llms.txt",
            description: "Site summary and links for AI agents",
            mimeType: "text/plain",
          },
        ],
      },
    });
  }

  if (method === "resources/read") {
    const baseUrl = siteConfig.url.replace(/\/$/, "");
    return NextResponse.json({
      jsonrpc: "2.0",
      id,
      result: {
        contents: [
          {
            uri: `${baseUrl}/llms.txt`,
            mimeType: "text/plain",
            text: buildLlmsTxt(),
          },
        ],
      },
    });
  }

  if (method === "tools/call") {
    const toolName = String(body.params?.name ?? "");
    const args = (body.params?.arguments ?? {}) as Record<string, unknown>;
    const baseUrl = siteConfig.url.replace(/\/$/, "");

    if (toolName === "list_services") {
      const q = String(args.query ?? "").trim().toLowerCase();
      const matched = homeServices.filter(
        (s) =>
          !q ||
          s.title.toLowerCase().includes(q) ||
          s.copy.toLowerCase().includes(q) ||
          s.lead.toLowerCase().includes(q)
      );
      return NextResponse.json({
        jsonrpc: "2.0",
        id,
        result: {
          content: [
            {
              type: "text",
              text: JSON.stringify(
                matched.map((s) => ({
                  title: s.title,
                  lead: s.lead,
                  copy: s.copy,
                  highlights: s.points,
                  url: `${baseUrl}${s.href}`,
                })),
                null,
                2
              ),
            },
          ],
        },
      });
    }

    if (toolName === "list_solutions") {
      return NextResponse.json({
        jsonrpc: "2.0",
        id,
        result: {
          content: [
            {
              type: "text",
              text: JSON.stringify(
                homeSolutions.map((sol) => ({
                  title: sol.title,
                  copy: sol.copy,
                  includes: sol.includes,
                  url: `${baseUrl}${sol.href}`,
                })),
                null,
                2
              ),
            },
          ],
        },
      });
    }

    if (toolName === "get_contact_info") {
      return NextResponse.json({
        jsonrpc: "2.0",
        id,
        result: {
          content: [
            {
              type: "text",
              text: JSON.stringify(
                {
                  company: siteConfig.name,
                  email: siteConfig.contact.email,
                  telephone: "+917719606181",
                  phoneDisplay: siteConfig.contact.phoneDisplay,
                  serviceArea: siteConfig.contact.serviceArea,
                  workingHours: siteConfig.contact.workingHours,
                  contactUrl: `${baseUrl}/contact`,
                },
                null,
                2
              ),
            },
          ],
        },
      });
    }

    return NextResponse.json({
      jsonrpc: "2.0",
      id,
      error: { code: -32602, message: `Unknown tool: ${toolName}` },
    });
  }

  return NextResponse.json({
    jsonrpc: "2.0",
    id,
    error: { code: -32601, message: `Method not found: ${method}` },
  });
}
