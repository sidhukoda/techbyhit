import { test, expect } from "@playwright/test";

test.describe("TechbyHIT Creative Platform Verification", () => {
  test("homepage renders editorial flow without console errors or horizontal overflow across 320px to 1920px", async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));
    page.on("console", (msg) => {
      if (msg.type() === "error") {
        errors.push(msg.text());
      }
    });

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");

    await expect(
      page.getByRole("heading", {
        level: 1,
        name: /Everything Digital. One Powerful Partner/i,
      })
    ).toBeVisible();

    // Verify Saturn orbital hero: original logo loads cleanly and interactive service orbits work.
    const saturnRegion = page.getByRole("region", {
      name: /TechbyHIT Saturn orbital digital services ecosystem/i,
    });
    await expect(saturnRegion).toBeVisible();
    const centralLogo = saturnRegion.getByRole("img", {
      name: /TechbyHIT central hub emblem/i,
    });
    await expect(centralLogo).toBeVisible();
    const logoLoaded = await centralLogo.evaluate(
      (img: HTMLImageElement) => img.complete && img.naturalWidth > 0
    );
    expect(logoLoaded).toBe(true);

    const seoOrbitNode = saturnRegion.getByRole("link", {
      name: /SEO & Organic Growth/i,
    });
    await expect(seoOrbitNode).toBeVisible();
    await expect(seoOrbitNode).toHaveAttribute(
      "aria-label",
      /Get discovered by the right customers/i
    );
    await expect(seoOrbitNode).toHaveAttribute(
      "href",
      "/services/search-engine-optimization"
    );
    await expect(
      page.getByRole("heading", {
        level: 2,
        name: /Built for Your Business. Designed for Growth/i,
      })
    ).toBeVisible();
    await expect(
      page.getByRole("heading", {
        level: 2,
        name: /Making Great Things Happen Together/i,
      })
    ).toBeVisible();
    await expect(
      page.getByRole("link", { name: /D2C Skincare & Wellness Storefront/i })
    ).toBeVisible();
    await expect(
      page.getByLabel(/Industries TechbyHIT works with/i).getByRole("link", {
        name: "Startups & Entrepreneurs",
      })
    ).toBeVisible();
    await expect(page.getByRole("link", { name: /Start a project/i })).toHaveAttribute(
      "href",
      "/contact"
    );

    // Verify FAQ and primary navigation.
    await page
      .getByRole("button", { name: /Do you work with startups and small businesses/i })
      .click();
    await expect(
      page.getByText(/We welcome individuals, startups, growing businesses/i)
    ).toBeVisible();

    await expect(
      page
        .getByRole("navigation", { name: "Primary navigation" })
        .getByRole("link", { name: "Services" })
    ).toHaveAttribute("href", "/services");

    // Verify Complete Services mega-menu opens and exposes all core categories
    await page.getByRole("button", { name: /Toggle all services menu/i }).click();
    const megaMenu = page.getByRole("region", { name: /All TechbyHIT Services/i });
    await expect(megaMenu).toBeVisible();
    await expect(megaMenu.getByRole("link", { name: "Google Ads Management" })).toBeVisible();
    await expect(megaMenu.getByRole("link", { name: "Event Management Solutions" })).toBeVisible();
    await expect(megaMenu.getByRole("link", { name: "Educational Institutions" })).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(megaMenu).toBeHidden();

    // Verify all rendered images load cleanly without broken paths
    const imgFailures = await page.evaluate(() =>
      Array.from(document.images)
        .filter((img) => img.complete && img.naturalWidth === 0)
        .map((img) => img.src)
    );
    expect(imgFailures).toEqual([]);

    // Verify mobile full-viewport official drawer works cleanly even when scrolled down
    await page.setViewportSize({ width: 390, height: 844 });
    await page.evaluate(() => window.scrollTo(0, 1400));
    await page.getByRole("button", { name: /Open menu/i }).click();
    const mobileDialog = page.getByRole("dialog", { name: /Mobile navigation drawer/i });
    await expect(mobileDialog).toBeVisible();
    const box = await mobileDialog.boundingBox();
    expect(box?.x).toBe(0);
    expect(box?.y).toBe(0);
    expect(box?.width).toBe(390);
    await mobileDialog.getByRole("button", { name: /Expand all services list/i }).click();
    await expect(mobileDialog.getByRole("link", { name: "Google Ads Management" })).toBeVisible();
    await page.getByRole("button", { name: /Close menu/i }).click();
    await expect(mobileDialog).toBeHidden();

    // Verify responsive alignment across all 7 required breakpoints
    const widths = [320, 375, 390, 768, 1024, 1440, 1920];
    for (const width of widths) {
      await page.setViewportSize({ width, height: 900 });
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > document.documentElement.clientWidth
      );
      expect(overflow, `Viewport width ${width}px must not overflow`).toBe(false);
    }

    expect(errors).toEqual([]);
  });

  test("all major routes, service visuals, solutions, industries, and legal pages render cleanly", async ({
    page,
  }) => {
    const routes = [
      "/about",
      "/our-approach",
      "/services",
      "/services/website-development",
      "/services/mobile-app-development",
      "/services/google-ads",
      "/services/meta-ads",
      "/services/monitoring-intelligence",
      "/services/ui-ux-design",
      "/services/ai-solutions",
      "/services/cloud-devops",
      "/solutions",
      "/solutions/launch-new-business-online",
      "/industries",
      "/industries/startups",
      "/work",
      "/case-studies",
      "/technologies",
      "/products",
      "/pricing",
      "/estimator",
      "/resources",
      "/insights",
      "/insights/google-ads-vs-meta-ads-india",
      "/contact",
      "/privacy-policy",
      "/terms-of-service",
      "/cookie-policy",
    ];

    for (const route of routes) {
      const response = await page.goto(route);
      expect(response?.status(), `Route ${route} should return 200`).toBe(200);
      await expect(page.locator("h1")).toBeVisible();
    }

    // Verify upgraded /case-studies/[slug] interactive device views and /services visual explorer
    await page.goto("/case-studies/indian-d2c-storefront-blueprint");
    await page.getByRole("tab", { name: /Product Collection/i }).click();
    await expect(page.getByText("Ceramide Repair Serum")).toBeVisible();
    await page.getByRole("tab", { name: /Mobile Bag & Checkout/i }).click();
    await expect(page.getByText(/Pay via UPI \/ Cards/i)).toBeVisible();

    await page.goto("/services");
    await page.getByRole("tab", { name: /Event Management/i }).click();
    await expect(
      page.getByText(/Event Websites, Tickets & Registrations/i)
    ).toBeVisible();
  });

  test("legacy .html routes redirect permanently and retired admin routes return 410", async ({
    request,
  }) => {
    const redirectChecks = [
      { from: "/services.html", to: "/services" },
      { from: "/portfolio.html", to: "/work" },
      { from: "/blog.html", to: "/insights" },
      { from: "/contact.html", to: "/contact" },
      { from: "/about.html", to: "/about" },
    ];

    for (const check of redirectChecks) {
      const res = await request.get(check.from, { maxRedirects: 0 });
      expect([301, 308]).toContain(res.status());
      expect(res.headers()["location"]).toContain(check.to);
    }

    const adminRoutes = ["/admin", "/admin-login.html", "/admin-dashboard.html"];
    for (const adminRoute of adminRoutes) {
      const res = await request.get(adminRoute, { maxRedirects: 0 });
      expect(res.status(), `${adminRoute} should return 410 Gone`).toBe(410);
    }
  });

  test("sitemap.xml and robots.txt are valid and exclude admin routes", async ({
    request,
  }) => {
    const sitemapRes = await request.get("/sitemap.xml");
    expect(sitemapRes.status()).toBe(200);
    const sitemapBody = await sitemapRes.text();
    expect(sitemapBody).toContain("https://techbyhit.com/services/google-ads");
    expect(sitemapBody).toContain("https://techbyhit.com/solutions/build-startup-mvp");
    expect(sitemapBody).not.toContain("admin");

    const robotsRes = await request.get("/robots.txt");
    expect(robotsRes.status()).toBe(200);
    const robotsBody = await robotsRes.text();
    expect(robotsBody).toContain("Sitemap: https://techbyhit.com/sitemap.xml");
  });

  test("6-step project planner validates and submits successfully", async ({ page }) => {
    await page.goto("/contact");

    await expect(
      page.getByRole("heading", { level: 1, name: /Tell us what you're working on/i })
    ).toBeVisible();

    await page.getByRole("button", { name: /Next Step/i }).click();
    await expect(
      page.getByText(/Please choose your primary business objective/i)
    ).toBeVisible();

    await page
      .getByRole("button", { name: /Launch a new website or digital presence/i })
      .click();
    await page.getByRole("button", { name: /Next Step/i }).click();

    await page.getByRole("button", { name: "Website Development" }).click();
    await page.getByRole("button", { name: "Google Ads / Meta Ads / PPC" }).click();
    await page.getByRole("button", { name: /Next Step/i }).click();

    await page
      .getByLabel(/Project Description/i)
      .fill(
        "We want a fast Next.js website and Google Search Ads setup for our B2B company in Bengaluru."
      );
    await page.getByRole("button", { name: /Next Step/i }).click();

    await page.getByRole("button", { name: /₹60,000 - ₹1,50,000/i }).click();
    await page.getByRole("button", { name: /Next Step/i }).click();

    await page.getByLabel(/Full Name/i).fill("Ananya Iyer");
    await page.getByLabel(/Company \/ Business Name/i).fill("Iyer Automation Systems");
    await page.getByLabel(/Email Address/i).fill("ananya@iyersystems.in");
    await page.getByLabel(/Phone \/ WhatsApp Number/i).fill("+91 9876543210");
    await page.getByRole("checkbox").check();
    await page.getByRole("button", { name: /Next Step/i }).click();

    await expect(page.getByText(/Ananya Iyer/i)).toBeVisible();
    await page.getByRole("button", { name: /Submit Project Brief/i }).click();

    await expect(page.getByRole("status")).toBeVisible();
    await expect(page.getByRole("status")).toContainText(/Thank you/i);
  });

  test("serves agent-ready discovery endpoints, canonical tags, rich schema, markdown negotiation, and WebMCP hooks", async ({
    page,
    request,
  }) => {
    // 1 & 9. Homepage allows AI User-Agents & advertises RFC 8288 Link header
    const botRes = await request.get("/", {
      headers: { "User-Agent": "GPTBot/1.0 (+https://openai.com/gptbot)" },
    });
    expect(botRes.status()).toBe(200);
    const linkHeader = botRes.headers()["link"] ?? "";
    expect(linkHeader).toContain("/llms.txt");
    expect(linkHeader).toContain("/.well-known/mcp/server-card.json");

    // 2. robots.txt includes Content-Signal
    const robotsRes = await request.get("/robots.txt");
    expect(robotsRes.status()).toBe(200);
    const robotsText = await robotsRes.text();
    expect(robotsText).toContain("Content-Signal:");

    // 3. sitemap.xml carries <lastmod>
    const sitemapRes = await request.get("/sitemap.xml");
    expect(sitemapRes.status()).toBe(200);
    const sitemapXml = await sitemapRes.text();
    expect(sitemapXml).toMatch(/<lastmod>\d{4}-\d{2}-\d{2}/);

    // 7. llms.txt & 11. MCP Server Card + MCP RPC endpoint
    const llmsRes = await request.get("/llms.txt");
    expect(llmsRes.status()).toBe(200);
    expect(await llmsRes.text()).toContain("TechbyHIT");

    const cardRes = await request.get("/.well-known/mcp/server-card.json");
    expect(cardRes.status()).toBe(200);
    const card = await cardRes.json();
    expect(card.name).toBe("techbyhit-mcp");
    expect(card.endpoint).toBe("https://techbyhit.com/api/mcp");

    const mcpRpc = await request.post("/api/mcp", {
      data: { jsonrpc: "2.0", id: 1, method: "initialize" },
    });
    expect(mcpRpc.status()).toBe(200);

    // 8. Accept: text/markdown negotiation on homepage
    const mdRes = await request.get("/", {
      headers: { Accept: "text/markdown, text/html;q=0.8" },
    });
    expect(mdRes.status()).toBe(200);
    expect(mdRes.headers()["content-type"]).toContain("text/markdown");
    expect(await mdRes.text()).toContain("# Everything Digital. One Powerful Partner.");

    // 4, 5, 6 & 10. Canonical link, rich schemas, WebMCP navigator.modelContext + form annotations
    await page.addInitScript(() => {
      (window as unknown as { __registeredMcpTools?: string[] }).__registeredMcpTools = [];
      Object.defineProperty(navigator, "modelContext", {
        configurable: true,
        value: {
          registerTool(tool: { name: string }) {
            (window as unknown as { __registeredMcpTools?: string[] }).__registeredMcpTools?.push(
              tool.name
            );
          },
        },
      });
    });

    await page.goto("/");
    const headState = await page.evaluate(() => {
      const canonical = document.querySelector('link[rel="canonical"]')?.getAttribute("href");
      const schemas = Array.from(
        document.querySelectorAll('script[type="application/ld+json"]')
      ).map((s) => JSON.parse(s.textContent || "{}")["@type"]);
      const tools =
        (window as unknown as { __registeredMcpTools?: string[] }).__registeredMcpTools ?? [];
      const formTool = document.querySelector("form[toolname]")?.getAttribute("toolname");
      return { canonical, schemas, tools, formTool };
    });

    expect(headState.canonical).toMatch(/^https:\/\/techbyhit\.com\/?$/);
    expect(headState.schemas).toEqual(
      expect.arrayContaining([
        "Organization",
        "WebSite",
        "ProfessionalService",
        "WebPage",
        "ItemList",
        "FAQPage",
        "BreadcrumbList",
      ])
    );
    expect(headState.tools).toEqual(
      expect.arrayContaining(["list_techbyhit_services", "get_techbyhit_contact_info"])
    );
    expect(headState.formTool).toBe("submit_project_enquiry");
  });
});
