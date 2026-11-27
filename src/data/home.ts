import type { IndustryItem, TechnologyItem } from "@/types";

export const whatWeDoRows = [
  {
    number: "01",
    title: "Web development",
    slug: "website-development",
    summary:
      "Fast, server-rendered business websites engineered with Next.js and TypeScript for mobile networks across India.",
    deliverables: "Responsive UI, semantic HTML, technical SEO, validated enquiry forms",
    visualTag: "INTERFACE + NEXT.JS CORE",
  },
  {
    number: "02",
    title: "Software and application development",
    slug: "software-development",
    summary:
      "Custom web portals, B2B tools, and SaaS MVPs built around your actual operational workflows.",
    deliverables: "Discovery specification, data architecture, typed Node.js APIs, Playwright QA",
    visualTag: "MODULAR APPLICATION STACK",
  },
  {
    number: "03",
    title: "UI/UX and product design",
    slug: "ui-ux-design",
    summary:
      "User research, information architecture, wireframes, interactive prototypes, and accessible design systems.",
    deliverables: "User journey flowcharts, Figma systems, WCAG 2.2 AA tokens",
    visualTag: "DESIGN LABORATORY & TOKENS",
  },
  {
    number: "04",
    title: "Search engine optimization",
    slug: "search-engine-optimization",
    summary:
      "Technical SEO, India-focused search intent mapping, local SEO, and Search Console diagnostics without spam.",
    deliverables: "Keyword-to-page map, schema markup, canonical & speed fixes",
    visualTag: "SEARCH DISCOVERY GRAPH",
  },
  {
    number: "05",
    title: "Digital marketing",
    slug: "digital-marketing",
    summary:
      "Focused Google Search Ads, conversion landing pages, and clear enquiry attribution built around real leads.",
    deliverables: "Search campaigns, negative keyword hygiene, GA4 conversion setup",
    visualTag: "CONVERSION FUNNEL ARCHITECTURE",
  },
  {
    number: "06",
    title: "Business automation",
    slug: "business-automation",
    summary:
      "Validated webhooks, automated enquiry routing, and clean API integrations that reduce manual data entry.",
    deliverables: "Typed Node.js route handlers, rate limiting, notification pipelines",
    visualTag: "WORKFLOW & API PIPELINE",
  },
  {
    number: "07",
    title: "E-commerce development",
    slug: "ecommerce-development",
    summary:
      "Lightweight online storefronts for Indian D2C brands and retailers designed for fast mobile browsing and checkout.",
    deliverables: "Catalog & category SEO, Indian payment gateway hooks, fast product pages",
    visualTag: "MOBILE COMMERCE STOREFRONT",
  },
  {
    number: "08",
    title: "Maintenance and technical support",
    slug: "website-maintenance",
    summary:
      "Dependable post-launch care covering dependency updates, security checks, uptime monitoring, and page updates.",
    deliverables: "Monthly care checks, broken-link audits, priority support",
    visualTag: "RELIABILITY & CONTINUOUS CARE",
  },
] as const;

