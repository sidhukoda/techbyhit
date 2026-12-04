import { siteConfig } from "@/config/site";

export const dynamic = "force-static";

export async function GET() {
  const baseUrl = siteConfig.url.replace(/\/$/, "");
  const card = {
    $schema: "https://modelcontextprotocol.io/schemas/server-card/v1.json",
    version: "1.0",
    protocolVersion: "2025-06-18",
    name: "techbyhit-mcp",
    title: "TechbyHIT Digital Partner MCP Server",
    description:
      "Public read-only MCP endpoint and capability card for TechbyHIT digital services, business solutions, work demonstrations, and project contact pathways.",
    endpoint: `${baseUrl}/api/mcp`,
    serverInfo: {
      name: "techbyhit-mcp",
      title: "TechbyHIT Digital Partner MCP Server",
      version: "1.0.0",
    },
    transport: {
      type: "streamable-http",
      endpoint: `${baseUrl}/api/mcp`,
    },
    authentication: {
      required: false,
    },
    capabilities: {
      tools: { listChanged: false },
      resources: { subscribe: false, listChanged: false },
      prompts: { listChanged: false },
    },
    tools: [
      {
        name: "list_services",
        description:
          "List TechbyHIT services including websites, mobile apps, SEO, digital marketing, branding, e-commerce, and automation.",
        inputSchema: {
          type: "object",
          properties: {
            query: {
              type: "string",
              description: "Optional keyword filter for service titles or descriptions.",
            },
          },
        },
      },
      {
        name: "list_solutions",
        description:
          "List outcome-focused digital packages for launching, growing, selling online, or automating operations.",
        inputSchema: {
          type: "object",
          properties: {},
        },
      },
      {
        name: "get_contact_info",
        description:
          "Return verified TechbyHIT contact email, phone number, WhatsApp link, working hours, and coverage regions.",
        inputSchema: {
          type: "object",
          properties: {},
        },
      },
    ],
    resources: [
      {
        uri: `${baseUrl}/llms.txt`,
        name: "llms-txt",
        description: "High-level site guide and index for LLMs.",
        mimeType: "text/plain",
      },
      {
        uri: `${baseUrl}/api/markdown?path=/`,
        name: "homepage-markdown",
        description: "Markdown summary of the TechbyHIT homepage.",
        mimeType: "text/markdown",
      },
    ],
    documentationUrl: `${baseUrl}/llms.txt`,
  };

  return Response.json(card, {
    status: 200,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
      "Access-Control-Allow-Origin": "*",
    },
  });
}
