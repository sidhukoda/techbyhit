import type { ServiceItem, ServicePillar } from "@/types";
import { extendedServices } from "./extended";

const baseServices: ServiceItem[] = [
  {
    slug: "website-development",
    title: "Website Development",
    shortTitle: "Website Development",
    category: "development",
    summary:
      "Fast, mobile-first business websites engineered with Next.js and TypeScript for Indian companies that need credibility, search visibility, and consistent enquiries.",
    seoTitle: "Website Development Services in India | TechbyHIT",
    seoDescription:
      "Custom website development in India built with Next.js, React, and TypeScript. Fast mobile performance, clean SEO architecture, and lead-focused design.",
    heroHeadline: "Business websites built for speed, clarity, and organic enquiries.",
    heroSubheadline:
      "We replace slow, template-heavy websites with custom-engineered platforms that load cleanly on Indian mobile networks and convert visitors into genuine leads.",
    problemsSolved: [
      "Slow page loads on 4G and budget Android smartphones causing visitors to leave before reading your offer.",
      "Generic templates that make established businesses look indistinguishable from competitors.",
      "Websites with broken mobile layouts, unclear navigation, and contact forms that fail to deliver enquiries.",
      "Poor search engine visibility caused by client-side rendering, missing metadata, and messy URL structures.",
    ],
    scope: [
      "Information architecture and sitemap planning around your customer journey",
      "Custom responsive UI design for mobile, tablet, and desktop viewports",
      "Server-rendered Next.js and TypeScript development with clean semantic HTML",
      "Technical SEO setup including metadata, canonicals, schema markup, and XML sitemaps",
      "Validated enquiry forms with spam protection and direct WhatsApp/phone integration",
      "Core Web Vitals optimization and WCAG 2.2 AA accessibility checks",
    ],
    deliverables: [
      "Production-ready Next.js codebase with full ownership",
      "Responsive pages tailored to your services and target audience",
      "Contact and lead capture API with email delivery",
      "Technical SEO baseline, sitemap, and robots configuration",
      "Deployment setup and post-launch handover documentation",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js", "Zod"],
    processSteps: [
      {
        title: "Discovery & Scope",
        detail: "Understand your business model, Indian target buyers, and existing website gaps.",
      },
      {
        title: "Architecture & Copy",
        detail: "Structure pages around search intent and clear customer questions.",
      },
      {
        title: "Design & Engineering",
        detail: "Build accessible, fast-loading interfaces without bloated third-party scripts.",
      },
      {
        title: "QA & Launch",
        detail: "Verify forms, redirects, mobile responsiveness, and Search Console indexing.",
      },
    ],
    pricingNote:
      "Business websites typically start from ₹35,000 for focused company sites and scale based on page count, custom integrations, and content scope.",
    faqs: [
      {
        question: "Do we own the website code and domain?",
        answer:
          "Yes. You retain 100% ownership of your domain, hosting account, and source code upon project completion.",
      },
      {
        question: "How long does a typical business website take?",
        answer:
          "A focused 5 to 8 page business website usually takes 3 to 5 weeks from finalized scope and content.",
      },
      {
        question: "Will the website work well on mobile networks across India?",
        answer:
          "Yes. We prioritize server-rendered HTML, optimized images, and minimal client-side JavaScript so pages load reliably on 4G connections.",
      },
    ],
    relatedSlugs: ["nextjs-development", "search-engine-optimization", "website-redesign"],
  },
  {
    slug: "nextjs-development",
    title: "Next.js & React Development",
    shortTitle: "Next.js Development",
    category: "development",
    summary:
      "Production-grade Next.js App Router and React applications engineered with React Server Components, strict TypeScript, and Node.js backend routes.",
    seoTitle: "Next.js & React Development Company India | TechbyHIT",
    seoDescription:
      "Modern Next.js App Router and React development services in India. Server-rendered performance, TypeScript safety, and scalable web architecture.",
    heroHeadline: "Modern Next.js and React engineering without unnecessary complexity.",
    heroSubheadline:
      "We build server-first React applications that pair instant initial HTML rendering with smooth interactive workflows.",
    problemsSolved: [
      "Single-page React apps that ship oversized JavaScript bundles and struggle to index in Google.",
      "Legacy HTML or PHP websites that are difficult to maintain, secure, or extend.",
      "Fragile frontends lacking type safety, validation, or structured API error handling.",
    ],
    scope: [
      "Next.js App Router architecture using React Server Components by default",
      "Strict TypeScript data models and Zod schema validation",
      "Node.js Route Handlers for forms, integrations, and API endpoints",
      "Static generation for marketing pages and dynamic rendering where needed",
      "End-to-end Playwright verification and automated lint/type checks",
    ],
    deliverables: [
      "Modular TypeScript repository with clean component boundaries",
      "API Route Handlers with rate limiting and input validation",
      "Optimized asset pipeline using next/image and next/font",
      "Deployment guide for Vercel or self-hosted Node.js environments",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Node.js", "Tailwind CSS", "Playwright"],
    processSteps: [
      {
        title: "Technical Audit",
        detail: "Review existing code, routes, dependencies, and performance bottlenecks.",
      },
      {
        title: "Component Architecture",
        detail: "Design server and client component boundaries to minimize bundle size.",
      },
      {
        title: "Implementation & Testing",
        detail: "Build typed UI, APIs, and end-to-end browser tests.",
      },
      {
        title: "Production Hardening",
        detail: "Configure CSP headers, caching, and error boundaries before release.",
      },
    ],
    pricingNote:
      "Next.js builds and migrations are scoped by complexity, typically starting from ₹50,000 for marketing platforms and scaling for custom web applications.",
    faqs: [
      {
        question: "Why choose Next.js over a plain React SPA?",
        answer:
          "Next.js renders complete HTML on the server, which improves initial load speed on mobile devices and ensures search engines can crawl all content immediately.",
      },
      {
        question: "Can you migrate our existing HTML or WordPress site to Next.js?",
        answer:
          "Yes. We audit your existing URLs, preserve valuable content, and configure permanent 301 redirects so your search equity is protected.",
      },
    ],
    relatedSlugs: ["website-development", "technical-seo", "ecommerce-development"],
  },
  {
    slug: "ecommerce-development",
    title: "E-Commerce Development",
    shortTitle: "E-Commerce",
    category: "development",
    summary:
      "Conversion-focused online storefronts for Indian D2C brands and retailers with fast product discovery, UPI-ready checkout flows, and clean category SEO.",
    seoTitle: "E-Commerce Website Development India | TechbyHIT",
    seoDescription:
      "Custom e-commerce website development for Indian D2C brands and retail businesses. Fast product pages, clean checkout UX, and search-friendly architecture.",
    heroHeadline: "Online stores built for Indian shoppers and D2C brands.",
    heroSubheadline:
      "From fast mobile product browsing to structured category pages that rank on Google India, we engineer stores focused on checkout completion.",
    problemsSolved: [
      "Cluttered storefront themes that slow down product browsing on mobile devices.",
      "High cart abandonment caused by confusing multi-step checkout flows.",
      "Duplicate category and filter URLs harming organic product search visibility.",
    ],
    scope: [
      "Storefront UX designed for mobile-first product discovery",
      "Clean product, category, and collection page architecture",
      "Payment gateway integration guidance for Indian payment methods",
      "Product schema markup and canonical URL management",
      "Order enquiry and customer support touchpoints including WhatsApp",
    ],
    deliverables: [
      "Custom storefront frontend or Next.js commerce application",
      "Structured product catalog schema and metadata",
      "Responsive cart, checkout flow, and validation",
      "Performance and mobile usability audit",
    ],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Node.js", "REST APIs"],
    processSteps: [
      {
        title: "Catalog & Buyer Mapping",
        detail: "Organize categories, filters, and product attributes around how Indian buyers search.",
      },
      {
        title: "Storefront Design",
        detail: "Create clear product cards, sizing/spec tables, and distraction-free checkout.",
      },
      {
        title: "Build & Integration",
        detail: "Implement frontend, payment gateway hooks, and analytics tracking.",
      },
      {
        title: "Checkout QA",
        detail: "Test mobile viewports, form validation, and order confirmation flows.",
      },
    ],
    pricingNote:
      "E-commerce projects typically start from ₹65,000 depending on catalog size, payment integration, and custom workflow needs.",
    faqs: [
      {
        question: "Which payment gateways do you support for India?",
        answer:
          "We integrate standard Indian payment gateways such as Razorpay or Cashfree using secure server-side order verification.",
      },
      {
        question: "Do you handle product SEO as part of the build?",
        answer:
          "Yes. Every store includes clean URLs, structured product metadata, canonical tags, and fast image delivery.",
      },
    ],
    relatedSlugs: ["website-development", "search-engine-optimization", "digital-marketing"],
  },
  {
    slug: "website-redesign",
    title: "Website Redesign & Performance",
    shortTitle: "Website Redesign",
    category: "development",
    summary:
      "Thoughtful website redesigns and legacy migrations that modernize UX, remove bloat, and protect your existing Google search rankings.",
    seoTitle: "Website Redesign Services in India | TechbyHIT",
    seoDescription:
      "Upgrade your outdated website without losing Google rankings. TechbyHIT delivers modern UI/UX redesigns, speed optimization, and safe URL migrations.",
    heroHeadline: "Upgrade an outdated website without losing your search traffic.",
    heroSubheadline:
      "We audit your existing pages, keep what earns traffic, remove security and performance debt, and rebuild on a modern stack.",
    problemsSolved: [
      "Dated visual design that undermines trust when prospects evaluate your business.",
      "Bloated CSS/JS and unoptimized images causing poor Core Web Vitals.",
      "Traffic drops after previous redesigns due to missing 301 redirects.",
    ],
    scope: [
      "Full audit of existing pages, indexed URLs, and conversion bottlenecks",
      "Old-to-new URL redirect mapping to preserve backlinks and rankings",
      "Modern editorial UI/UX system with clear hierarchy",
      "Removal of unused scripts, insecure admin panels, and broken links",
    ],
    deliverables: [
      "Existing site audit and URL redirect map",
      "Redesigned, responsive Next.js website",
      "Updated XML sitemap and Search Console verification checklist",
      "Before-and-after performance and accessibility verification",
    ],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Playwright"],
    processSteps: [
      {
        title: "Audit & URL Inventory",
        detail: "Catalog every live URL, metadata tag, and genuine business asset.",
      },
      {
        title: "UX & Content Restructure",
        detail: "Simplify navigation and sharpen service messaging.",
      },
      {
        title: "Rebuild & Redirects",
        detail: "Develop the new site and implement permanent 301 redirects.",
      },
      {
        title: "Post-Launch Monitoring",
        detail: "Verify status codes, sitemap indexing, and enquiry flows.",
      },
    ],
    pricingNote:
      "Website redesigns typically start from ₹35,000, depending on the size of the existing site and migration requirements.",
    faqs: [
      {
        question: "Will a redesign hurt our current Google rankings?",
        answer:
          "Not when handled carefully. We map every existing URL, preserve search intent, and implement clean 301 redirects before launch.",
      },
    ],
    relatedSlugs: ["website-development", "technical-seo", "website-maintenance"],
  },
  {
    slug: "search-engine-optimization",
    title: "Search Engine Optimization (SEO)",
    shortTitle: "SEO Services",
    category: "marketing",
    summary:
      "Sustainable organic search strategies tailored for Google India, combining technical health, search-intent content, and credible authority building.",
    seoTitle: "SEO Services in India for Sustainable Organic Growth | TechbyHIT",
    seoDescription:
      "Ethical, research-backed SEO services in India. Technical audits, keyword mapping, on-page optimization, and local visibility for Indian businesses.",
    heroHeadline: "Organic search growth built on technical clarity and real customer intent.",
    heroSubheadline:
      "We help Indian businesses rank for the searches their customers actually make, without spammy backlinks or empty promises.",
    problemsSolved: [
      "Relying solely on paid ads or referrals because your website does not appear on Google.",
      "Keyword cannibalization where multiple pages compete for the same search terms.",
      "Thin service pages that fail to answer buyer questions or earn Google's trust.",
    ],
    scope: [
      "India-focused keyword research using Search Console, Keyword Planner, and Google Trends",
      "One-intent-per-page architecture and internal linking strategy",
      "On-page optimization for titles, headings, copy, and structured data",
      "Technical SEO remediation for crawlability, speed, and mobile usability",
      "Monthly reporting on impressions, clicks, indexed pages, and enquiries",
    ],
    deliverables: [
      "Keyword-to-page mapping document",
      "Technical SEO audit and implementation",
      "Optimized service and educational content",
      "Google Search Console and GA4 measurement setup",
    ],
    technologies: ["Google Search Console", "GA4", "Schema.org JSON-LD", "Next.js SEO"],
    processSteps: [
      {
        title: "Search & Competitor Research",
        detail: "Identify high-intent commercial and informational queries in India.",
      },
      {
        title: "Technical Foundation",
        detail: "Fix crawl errors, canonicals, speed, and mobile rendering issues.",
      },
      {
        title: "Content & On-Page Work",
        detail: "Publish clear, structured pages that answer real buyer questions.",
      },
      {
        title: "Measure & Refine",
        detail: "Track Search Console queries and conversion paths month over month.",
      },
    ],
    pricingNote:
      "Ongoing SEO retainers typically start from ₹18,000 per month depending on market competitiveness and content volume.",
    faqs: [
      {
        question: "Do you guarantee #1 rankings on Google?",
        answer:
          "No ethical agency can guarantee specific rankings because search algorithms are controlled by Google. We focus on proven technical and content fundamentals that steadily improve visibility.",
      },
      {
        question: "How long does SEO take to show measurable traction?",
        answer:
          "Technical fixes can show indexing improvements within weeks, while competitive non-branded keywords typically take 3 to 6 months of consistent effort.",
      },
    ],
    relatedSlugs: ["local-seo", "technical-seo", "website-development"],
  },
  {
    slug: "local-seo",
    title: "Local SEO for Indian Businesses",
    shortTitle: "Local SEO",
    category: "marketing",
    summary:
      "Improve visibility in city and regional searches across India with accurate business listings, local landing pages where justified, and clean schema.",
    seoTitle: "Local SEO Services in India | TechbyHIT",
    seoDescription:
      "Local SEO services for Indian clinics, service providers, and regional businesses. Improve Google Maps and city-level search visibility.",
    heroHeadline: "Help nearby customers in your city find and contact your business.",
    heroSubheadline:
      "Built for Indian service businesses, clinics, consultants, and regional brands that depend on local enquiries and phone calls.",
    problemsSolved: [
      "Competitors appearing ahead of you in local search results and map packs.",
      "Inconsistent business name, phone number, or service details across directories.",
      "Location pages that look spammy or duplicate content with swapped city names.",
    ],
    scope: [
      "Google Business Profile audit and eligibility-compliant optimization",
      "Consistent Name, Address, Phone (NAP) hygiene across legitimate Indian directories",
      "City or service-area page strategy only where genuine local relevance exists",
      "Local call and WhatsApp conversion tracking",
    ],
    deliverables: [
      "Google Business Profile optimization checklist",
      "Local keyword and service-area content plan",
      "Verified structured data matching visible page details",
    ],
    technologies: ["Google Business Profile", "Google Search Console", "JSON-LD"],
    processSteps: [
      {
        title: "Profile & Citation Audit",
        detail: "Verify accuracy of existing listings and remove inconsistencies.",
      },
      {
        title: "Local Intent Mapping",
        detail: "Identify city and neighbourhood searches relevant to your services.",
      },
      {
        title: "On-Site & Profile Updates",
        detail: "Align service pages, contact details, and profile categories.",
      },
      {
        title: "Enquiry Tracking",
        detail: "Monitor calls, direction clicks, and website enquiries.",
      },
    ],
    pricingNote:
      "Local SEO packages typically start from ₹12,000 per month for single-location or regional service businesses.",
    faqs: [
      {
        question: "Should we create separate pages for 50 Indian cities?",
        answer:
          "No. Mass-generating thin city pages hurts trust and can trigger spam filters. We only create city-specific pages when there is genuine local relevance and distinct value.",
      },
    ],
    relatedSlugs: ["search-engine-optimization", "technical-seo", "digital-marketing"],
  },
  {
    slug: "technical-seo",
    title: "Technical SEO Audits & Architecture",
    shortTitle: "Technical SEO",
    category: "marketing",
    summary:
      "Deep technical audits, Core Web Vitals optimization, structured data, and migration protection for websites that need a clean search foundation.",
    seoTitle: "Technical SEO Audit & Optimization Services India | TechbyHIT",
    seoDescription:
      "Comprehensive technical SEO audits, Core Web Vitals fixes, structured data, and site migration support for Indian businesses.",
    heroHeadline: "Fix the technical bottlenecks holding back your search visibility.",
    heroSubheadline:
      "We resolve crawl waste, slow rendering, duplicate URLs, and broken redirects so search engines can index your best pages cleanly.",
    problemsSolved: [
      "Important pages stuck in 'Crawled - currently not indexed' in Search Console.",
      "Legacy admin URLs, parameter URLs, or duplicate paths diluting crawl budget.",
      "Poor Core Web Vitals (LCP, INP, CLS) hurting mobile user experience.",
    ],
    scope: [
      "Full crawl analysis and indexation review via Google Search Console",
      "Canonical tag, XML sitemap, and robots.txt cleanup",
      "Redirect mapping and 404/410 status code hygiene",
      "Valid JSON-LD structured data aligned with visible page content",
      "Core Web Vitals diagnostics and engineering fixes",
    ],
    deliverables: [
      "Prioritized technical SEO audit report",
      "Implemented code and header fixes (for Next.js/web stacks)",
      "Clean XML sitemap and redirect rules",
    ],
    technologies: ["Google Search Console", "Lighthouse", "Schema.org", "Next.js"],
    processSteps: [
      {
        title: "Crawl & Index Audit",
        detail: "Inspect Search Console coverage, sitemaps, and HTTP status codes.",
      },
      {
        title: "Performance Diagnostics",
        detail: "Identify render-blocking assets, layout shifts, and heavy scripts.",
      },
      {
        title: "Engineering Remediation",
        detail: "Apply fixes directly in code, routing, and metadata.",
      },
      {
        title: "Validation",
        detail: "Re-test structured data, headers, and indexation after deployment.",
      },
    ],
    pricingNote:
      "One-time technical SEO audits and remediation sprints typically start from ₹20,000.",
    faqs: [
      {
        question: "Do you only give a PDF report, or do you fix the issues too?",
        answer:
          "Because we are both engineers and SEO specialists, we can audit and directly implement the fixes in your codebase.",
      },
    ],
    relatedSlugs: ["search-engine-optimization", "website-redesign", "nextjs-development"],
  },
  {
    slug: "digital-marketing",
    title: "Digital Marketing & Google Ads",
    shortTitle: "Digital Marketing",
    category: "marketing",
    summary:
      "Practical Google Ads, social media marketing, and conversion-focused landing pages designed to generate qualified business enquiries in India.",
    seoTitle: "Digital Marketing & Google Ads Agency India | TechbyHIT",
    seoDescription:
      "Results-focused digital marketing and Google Ads management in India. Lead generation, content strategy, and conversion optimization for growing businesses.",
    heroHeadline: "Focused digital campaigns built around qualified enquiries, not vanity clicks.",
    heroSubheadline:
      "We pair clear messaging, dedicated landing pages, and transparent Google Ads or social campaigns so you know what your budget is producing.",
    problemsSolved: [
      "Ad budgets wasted on broad, irrelevant search terms or poor landing pages.",
      "Social media activity that gets likes but produces zero business enquiries.",
      "Lack of clear tracking between ad spend and actual phone or form leads.",
    ],
    scope: [
      "Google Search Ads setup, keyword hygiene, and negative keyword management",
      "Dedicated conversion-focused landing pages with fast mobile load times",
      "Social media content and targeted campaign planning",
      "GA4 conversion tracking for form submissions, WhatsApp, and phone calls",
    ],
    deliverables: [
      "Campaign structure and ad copy tailored to Indian buyer intent",
      "Conversion tracking configuration",
      "Monthly performance summary focused on cost per qualified enquiry",
    ],
    technologies: ["Google Ads", "GA4", "Meta Ads Manager", "Next.js Landing Pages"],
    processSteps: [
      {
        title: "Offer & Funnel Review",
        detail: "Ensure your landing page and enquiry flow are ready before spending on ads.",
      },
      {
        title: "Campaign Setup",
        detail: "Build tightly themed ad groups with clear Indian geographic targeting.",
      },
      {
        title: "Tracking & Launch",
        detail: "Verify every form, call, and WhatsApp conversion event.",
      },
      {
        title: "Weekly Optimization",
        detail: "Refine search terms, pause underperforming ads, and improve landing clarity.",
      },
    ],
    pricingNote:
      "Campaign management retainers typically start from ₹15,000 per month (excluding ad spend paid directly to Google or Meta).",
    faqs: [
      {
        question: "Do we pay ad spend directly to Google or Meta?",
        answer:
          "Yes. Your ad account stays in your business name and you pay platforms directly, ensuring complete transparency.",
      },
    ],
    relatedSlugs: ["search-engine-optimization", "branding-design", "website-development"],
  },
  {
    slug: "branding-design",
    title: "Branding & UI/UX Design",
    shortTitle: "Branding & Design",
    category: "marketing",
    summary:
      "Editorial visual systems, brand guidelines, and human-centric interface design that give Indian businesses a credible, distinctive digital presence.",
    seoTitle: "UI/UX Design & Branding Services India | TechbyHIT",
    seoDescription:
      "Human-centric UI/UX design and brand identity services in India. Clean typography, structured design systems, and accessible web interfaces.",
    heroHeadline: "Design systems that feel intentional, credible, and unmistakably yours.",
    heroSubheadline:
      "We move businesses away from generic templates toward clear typography, purposeful whitespace, and interfaces users trust.",
    problemsSolved: [
      "Inconsistent colours, fonts, and layouts across website pages and marketing assets.",
      "Cluttered interfaces that overwhelm visitors instead of guiding them to an action.",
      "Poor colour contrast and small text that make mobile reading uncomfortable.",
    ],
    scope: [
      "Visual direction, typography pairing, and colour token systems",
      "Wireframing and page-by-page layout composition",
      "Accessible UI component design (WCAG 2.2 AA contrast and focus states)",
      "Design handoff ready for Next.js and Tailwind CSS",
    ],
    deliverables: [
      "Design tokens (colour, typography, spacing, borders)",
      "Responsive page layouts for desktop and mobile",
      "Reusable UI component specifications",
    ],
    technologies: ["Figma", "Tailwind CSS", "Design Tokens", "WCAG 2.2 AA"],
    processSteps: [
      {
        title: "Brand & Audience Alignment",
        detail: "Define the tone, visual hierarchy, and trust signals your buyers expect.",
      },
      {
        title: "Information Architecture",
        detail: "Map page sections around real visitor questions.",
      },
      {
        title: "Visual System",
        detail: "Establish typography, spacing, and surface rules.",
      },
      {
        title: "Interactive Review",
        detail: "Validate contrast, readability, and mobile ergonomics before build.",
      },
    ],
    pricingNote:
      "UI/UX and brand system engagements typically start from ₹25,000 as standalone work or are bundled into full website builds.",
    faqs: [
      {
        question: "Can you work with our existing logo?",
        answer:
          "Yes. We preserve genuine brand assets like your existing logo and build a modern web design system around them.",
      },
    ],
    relatedSlugs: ["website-development", "website-redesign", "digital-marketing"],
  },
  {
    slug: "website-maintenance",
    title: "Website Maintenance & Support",
    shortTitle: "Maintenance",
    category: "development",
    summary:
      "Reliable post-launch care for Next.js and modern web applications: dependency updates, security checks, uptime monitoring, and content updates.",
    seoTitle: "Website Maintenance & Support Services India | TechbyHIT",
    seoDescription:
      "Ongoing website maintenance, security updates, performance monitoring, and content support for Indian businesses.",
    heroHeadline: "Steady technical care so your website stays fast, secure, and current.",
    heroSubheadline:
      "Launch is the start, not the finish. We handle routine updates, security headers, broken-link checks, and small page additions.",
    problemsSolved: [
      "Websites neglected after launch until dependencies break or security issues appear.",
      "Waiting weeks for simple text, pricing, or service page updates.",
      "Unmonitored form failures causing missed customer enquiries.",
    ],
    scope: [
      "Scheduled dependency and security vulnerability checks",
      "Monthly broken-link, form delivery, and Core Web Vitals spot checks",
      "Minor content, service, and article publishing support",
      "Priority email and WhatsApp technical support",
    ],
    deliverables: [
      "Monthly maintenance summary",
      "Verified form and uptime checks",
      "Up-to-date dependencies and security patches",
    ],
    technologies: ["Next.js", "Node.js", "Git", "Playwright", "Google Search Console"],
    processSteps: [
      {
        title: "Baseline Audit",
        detail: "Review current hosting, repository, forms, and Search Console health.",
      },
      {
        title: "Monthly Care Cycle",
        detail: "Apply updates, test critical user journeys, and verify backups.",
      },
      {
        title: "On-Demand Updates",
        detail: "Handle agreed content and landing page adjustments promptly.",
      },
    ],
    pricingNote:
      "Maintenance plans typically start from ₹6,000 per month depending on update frequency and application complexity.",
    faqs: [
      {
        question: "Do you maintain websites you did not originally build?",
        answer:
          "We can maintain modern React, Next.js, and clean static/Node.js websites after an initial codebase audit.",
      },
    ],
    relatedSlugs: ["website-development", "technical-seo", "website-redesign"],
  },
  {
    slug: "software-development",
    title: "Custom Web Applications & SaaS Engineering",
    shortTitle: "Web Applications",
    category: "development",
    summary:
      "Full-cycle custom web applications, B2B portals, and SaaS MVPs built with Next.js, TypeScript, Node.js, and structured data validation.",
    seoTitle: "Custom Web Application & SaaS Development India | TechbyHIT",
    seoDescription:
      "Custom web application and SaaS MVP engineering in India. Product discovery, modular architecture, APIs, and scalable TypeScript builds.",
    heroHeadline: "Practical web software engineered around your real business workflows.",
    heroSubheadline:
      "From internal workflow portals to customer-facing SaaS products, we map requirements clearly, prototype user flows, and build maintainable TypeScript systems.",
    problemsSolved: [
      "Teams running critical quoting, onboarding, or tracking processes on fragmented spreadsheets.",
      "Early-stage founders struggling with brittle prototypes that cannot scale cleanly.",
      "Software built without clear API validation, error handling, or security headers.",
    ],
    scope: [
      "Product discovery workshops and functional specification mapping",
      "Modular Next.js, React, and Node.js architecture design",
      "Database schema planning, role workflows, and REST API endpoints",
      "Automated end-to-end testing with Playwright and strict TypeScript checks",
    ],
    deliverables: [
      "Product architecture blueprint and data model",
      "Production TypeScript codebase with documented APIs",
      "Automated test suite covering core user journeys",
      "Deployment configuration and technical handover documentation",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Node.js", "PostgreSQL", "Zod", "Playwright"],
    processSteps: [
      {
        title: "Product Discovery",
        detail: "Clarify user roles, core workflows, and edge cases before writing code.",
      },
      {
        title: "Architecture & Prototyping",
        detail: "Validate clickable UI flows and define API contracts.",
      },
      {
        title: "Iterative Engineering",
        detail: "Deliver working milestones weekly with strict type safety.",
      },
      {
        title: "QA & Deployment",
        detail: "Run browser tests, security checks, and production rollout.",
      },
    ],
    pricingNote:
      "Custom web applications and SaaS MVPs are scoped by feature set, typically starting from ₹1,25,000.",
    faqs: [
      {
        question: "Can we start with a focused MVP before building everything?",
        answer:
          "Yes. We strongly recommend scoping an MVP around the 2 or 3 workflows that deliver immediate value, then iterating based on real user feedback.",
      },
      {
        question: "Do you handle discovery and wireframing before development?",
        answer:
          "Yes. Every custom software build begins with user flow mapping and wireframes so scope is aligned before engineering starts.",
      },
    ],
    relatedSlugs: ["nextjs-development", "ui-ux-design", "website-maintenance"],
  },
  {
    slug: "ui-ux-design",
    title: "Product & UI/UX Design Systems",
    shortTitle: "UI/UX Design",
    category: "marketing",
    summary:
      "Human-centric UX research, information architecture, wireframes, interactive prototypes, and scalable design systems for web and software products.",
    seoTitle: "Product & UI/UX Design Agency in India | TechbyHIT",
    seoDescription:
      "UI/UX design services in India: user journey mapping, wireframing, Figma prototypes, UX audits, and accessible design systems.",
    heroHeadline: "Design the complete customer experience, not just isolated screens.",
    heroSubheadline:
      "We structure intuitive navigation, clarify product messaging, and build reusable component systems that convert visitors without visual clutter.",
    problemsSolved: [
      "High drop-offs on landing pages or sign-up flows caused by confusing navigation.",
      "Developers guessing spacing, states, and mobile behaviour because no design system exists.",
      "Interfaces that look polished on wide monitors but break down on 375px Indian mobile screens.",
    ],
    scope: [
      "UX audits of existing websites or web applications",
      "Information architecture (IA) and user journey flowcharts",
      "Low-fidelity wireframes and clickable interactive prototypes",
      "Reusable UI style guides, colour tokens, and WCAG 2.2 AA accessibility specs",
    ],
    deliverables: [
      "User flowcharts and information architecture map",
      "Responsive wireframes and high-fidelity screen designs",
      "Design token and reusable component library specification",
      "Clean developer handoff documentation",
    ],
    technologies: ["Figma", "Information Architecture", "Design Tokens", "WCAG 2.2 AA"],
    processSteps: [
      {
        title: "UX Audit & Discovery",
        detail: "Identify friction points in your current buyer or product journey.",
      },
      {
        title: "Flows & Wireframes",
        detail: "Map screen hierarchy and mobile-first layouts before styling.",
      },
      {
        title: "Visual System & Prototyping",
        detail: "Apply typography, spacing, and interactive states for review.",
      },
      {
        title: "Developer Handoff",
        detail: "Deliver responsive specs ready for Next.js and Tailwind CSS.",
      },
    ],
    pricingNote:
      "Standalone UX audits and design systems typically start from ₹30,000, scaling with screen count and prototype depth.",
    faqs: [
      {
        question: "What deliverables do we receive from a UI/UX engagement?",
        answer:
          "You receive user journey flowcharts, wireframes, high-fidelity desktop and mobile screens, a reusable UI style guide, and clickable prototypes.",
      },
    ],
    relatedSlugs: ["branding-design", "website-development", "software-development"],
  },
  {
    slug: "business-automation",
    title: "Business Workflow Automation & API Integrations",
    shortTitle: "Business Automation",
    category: "development",
    summary:
      "Replace repetitive manual copy-pasting and disconnected spreadsheets with validated web forms, webhook integrations, and structured operational flows.",
    seoTitle: "Business Workflow Automation & API Integration India | TechbyHIT",
    seoDescription:
      "Practical workflow automation and API integration services for Indian MSMEs and growing teams using Node.js, TypeScript, and clean web workflows.",
    heroHeadline: "Connect your website, enquiries, and daily operations without manual rework.",
    heroSubheadline:
      "We help Indian businesses replace fragile manual handoffs with reliable webhook triggers, automated notifications, and structured API integrations.",
    problemsSolved: [
      "Customer enquiries lost across email threads, Excel sheets, and WhatsApp messages.",
      "Staff spending hours manually re-entering form or order details into internal tools.",
      "Broken third-party connector scripts failing silently without validation or error handling.",
    ],
    scope: [
      "Workflow audit across existing enquiry, quoting, and notification steps",
      "Validated Node.js API Route Handlers and webhook receivers",
      "Email, calendar, and CRM/spreadsheet integration architecture",
      "Rate limiting, retry safety, and input sanitization",
    ],
    deliverables: [
      "Documented integration workflow diagram",
      "Typed Node.js API endpoints with Zod validation",
      "Automated test checks covering valid and invalid payloads",
    ],
    technologies: ["Node.js", "TypeScript", "Next.js APIs", "Zod", "REST Webhooks"],
    processSteps: [
      {
        title: "Workflow Mapping",
        detail: "Identify where manual copy-pasting or delayed responses cost your team time.",
      },
      {
        title: "API & Schema Design",
        detail: "Define strict validation rules and failure fallbacks.",
      },
      {
        title: "Build & Verify",
        detail: "Implement endpoints and test edge cases end to end.",
      },
    ],
    pricingNote:
      "Focused workflow automation and API integration sprints typically start from ₹25,000 depending on the systems connected.",
    faqs: [
      {
        question: "Do we need an expensive enterprise ERP to automate enquiries?",
        answer:
          "No. Most Indian MSMEs benefit from lightweight Node.js API routes that validate leads, send clean notifications, and connect cleanly to tools you already use.",
      },
    ],
    relatedSlugs: ["software-development", "website-development", "website-maintenance"],
  },
];

function inferPillar(service: ServiceItem): ServicePillar {
  if (service.pillar) return service.pillar;
  if (service.slug.includes("design")) return "design";
  if (service.category === "marketing") return "marketing";
  return "technology";
}

export const services: ServiceItem[] = [...baseServices, ...extendedServices].map(
  (service) => ({
    ...service,
    pillar: inferPillar(service),
  })
);

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return services.find((service) => service.slug === slug);
}

export function getServicesByPillar(pillar: ServicePillar): ServiceItem[] {
  return services.filter((service) => service.pillar === pillar);
}