export const sixStageProcess = [
  {
    step: "01",
    title: "Understand",
    whatHappens:
      "We examine your business model, existing website or workflow, and how Indian customers search for your services.",
    whyItMatters:
      "Building before understanding the real bottleneck wastes both budget and months of launch time.",
    customerReceives: "Discovery summary, gap notes, and clear problem framing.",
    decisionsMade: "Target audience priorities, core conversion actions, and success criteria.",
    whatComesNext: "Translating findings into structure, scope, and INR estimates.",
  },
  {
    step: "02",
    title: "Define",
    whatHappens:
      "We map pages, search intent, required features, technical stack choices, and milestone schedules.",
    whyItMatters:
      "Locking information architecture upfront prevents keyword cannibalization and mid-project scope creep.",
    customerReceives: "Sitemap, keyword-to-page plan, and itemized INR milestone scope.",
    decisionsMade: "Page hierarchy, integrations, and Phase 1 versus Phase 2 boundaries.",
    whatComesNext: "Translating the sitemap into visual wireframes and design systems.",
  },
  {
    step: "03",
    title: "Design",
    whatHappens:
      "We craft mobile-first wireframes, editorial typography rules, colour tokens, and interactive prototypes.",
    whyItMatters:
      "Reviewing clickable layouts early ensures clarity and contrast before full frontend engineering begins.",
    customerReceives: "Wireframes, component specifications, and responsive screen designs.",
    decisionsMade: "Visual hierarchy, copy placement, and interactive states.",
    whatComesNext: "Converting approved design tokens and components into production code.",
  },
  {
    step: "04",
    title: "Develop",
    whatHappens:
      "We build server-rendered Next.js pages, TypeScript modules, validated Node.js APIs, and lazy-loaded 3D scenes.",
    whyItMatters:
      "Clean, typed, server-rendered code gives Indian mobile visitors fast loads and Googlebot readable HTML.",
    customerReceives: "Staging preview link and clean Git repository progress.",
    decisionsMade: "Component boundaries, caching rules, and security headers.",
    whatComesNext: "End-to-end verification across devices, forms, and search metadata.",
  },
  {
    step: "05",
    title: "Test and launch",
    whatHappens:
      "We run Playwright browser checks from 320px to 1920px, verify 301 redirects, and submit the XML sitemap.",
    whyItMatters:
      "Rigorous pre-launch QA protects existing Google rankings and prevents broken enquiry forms.",
    customerReceives: "Production deployment, Search Console verification, and handover guide.",
    decisionsMade: "Redirect finalization, DNS cutover, and analytics verification.",
    whatComesNext: "Monitoring real-world indexing, speed, and customer enquiries.",
  },
  {
    step: "06",
    title: "Improve",
    whatHappens:
      "We review Search Console queries, user flow bottlenecks, dependency health, and publish new high-value guides.",
    whyItMatters:
      "Websites compound in value when technical health and content evolve alongside customer questions.",
    customerReceives: "Ongoing maintenance checks, SEO refinements, and feature iterations.",
    decisionsMade: "Content expansion topics and conversion adjustments.",
    whatComesNext: "Steady organic growth and dependable technical stability.",
  },
] as const;

export const industries: IndustryItem[] = [
  {
    slug: "startups",
    name: "Startups",
    summary:
      "Product-led websites, MVP web applications, and technical SEO foundations that explain what you built clearly and convert early adopters.",
    challenges: [
      "Unclear positioning that leaves first-time visitors unsure what your product actually does.",
      "Client-side rendered marketing pages that fail to index or rank for category searches.",
      "Slow iteration cycles when founders need to test new messaging or pricing pages.",
    ],
    approach: [
      "Server-rendered Next.js pages with interactive product breakdowns and crisp copy.",
      "Modular design systems so new landing pages ship without breaking consistency.",
      "Focused enquiry and pilot request flows without unnecessary friction.",
    ],
    recommendedServices: ["nextjs-development", "software-development", "ui-ux-design"],
  },
  {
    slug: "local-service-businesses",
    name: "Local service businesses",
    summary:
      "Fast, trustworthy websites and honest local SEO for clinics, salons, home services, repair specialists, and regional service providers across India.",
    challenges: [
      "Relying only on social profiles or word of mouth while competitors capture local Google searches.",
      "Inconsistent phone numbers and service areas across business listings.",
      "Slow mobile sites where customers struggle to tap Call or WhatsApp.",
    ],
    approach: [
      "Clear service pages structured around genuine city and neighbourhood search intent.",
      "One-tap telephone, WhatsApp, and simple enquiry forms tailored for Indian mobile users.",
      "Accurate schema markup and consistent NAP details without fake addresses.",
    ],
    recommendedServices: ["local-seo", "website-development", "website-maintenance"],
  },
  {
    slug: "msmes",
    name: "MSMEs",
    summary:
      "Credible B2B company portals, HTML product catalogs, and lead automation for Indian manufacturers, wholesalers, and industrial suppliers.",
    challenges: [
      "Technical catalogs trapped inside heavy PDFs that procurement teams cannot scan on mobile.",
      "Outdated websites from years ago with broken forms and zero Search Console tracking.",
      "Manual email and WhatsApp lead chaos causing missed B2B RFQs.",
    ],
    approach: [
      "Crawlable HTML specification pages and structured quote enquiry forms with INR scopes.",
      "Automated enquiry notifications and clean routing into your team's inbox.",
      "Modern website redesigns protected with permanent 301 redirects.",
    ],
    recommendedServices: ["website-redesign", "business-automation", "search-engine-optimization"],
  },
  {
    slug: "ecommerce-companies",
    name: "E-commerce companies",
    summary:
      "Mobile-first D2C storefronts and category SEO systems engineered for Indian 4G connections and high checkout completion.",
    challenges: [
      "Bloated storefront themes taking 5+ seconds to load on mid-range Android devices.",
      "Rising paid ad costs with poor organic discovery across product categories.",
      "Duplicate filter URLs diluting Google crawl efficiency.",
    ],
    approach: [
      "Lightweight Next.js storefronts with optimized AVIF/WebP imagery and clean typography.",
      "Search-structured category pages and product schema markup.",
      "Streamlined cart and Indian payment gateway integration guidance.",
    ],
    recommendedServices: ["ecommerce-development", "search-engine-optimization", "digital-marketing"],
  },
  {
    slug: "educational-institutions",
    name: "Educational institutions",
    summary:
      "Clear course structures, accessible typography, and parent/student enquiry workflows for institutes, academies, and EdTech teams.",
    challenges: [
      "Dense syllabus and fee tables that break on 375px smartphone screens.",
      "Confusing admission forms causing prospective students to drop off.",
      "Outdated event and programme pages hurting trust.",
    ],
    approach: [
      "WCAG 2.2 AA accessible layouts with clear programme comparison tables.",
      "Structured FAQ sections addressing admissions, schedules, and eligibility.",
      "Fast static generation for evergreen course and syllabus pages.",
    ],
    recommendedServices: ["website-development", "ui-ux-design", "local-seo"],
  },
  {
    slug: "professional-service-providers",
    name: "Professional service providers",
    summary:
      "Calm, authoritative digital presence for chartered accountants, law practices, architects, consultants, and medical clinics.",
    challenges: [
      "Generic corporate templates that fail to communicate domain expertise.",
      "Poor readability and low colour contrast across dense service descriptions.",
      "Lack of structured educational guides to earn client trust before a call.",
    ],
    approach: [
      "Editorial Swiss-inspired typography that reads like a thoughtful publication.",
      "Practice-area pages paired with practical knowledge articles.",
      "Confidential, validated consultation enquiry forms.",
    ],
    recommendedServices: ["branding-design", "website-development", "search-engine-optimization"],
  },
  {
    slug: "established-enterprises",
    name: "Established enterprises",
    summary:
      "Legacy website modernization, technical SEO migrations, workflow automation, and performance engineering for established companies.",
    challenges: [
      "Accumulated security debt, exposed legacy portals, and fragile third-party scripts.",
      "Fear of losing organic search rankings during a large platform migration.",
      "Multiple disconnected marketing pages lacking a unified design system.",
    ],
    approach: [
      "Complete technical and URL audit before rebuilding, with strict 301/410 status hygiene.",
      "Unified Next.js App Router architecture with strict TypeScript and CSP headers.",
      "Reusable design tokens and documented codebase handover.",
    ],
    recommendedServices: ["website-redesign", "technical-seo", "software-development"],
  },
];

