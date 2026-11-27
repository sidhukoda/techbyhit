import { describe, it, expect } from "vitest";
import { contactSchema } from "@/lib/validation/contact";
import { checkRateLimit } from "@/lib/security/rate-limit";
import { buildMetadata } from "@/lib/seo/metadata";
import { organizationJsonLd, serviceJsonLd } from "@/lib/seo/jsonld";
import { services } from "@/content/services";
import { solutions } from "@/content/solutions";
import { articles } from "@/content/articles";

describe("Contact validation & security", () => {
  it("accepts a valid 6-step project planner payload", () => {
    const result = contactSchema.safeParse({
      primaryObjective: "Launch a new website or digital presence",
      service: "Website Development, SEO & Content",
      businessStage: "Existing business",
      existingWebsite: "https://example.in",
      description:
        "We want a fast Next.js website with technical SEO and WhatsApp integration for our Pune unit.",
      budgetInr: "₹60,000 - ₹1,50,000",
      timeline: "1 to 2 months",
      fullName: "Rohan Verma",
      businessName: "Verma Precision Works",
      email: "rohan@vermaprecision.in",
      phone: "+91 9876543210",
      consent: true,
      website: "",
    });
    expect(result.success).toBe(true);
  });

  it("rejects honeypot bot submissions", () => {
    const result = contactSchema.safeParse({
      primaryObjective: "Launch a new website or digital presence",
      service: "Website Development",
      description: "Automated bot spam payload longer than twenty characters.",
      budgetInr: "Under ₹25,000",
      fullName: "Bot User",
      businessName: "Spam Co",
      email: "bot@spam.example",
      phone: "+91 9999999999",
      consent: true,
      website: "https://spam-link.example",
    });
    expect(result.success).toBe(false);
  });

  it("enforces per-IP rate limiting", () => {
    const key = `test-ip-${Date.now()}`;
    expect(checkRateLimit(key, 2, 10_000).allowed).toBe(true);
    expect(checkRateLimit(key, 2, 10_000).allowed).toBe(true);
    expect(checkRateLimit(key, 2, 10_000).allowed).toBe(false);
  });
});

describe("SEO & Content Integrity", () => {
  it("generates canonical URLs and OpenGraph metadata without em dashes", () => {
    const meta = buildMetadata({
      title: "Test Page | TechbyHIT",
      description: "Sample page description.",
      path: "/services/google-ads",
    });
    expect(meta.alternates?.canonical).toBe("https://techbyhit.com/services/google-ads");
    expect(JSON.stringify(meta)).not.toContain("—");
  });

  it("produces valid Organization and Service JSON-LD matching verified business details", () => {
    const org = organizationJsonLd();
    expect(org.telephone).toBe("+917719606181");
    expect(org.email).toBe("contact@techbyhit.com");

    const svc = serviceJsonLd({
      name: "Google Ads Management",
      description: "Search and Shopping campaigns",
      path: "/services/google-ads",
      serviceType: "Google Ads Management",
    });
    expect(svc.url).toBe("https://techbyhit.com/services/google-ads");
  });

  it("maintains unique slugs across services, solutions, and articles", () => {
    const serviceSlugs = new Set(services.map((s) => s.slug));
    const solutionSlugs = new Set(solutions.map((s) => s.slug));
    const articleSlugs = new Set(articles.map((a) => a.slug));

    expect(serviceSlugs.size).toBe(services.length);
    expect(solutionSlugs.size).toBe(solutions.length);
    expect(articleSlugs.size).toBe(articles.length);
    expect(services.length).toBeGreaterThanOrEqual(20);
  });
});
