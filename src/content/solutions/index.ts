import type { SolutionItem } from "@/types";

export const solutions: SolutionItem[] = [
  {
    slug: "launch-new-business-online",
    objective: "Launch a new business online",
    summary:
      "Everything a new Indian startup, brand, or service business needs to look credible on day one and start receiving enquiries.",
    problemContext:
      "New ventures often waste months stitching together a logo, a slow template website, and a forgotten contact form that never ranks on Google.",
    recommendedApproach: [
      "Clean brand system & editorial website designed around what buyers need to trust you",
      "Server-rendered Next.js pages indexed for your core service keywords",
      "Validated enquiry form, WhatsApp integration, and GA4/Search Console tracking",
    ],
    recommendedServiceSlugs: ["website-development", "branding-design", "local-seo"],
    timelineEstimate: "3 to 5 weeks",
  },
  {
    slug: "build-startup-mvp",
    objective: "Build a startup MVP or mobile app",
    summary:
      "Go from concept and wireframes to a working web application or cross-platform mobile MVP without over-engineering.",
    problemContext:
      "Founders frequently burn budget building edge-case features before validating the 2 or 3 workflows customers actually care about.",
    recommendedApproach: [
      "Discovery workshop, user flowcharts, and interactive Figma wireframes",
      "Modular TypeScript web app (Next.js) or cross-platform mobile app (React Native/Flutter)",
      "Typed Node.js APIs, authentication, and automated E2E tests",
    ],
    recommendedServiceSlugs: ["ui-ux-design", "software-development", "mobile-app-development"],
    timelineEstimate: "6 to 10 weeks",
  },
  {
    slug: "increase-qualified-leads",
    objective: "Increase qualified business leads",
    summary:
      "Combine high-intent Google Search Ads, Meta campaigns, and conversion-focused landing pages to attract real B2B or B2C enquiries.",
    problemContext:
      "Businesses running ads to generic homepages often pay high CPCs for low-intent clicks that rarely turn into phone calls or proposals.",
    recommendedApproach: [
      "Dedicated, fast-loading landing pages aligned tightly with ad copy",
      "Google Search Ads + Meta retargeting with disciplined negative keyword hygiene",
      "GA4, form, WhatsApp, and phone call conversion tracking",
    ],
    recommendedServiceSlugs: ["google-ads", "meta-ads", "conversion-rate-optimization"],
    timelineEstimate: "2 to 4 weeks setup + ongoing optimization",
  },
  {
    slug: "improve-google-search-visibility",
    objective: "Improve Google search visibility across India",
    summary:
      "Fix technical crawl bottlenecks, structure dedicated service pages, and build topical authority for sustainable organic enquiries.",
    problemContext:
      "Thin single-page sites or slow client-rendered apps fail to appear when Indian buyers actively search for your services on Google.",
    recommendedApproach: [
      "Technical SEO & Core Web Vitals remediation",
      "One-intent-per-page service architecture mapped to Indian search demand",
      "Educational articles, local SEO hygiene, and Search Console monitoring",
    ],
    recommendedServiceSlugs: ["search-engine-optimization", "technical-seo", "content-marketing"],
    timelineEstimate: "3 to 6 months compounding trajectory",
  },
  {
    slug: "sell-products-online",
    objective: "Sell products online (D2C & B2B E-Commerce)",
    summary:
      "Build a fast, mobile-first online storefront ready for Indian shoppers, UPI/COD checkouts, category SEO, and performance ads.",
    problemContext:
      "Heavy storefront themes slow down mobile product browsing on 4G, driving cart abandonment and high customer acquisition costs.",
    recommendedApproach: [
      "Mobile-first product & collection templates with WebP/AVIF imagery",
      "UPI, card, COD, and shipping workflow integration guidance",
      "Product schema, category SEO, and Meta Catalog / Google Shopping alignment",
    ],
    recommendedServiceSlugs: ["ecommerce-development", "meta-ads", "google-ads"],
    timelineEstimate: "5 to 8 weeks",
  },
  {
    slug: "automate-manual-workflows",
    objective: "Digitize operations & automate repetitive workflows",
    summary:
      "Replace manual spreadsheet copy-pasting with validated web forms, CRM routing, automated WhatsApp/email alerts, and AI-assisted document tools.",
    problemContext:
      "Growing teams lose hours daily copying enquiry details, chasing follow-ups, or searching scattered documents manually.",
    recommendedApproach: [
      "Workflow audit identifying high-friction manual handoffs",
      "Typed Node.js webhooks, n8n/Make automation, and official WhatsApp/email alerts",
      "Practical AI knowledge-base or document processing tools with human review",
    ],
    recommendedServiceSlugs: ["business-automation", "email-whatsapp-marketing", "ai-solutions"],
    timelineEstimate: "2 to 5 weeks",
  },
  {
    slug: "redesign-outdated-website",
    objective: "Redesign an outdated site without losing rankings",
    summary:
      "Modernize dated visuals, remove slow scripts or insecure admin portals, and migrate safely onto Next.js with 301 redirect protection.",
    problemContext:
      "Rebuilding a site without auditing indexed URLs and redirects frequently causes sharp drops in organic Google traffic.",
    recommendedApproach: [
      "Complete audit of existing URLs, backlinks, metadata, and security gaps",
      "Modern editorial UI/UX redesign and clean Next.js App Router rebuild",
      "Strict 301 redirects for moved paths and 410/404 for retired URLs",
    ],
    recommendedServiceSlugs: ["website-redesign", "technical-seo", "website-security"],
    timelineEstimate: "4 to 6 weeks",
  },
  {
    slug: "monitor-performance-and-spend",
    objective: "Monitor website health, errors & ad spend efficiency",
    summary:
      "Gain dependable visibility over uptime, SSL expiry, form delivery, API errors, and marketing pacing without fragile manual checks.",
    problemContext:
      "Broken forms, expired SSLs, or runaway ad campaigns often go unnoticed for days when nobody monitors critical signals.",
    recommendedApproach: [
      "Website uptime, HTTP status, SSL, and Core Web Vitals checks",
      "Sentry / OpenTelemetry error tracking and GA4 conversion verification",
      "Scheduled executive Looker Studio reporting with clear data freshness",
    ],
    recommendedServiceSlugs: ["monitoring-intelligence", "analytics-tracking", "cloud-devops"],
    timelineEstimate: "1 to 3 weeks",
  },
];

export function getSolutionBySlug(slug: string): SolutionItem | undefined {
  return solutions.find((s) => s.slug === slug);
}