export const technologies: TechnologyItem[] = [
  {
    name: "Next.js (App Router)",
    category: "Frontend + Rendering",
    businessBenefit:
      "Renders complete HTML on the server so pages load fast on Indian mobile networks and index reliably on Google.",
    useCases: ["Company websites", "Service portals", "Content hubs", "E-commerce frontends"],
  },
  {
    name: "React & TypeScript",
    category: "Frontend Engineering",
    businessBenefit:
      "Catch bugs before launch with strict typing while keeping interactive UI components modular and maintainable.",
    useCases: ["Interactive estimators", "Multi-step planners", "Custom web apps"],
  },
  {
    name: "Three.js & React Three Fiber",
    category: "Interactive 3D",
    businessBenefit:
      "Communicates complex software and web architectures visually with lazy loading, adaptive DPR, and static fallbacks.",
    useCases: ["Hero architecture sculptures", "Exploded system diagrams", "Product views"],
  },
  {
    name: "Node.js, REST APIs & Zod",
    category: "Backend & Validation",
    businessBenefit:
      "Handles form validation, rate limiting, and webhook integrations securely inside Next.js Route Handlers.",
    useCases: ["Lead generation APIs", "Workflow automation", "Input sanitization"],
  },
  {
    name: "Tailwind CSS & Motion / GSAP",
    category: "Design System & Motion",
    businessBenefit:
      "Enforces design tokens with minimal CSS payloads while pairing ScrollTrigger choreography with reduced-motion support.",
    useCases: ["Design token systems", "Responsive layouts", "Scroll storytelling"],
  },
  {
    name: "Databases, Cloud & Playwright",
    category: "Data & Infrastructure",
    businessBenefit:
      "Supports scalable PostgreSQL/structured data, HTTPS edge deployments, and automated E2E verification across viewports.",
    useCases: ["End-to-end form tests", "Responsive QA", "Production hosting"],
  },
];

export const indiaGrowthPoints = [
  {
    title: "Mobile-first reality across 4G & budget Androids",
    description:
      "Most Indian buyers discover businesses on mid-range smartphones. We keep initial HTML server-rendered, defer nonessential scripts, and test at 320px and 375px.",
  },
  {
    title: "Budget-conscious technology choices in INR",
    description:
      "We recommend stacks that avoid inflated monthly licensing lock-in and provide transparent INR planning ranges before writing code.",
  },
  {
    title: "WhatsApp and telephone alongside web forms",
    description:
      "Indian B2B and local buyers frequently prefer messaging on WhatsApp or calling directly. Every conversion path supports form, WhatsApp, and phone.",
  },
  {
    title: "Local and pan-India search intent",
    description:
      "We map genuine commercial and informational queries across Google India without creating spammy duplicate city-swap pages or claiming fake local offices.",
  },
  {
    title: "Regional and multilingual readiness",
    description:
      "Clean Next.js routing and semantic UTF-8 typography support future English + regional Indian language expansion cleanly whenever your audience requires it.",
  },
  {
    title: "Fast, uncluttered digital commerce",
    description:
      "D2C shoppers leave slow stores. Optimized AVIF/WebP imagery and streamlined product discovery help turn mobile visits into completed orders.",
  },
] as const;

export const whyTechByHit = [
  {
    title: "Direct communication with engineers and strategists",
    description:
      "No layers of account managers translating technical details inaccurately. You speak directly with the people designing and building your product.",
  },
  {
    title: "Clear project scopes and zero fake guarantees",
    description:
      "We never promise overnight #1 Google rankings or invented ROI numbers. Every engagement defines concrete deliverables, timelines, and INR ranges upfront.",
  },
  {
    title: "Practical technology decisions over hype",
    description:
      "We pick proven tools like Next.js, TypeScript, and Node.js that your business can maintain long term, and use 3D only where it clarifies the story.",
  },
  {
    title: "Full code ownership and post-launch support",
    description:
      "Your domain, hosting, analytics, and source code remain 100% yours, backed by clean handover documentation and optional ongoing care.",
  },
] as const;

export const internalProducts = [
  {
    label: "Internal Planning Tool",
    title: "TechbyHIT Scope & INR Architecture Planner",
    whyCreated:
      "Indian founders often get wildly inconsistent website quotes with no breakdown of what changes the price.",
    howItWorks:
      "Interactive scope configurator mapping project type, optional SEO/3D modules, and delivery pace to indicative INR brackets and concrete deliverables.",
    availability: "Live and free to use",
    technologies: ["React", "TypeScript", "Next.js"],
    href: "/estimator",
    ctaLabel: "Open Scope Estimator",
  },
  {
    label: "Open Engineering Showcase",
    title: "TechbyHIT 2.0 WebGL & Next.js Reference Architecture",
    whyCreated:
      "Demonstrates how creative 3D WebGL storytelling and strict India technical SEO can coexist without slowing down mobile page loads.",
    howItWorks:
      "Pairs server-rendered App Router pages with lazily loaded Three.js scenes, IntersectionObserver pause control, and zero-WebGL static fallbacks.",
    availability: "Live on techbyhit.com",
    technologies: ["Next.js 16", "Three.js", "GSAP ScrollTrigger", "Playwright"],
    href: "/case-studies/techbyhit-platform-rebuild",
    ctaLabel: "Read Architecture Notes",
  },
  {
    label: "Interactive Design System",
    title: "TechbyHIT Editorial Design Lab",
    whyCreated:
      "Helps prospective clients inspect our typography scale, wireframe-to-UI transitions, and accessible colour tokens before commissioning design work.",
    howItWorks:
      "Live browser playground inside our UI/UX service page demonstrating fluid clamp scales, wireframe toggles, and contrast-verified surface pairs.",
    availability: "Live inside UI/UX Design page",
    technologies: ["Space Grotesk", "DM Sans", "CSS Tokens", "WCAG 2.2 AA"],
    href: "/services/ui-ux-design#design-lab",
    ctaLabel: "Explore Design Lab",
  },
] as const;

export const engineeringCommitments = [
  {
    label: "Architecture",
    value: "Server-Rendered HTML",
    detail: "Next.js App Router pages indexed cleanly on Google India without client-side delays.",
  },
  {
    label: "Ownership",
    value: "100% Client Control",
    detail: "Domains, hosting, analytics, and source code remain under your business accounts.",
  },
  {
    label: "Pricing",
    value: "Transparent INR Scope",
    detail: "Itemized milestones and deliverables agreed in writing before engineering begins.",
  },
  {
    label: "Coverage",
    value: "Pan-India Remote",
    detail: "Collaborating with founders across Delhi NCR, Mumbai, Bengaluru, Pune, and tier-2 hubs.",
  },
] as const;

export const engagementModels = [
  {
    code: "MODEL 01",
    title: "Fixed-Scope Launch",
    bestFor: "Company websites, website redesigns, and focused D2C storefronts with defined pages.",
    pricingGuide: "From ₹35,000 (INR milestone split)",
    cadence: "3 to 6 weeks delivery",
    highlights: [
      "Discovery & information architecture lock-in",
      "Custom Next.js + TypeScript responsive build",
      "Technical SEO, schema, and 301 redirect setup",
      "Playwright QA & post-launch handover walkthrough",
    ],
    ctaLabel: "Scope a Fixed Build",
    href: "/estimator",
  },
  {
    code: "MODEL 02",
    title: "Dedicated Product & Growth Pod",
    bestFor: "Growing startups, SaaS teams, and MSMEs needing ongoing engineering plus organic SEO.",
    pricingGuide: "From ₹18,000 / month retainer",
    cadence: "Monthly sprint cycles",
    highlights: [
      "Continuous technical SEO & Search Console tracking",
      "New service landing pages & educational content",
      "Google Search Ads & conversion rate refinement",
      "Routine security updates & priority WhatsApp support",
    ],
    ctaLabel: "Discuss Monthly Pod",
    href: "/contact?service=Search%20Engine%20Optimization%20(SEO)",
  },
  {
    code: "MODEL 03",
    title: "Discovery, UX & Technical Audit",
    bestFor: "Teams planning a major rebuild or diagnosing slow performance and low organic enquiries.",
    pricingGuide: "From ₹20,000 one-time sprint",
    cadence: "1 to 2 weeks turnaround",
    highlights: [
      "Full crawl, Core Web Vitals, and security surface audit",
      "UX friction analysis & wireframe recommendations",
      "Old-to-new URL mapping to protect search rankings",
      "Actionable engineering & SEO implementation roadmap",
    ],
    ctaLabel: "Request an Audit Sprint",
    href: "/contact?service=Technical%20SEO",
  },
] as const;

export const homepageFaqs = [
  {
    question: "How much does website development cost in India?",
    answer:
      "A focused, custom-built Next.js business website typically starts around ₹35,000, while larger multi-service websites, e-commerce stores, or custom web applications range from ₹65,000 to ₹2,50,000+ depending on scope and integrations. Use our interactive Project Planner or Scope Estimator for an indicative breakdown.",
  },
  {
    question: "How long does development take?",
    answer:
      "Focused company websites typically take 3 to 5 weeks from finalized scope and content. E-commerce storefronts and custom web applications usually take 5 to 8+ weeks including QA testing.",
  },
  {
    question: "Can you redesign an existing website?",
    answer:
      "Yes. We audit your existing indexed URLs, preserve valuable content, build permanent 301 redirects for moved paths, and rebuild on Next.js without sacrificing search equity.",
  },
  {
    question: "Do you provide SEO services?",
    answer:
      "Yes. We offer technical SEO audits, India-focused keyword and content architecture, on-page optimization, local SEO hygiene, and Search Console measurement without fake ranking guarantees.",
  },
  {
    question: "Who owns the source code?",
    answer:
      "You do, 100%. Domains, hosting accounts, analytics properties, and custom source code remain under your business ownership upon completion.",
  },
  {
    question: "Can you maintain an existing website?",
    answer:
      "Yes. After an initial codebase audit, we provide ongoing maintenance for modern React, Next.js, and Node.js websites covering dependency updates, security checks, and content updates.",
  },
  {
    question: "Do you work remotely across India?",
    answer:
      "Yes. TechbyHIT operates remote-first across India, partnering with businesses in Delhi NCR, Mumbai, Bengaluru, Hyderabad, Pune, Chennai, Ahmedabad, Kolkata, Chandigarh, Punjab, and beyond.",
  },
  {
    question: "Can I request only design or development services?",
    answer:
      "Yes. You can engage us solely for UI/UX design and Figma systems, solely for frontend/Next.js engineering, or for an end-to-end build plus SEO.",
  },
];

// Retain backwards-compatible export alias if referenced
export const lifecyclePillars = whatWeDoRows;
