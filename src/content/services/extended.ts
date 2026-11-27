import type { ServiceItem } from "@/types";

export const extendedServices: ServiceItem[] = [
  {
    slug: "mobile-app-development",
    title: "Mobile Application Development",
    shortTitle: "App Development",
    category: "development",
    pillar: "technology",
    summary:
      "Android, iOS, and cross-platform applications engineered with React Native, Flutter, or progressive web architectures for Indian users.",
    seoTitle: "Mobile App Development Company in India | Android & iOS | TechbyHIT",
    seoDescription:
      "Mobile application development in India covering Android, iOS, React Native, Flutter, UI/UX prototyping, backend APIs, and store publishing.",
    heroHeadline: "Mobile applications engineered for everyday performance on Indian smartphones.",
    heroSubheadline:
      "From discovery and clickable prototypes to React Native or Flutter engineering and Play Store / App Store release, we build dependable apps backed by clean APIs.",
    problemsSolved: [
      "Sluggish cross-platform apps that freeze on mid-range Android devices common across India.",
      "Apps built without offline error states, clean onboarding, or reliable backend synchronization.",
      "Teams unsure whether to invest in React Native, Flutter, or a Progressive Web App first.",
    ],
    subServices: [
      "Android App Development",
      "iOS App Development",
      "React Native & Flutter Cross-Platform",
      "Mobile App UI/UX & Prototyping",
      "Progressive Web Apps (PWA)",
      "Mobile Commerce & Booking Apps",
      "App Modernization & Performance Optimization",
      "Google Play & App Store Release Support",
    ],
    scope: [
      "Product discovery, user flow mapping, and native vs cross-platform architecture decision",
      "Mobile-first UI/UX wireframes and interactive Figma prototypes",
      "Cross-platform React Native or Flutter build connected to typed REST/GraphQL APIs",
      "Device testing across Android and iOS screen sizes and network conditions",
      "App Store and Google Play store listing preparation and release support",
    ],
    deliverables: [
      "Architecture recommendation and functional specification",
      "Responsive mobile UI design system",
      "Production mobile codebase and connected backend API endpoints",
      "Release checklist and post-launch maintenance plan",
    ],
    technologies: ["React Native", "Flutter", "TypeScript", "Node.js", "REST APIs"],
    processSteps: [
      {
        title: "Discovery & Platform Choice",
        detail: "Decide between PWA, React Native, or Flutter based on your budget and device features.",
      },
      {
        title: "Prototyping & API Design",
        detail: "Design intuitive touch flows and backend data contracts before full coding.",
      },
      {
        title: "Iterative Build",
        detail: "Ship testable builds across real Android and iOS devices.",
      },
      {
        title: "Store Release & Support",
        detail: "Manage store review readiness, analytics, and ongoing OS updates.",
      },
    ],
    pricingNote:
      "Focused cross-platform MVP mobile applications in India typically start from ₹1,50,000, scaling with custom workflows, maps, payments, or real-time features.",
    faqs: [
      {
        question: "Should we build a Progressive Web App, React Native, or Flutter app?",
        answer:
          "If your users mainly browse services or place simple bookings without deep hardware access, a Next.js PWA can launch faster and cost less. When you need Play Store / App Store distribution, push notifications, or richer native ergonomics, React Native or Flutter is typically the right fit.",
      },
      {
        question: "How much does mobile app development cost in India?",
        answer:
          "A focused MVP with core user flows and backend APIs typically starts from ₹1,50,000 to ₹3,50,000+, while multi-role marketplaces or complex enterprise apps are scoped after discovery.",
      },
    ],
    relatedSlugs: ["software-development", "ui-ux-design", "backend-api-development"],
  },
  {
    slug: "backend-api-development",
    title: "Backend, APIs & Database Engineering",
    shortTitle: "Backend & APIs",
    category: "development",
    pillar: "technology",
    summary:
      "Scalable Node.js services, REST and GraphQL APIs, database architecture, client-product authentication, payment hooks, and third-party integrations.",
    seoTitle: "Backend & API Development Services India | Node.js | TechbyHIT",
    seoDescription:
      "Secure Node.js backend, REST/GraphQL API development, database design, payment gateway integration, and legacy modernization in India.",
    heroHeadline: "Reliable backend engineering and clean APIs that connect your digital ecosystem.",
    heroSubheadline:
      "We architect type-safe Node.js backends, database schemas, and third-party integrations with strict input validation and predictable error handling.",
    problemsSolved: [
      "Fragile backend scripts that drop webhook events, duplicate orders, or fail under traffic spikes.",
      "Unvalidated API endpoints exposing sensitive business or customer data.",
      "Disconnected tools (website, CRM, payments, invoicing) requiring manual data reconciliation.",
    ],
    subServices: [
      "Node.js & Express / Next.js Route Handlers",
      "REST & GraphQL API Design",
      "Database Schema Architecture",
      "Authentication Systems for Client Products",
      "Payment Gateway Integrations (Razorpay / Cashfree)",
      "Real-Time WebSocket & Notification Services",
    ],
    scope: [
      "Data modeling and relational schema design",
      "Zod schema validation, rate limiting, and structured error logging",
      "Payment webhook verification and order-state integrity",
      "Clean OpenAPI or TypeScript contract documentation",
    ],
    deliverables: [
      "Database schema and migration scripts",
      "Typed API layer with validation and tests",
      "Integration documentation and environment variable checklist",
    ],
    technologies: ["Node.js", "TypeScript", "PostgreSQL", "REST", "GraphQL", "Zod"],
    processSteps: [
      {
        title: "Data & Contract Modeling",
        detail: "Define entities, permissions, and API payloads clearly upfront.",
      },
      {
        title: "Secure Implementation",
        detail: "Build validated routes, webhook verification, and clean logging.",
      },
      {
        title: "Integration & Load QA",
        detail: "Verify failure paths, timeouts, and payment edge cases.",
      },
    ],
    pricingNote:
      "Dedicated backend and API engineering engagements typically start from ₹45,000 depending on integration count and data complexity.",
    faqs: [
      {
        question: "Can you build role-based portals or admin systems for our internal team?",
        answer:
          "Yes. While we removed the unnecessary admin panel from TechbyHIT's public agency site, we engineer secure role-based portals and dashboards as custom client software.",
      },
    ],
    relatedSlugs: ["software-development", "cloud-devops", "business-automation"],
  },
  {
    slug: "cloud-devops",
    title: "Cloud Infrastructure & DevOps",
    shortTitle: "Cloud & DevOps",
    category: "development",
    pillar: "technology",
    summary:
      "Practical cloud deployment, CI/CD pipelines, Docker containerization, SSL/CDN setup, backups, and cost optimization across Vercel, AWS, and GCP.",
    seoTitle: "Cloud Hosting & DevOps Consulting India | TechbyHIT",
    seoDescription:
      "Cloud deployment, CI/CD automation, Docker, SSL/CDN configuration, backups, and infrastructure optimization for Indian startups and SMEs.",
    heroHeadline: "Predictable deployments, clean backups, and controlled cloud bills.",
    heroSubheadline:
      "We help Indian teams move away from fragile FTP uploads to reproducible CI/CD pipelines, automated SSL, and cost-aware hosting.",
    problemsSolved: [
      "Manual server uploads breaking production websites without rollback paths.",
      "Over-provisioned cloud servers inflating monthly INR hosting bills.",
      "Missing database backups, expired SSL certificates, or exposed environment secrets.",
    ],
    subServices: [
      "Cloud Deployment (Vercel, AWS, Google Cloud, Azure)",
      "CI/CD Pipeline Implementation",
      "Docker Containerization & Environment Management",
      "CDN, Caching & Domain/DNS Configuration",
      "Automated Backups & Disaster Recovery Planning",
    ],
    scope: [
      "Infrastructure audit and environment separation (staging vs production)",
      "Automated build, lint, test, and deployment workflows",
      "HTTPS, HSTS, CDN caching, and secret management setup",
      "Backup verification and cloud cost optimization review",
    ],
    deliverables: [
      "Reproducible deployment configuration and CI pipeline",
      "DNS, SSL, and security header setup",
      "Rollback playbook and environment documentation",
    ],
    technologies: ["Vercel", "AWS", "Google Cloud", "Docker", "GitHub Actions", "Cloudflare"],
    processSteps: [
      {
        title: "Infrastructure Audit",
        detail: "Review current hosting, DNS, secrets, and spending.",
      },
      {
        title: "Pipeline Automation",
        detail: "Configure staging previews, automated checks, and zero-downtime deploys.",
      },
      {
        title: "Hardening & Handover",
        detail: "Verify backups, alerts, and cost budgets under your account.",
      },
    ],
    pricingNote:
      "Cloud setup and CI/CD sprints typically start from ₹25,000, with infrastructure bills paid directly to your cloud provider.",
    faqs: [
      {
        question: "Do cloud hosting accounts stay in our company's name?",
        answer:
          "Yes, always. We set up AWS, GCP, or Vercel accounts under your business billing details so you retain full ownership.",
      },
    ],
    relatedSlugs: ["website-security", "backend-api-development", "monitoring-intelligence"],
  },
  {
    slug: "google-ads",
    title: "Google Ads Management",
    shortTitle: "Google Ads",
    category: "marketing",
    pillar: "marketing",
    summary:
      "Intent-driven Google Search, Shopping, Display, YouTube, and Performance Max campaigns structured around qualified enquiries and clean tracking.",
    seoTitle: "Google Ads Management Agency in India | TechbyHIT",
    seoDescription:
      "Transparent Google Ads management in India for Search, Shopping, YouTube, and local lead generation. Clear tracking, negative keyword hygiene, and zero fake promises.",
    heroHeadline: "Capture active Indian buyer demand with disciplined Google Ads management.",
    heroSubheadline:
      "We pair tightly structured Search and Shopping campaigns with fast landing pages and verified conversion tracking, separating ad spend cleanly from agency fees.",
    problemsSolved: [
      "Ad spend leaking into irrelevant search queries due to missing negative keywords.",
      "Driving expensive Google clicks onto slow homepages instead of intent-matched landing pages.",
      "Reporting focused on vanity impressions rather than cost per qualified enquiry.",
    ],
    subServices: [
      "Google Search Ads & Local Business Campaigns",
      "Google Shopping & E-Commerce Campaigns",
      "Performance Max & Demand Gen Campaigns",
      "YouTube & Display Remarketing",
      "Google Ads Account Audits & Conversion Tracking",
    ],
    scope: [
      "Business objective, competitor, keyword, and audience research for India",
      "Clean account architecture with tight ad groups and negative keyword lists",
      "Ad copywriting, asset alignment, and dedicated landing page recommendations",
      "GA4 & Google Ads conversion tracking setup and search-term optimization",
    ],
    deliverables: [
      "Full Google Ads campaign build inside your own ad account",
      "Negative keyword list and search-term hygiene logs",
      "Monthly performance report distinguishing ad spend vs management fee",
    ],
    technologies: ["Google Ads", "GA4", "Google Tag Manager", "Looker Studio"],
    metricsExplained: [
      { name: "CTR (Click-Through Rate)", meaning: "How relevant your ad copy is to what users searched." },
      { name: "CPC (Cost Per Click)", meaning: "Average cost paid each time a prospect clicks an ad." },
      { name: "CPL / CPA", meaning: "Cost per qualified lead or customer acquisition after tracking conversions." },
      { name: "ROAS", meaning: "Revenue attributed per rupee spent on e-commerce campaigns." },
    ],
    processSteps: [
      {
        title: "Research & Tracking Audit",
        detail: "Validate keyword intent, landing page readiness, and conversion tags.",
      },
      {
        title: "Campaign Architecture",
        detail: "Structure tightly themed ad groups, geographic targeting, and exclusions.",
      },
      {
        title: "Launch & Search-Term Pruning",
        detail: "Review actual search terms weekly to cut wasted clicks early.",
      },
      {
        title: "Landing & Bid Refinement",
        detail: "Align messaging and bidding strategies around genuine lead quality.",
      },
    ],
    pricingNote:
      "Google Ads management fees start from ₹15,000 per month and are billed separately from your actual ad spend paid directly to Google.",
    faqs: [
      {
        question: "Do you guarantee a specific ROAS or fixed cost per lead?",
        answer:
          "No ethical agency can guarantee auction prices, ROAS, or lead volume because clicks depend on live competition, product pricing, and landing page conversion rates. We commit to disciplined tracking, clean targeting, and transparent optimization.",
      },
      {
        question: "Is my ad budget included in the management fee?",
        answer:
          "No. You pay your media spend directly to Google from your business card or bank account, ensuring 100% visibility into every rupee spent.",
      },
    ],
    relatedSlugs: ["meta-ads", "ppc-performance-marketing", "analytics-tracking"],
  },
  {
    slug: "meta-ads",
    title: "Meta Ads Management (Facebook & Instagram)",
    shortTitle: "Meta Ads",
    category: "marketing",
    pillar: "marketing",
    summary:
      "Structured Facebook and Instagram campaigns combining creative testing, Meta Pixel + Conversions API tracking, and retargeting for Indian brands.",
    seoTitle: "Meta Ads Agency India | Facebook & Instagram Advertising | TechbyHIT",
    seoDescription:
      "Meta Ads management in India for D2C brands and lead generation. Creative testing, Meta Pixel, Conversions API deduplication, and transparent reporting.",
    heroHeadline: "Turn Facebook and Instagram attention into measurable enquiries and sales.",
    heroSubheadline:
      "We manage creative testing, audience segmentation, Meta Pixel, and Conversions API integration with clear explanations of platform attribution.",
    problemsSolved: [
      "Boosting posts randomly with zero funnel structure or conversion tracking.",
      "Under-reported purchases or duplicate events due to missing Conversions API deduplication.",
      "Ad fatigue caused by running the same creative for months without structured testing.",
    ],
    subServices: [
      "Instagram & Facebook Lead Generation Campaigns",
      "D2C Catalog & Advantage+ Shopping Campaigns",
      "Custom & Lookalike Audience Retargeting",
      "Meta Pixel + Conversions API (CAPI) Setup",
      "Creative Testing & Ad Copy Iteration",
    ],
    scope: [
      "Meta Business Manager & ad account verification setup",
      "Campaign structure across prospecting, testing, and retargeting",
      "Meta Pixel + server-side Conversions API with event deduplication",
      "Weekly creative performance analysis and budget reallocation",
    ],
    deliverables: [
      "Structured Meta Ads campaigns inside your Business Manager",
      "Verified Pixel + Conversions API event setup",
      "Creative test matrix and monthly attribution summary",
    ],
    technologies: ["Meta Ads Manager", "Meta Pixel", "Conversions API", "GA4"],
    metricsExplained: [
      { name: "CPM", meaning: "Cost per 1,000 ad impressions across Facebook and Instagram placements." },
      { name: "CTR", meaning: "Share of viewers stopping to click your creative." },
      { name: "CPL / CPA", meaning: "Average ad spend per lead form, WhatsApp message, or purchase." },
      { name: "Attribution Window", meaning: "Explains why Meta view-through numbers often differ from GA4 last-click data." },
    ],
    processSteps: [
      {
        title: "Account & Tracking Setup",
        detail: "Configure Meta Business Manager, domain verification, Pixel, and CAPI.",
      },
      {
        title: "Creative & Offer Strategy",
        detail: "Pair distinct angles (problem, proof, offer) tailored to Indian mobile feeds.",
      },
      {
        title: "Structured Testing",
        detail: "Evaluate thumb-stop rate, CTR, and landing conversion rather than vanity likes.",
      },
      {
        title: "Retargeting & Scaling",
        detail: "Re-engage site visitors and scale winning creative angles prudently.",
      },
    ],
    pricingNote:
      "Meta Ads management retainers start from ₹15,000 per month, excluding ad spend paid directly to Meta.",
    faqs: [
      {
        question: "Why do Meta Ads numbers sometimes differ from Google Analytics?",
        answer:
          "Meta credits conversions across view-through and multi-day click windows, whereas GA4 focuses on website session attribution. We explain both views clearly in monthly reviews.",
      },
    ],
    relatedSlugs: ["google-ads", "social-media-marketing", "analytics-tracking"],
  },
  {
    slug: "ppc-performance-marketing",
    title: "PPC & Cross-Channel Performance Marketing",
    shortTitle: "PPC & Performance",
    category: "marketing",
    pillar: "marketing",
    summary:
      "Unified paid media management across Google Ads, Meta Ads, LinkedIn Ads, and YouTube tied directly to lead quality and conversion rate optimization.",
    seoTitle: "PPC & Performance Marketing Agency in India | TechbyHIT",
    seoDescription:
      "Performance marketing and PPC management in India across Google, Meta, LinkedIn, and YouTube. Reduce wasted spend and improve qualified lead quality.",
    heroHeadline: "Coordinate paid search, social, and landing pages around real acquisition cost.",
    heroSubheadline:
      "Instead of running disconnected ad channels in silos, we align Google, Meta, and LinkedIn campaigns with tailored landing pages and clean UTM attribution.",
    problemsSolved: [
      "Multiple agencies running Google and Meta ads separately without shared attribution.",
      "Cheap leads from social forms that sales teams reject as low-intent.",
      "Paying rising CPCs while sending traffic to unoptimized pages.",
    ],
    subServices: [
      "Google Search, Shopping & YouTube Ads",
      "Meta & LinkedIn B2B Lead Generation",
      "Cross-Channel Budget & Bid Management",
      "Landing Page Alignment & Spend Audits",
    ],
    scope: [
      "Cross-channel media mix planning in INR",
      "Unified UTM naming and conversion event alignment",
      "Ad spend efficiency audit to cut non-converting placements",
      "Landing page conversion optimization",
    ],
    deliverables: [
      "Cross-channel media & budget plan",
      "Standardized UTM tracking sheet",
      "Monthly acquisition and lead-quality review",
    ],
    technologies: ["Google Ads", "Meta Ads", "LinkedIn Campaign Manager", "GA4", "Looker Studio"],
    processSteps: [
      {
        title: "Spend & Funnel Audit",
        detail: "Identify where current ad spend fails to convert into real sales calls.",
      },
      {
        title: "Channel Allocation",
        detail: "Assign high-intent capture to Search and demand creation to Meta/LinkedIn.",
      },
      {
        title: "Iterate & Prune",
        detail: "Reallocate budgets toward campaigns producing qualified enquiries.",
      },
    ],
    pricingNote:
      "Multi-channel PPC management retainers typically start from ₹25,000 per month (excluding platform media spend).",
    faqs: [
      {
        question: "How much ad budget should a small business in India start with?",
        answer:
          "Many Indian service businesses start testing Search or Meta campaigns with ₹20,000 to ₹50,000/month in media spend so there is enough click data to optimize meaningfully.",
      },
    ],
    relatedSlugs: ["google-ads", "meta-ads", "conversion-rate-optimization"],
  },
  {
    slug: "social-media-marketing",
    title: "Social Media Marketing & Brand Presence",
    shortTitle: "Social Media",
    category: "marketing",
    pillar: "marketing",
    summary:
      "Consistent, authentic content calendars, Reels strategy, LinkedIn B2B storytelling, and community management built for real audience trust.",
    seoTitle: "Social Media Marketing Agency in India | Instagram & LinkedIn | TechbyHIT",
    seoDescription:
      "Organic social media strategy, Instagram Reels, LinkedIn B2B marketing, creative production, and community management for Indian businesses.",
    heroHeadline: "Build genuine brand familiarity across Instagram, LinkedIn, and YouTube.",
    heroSubheadline:
      "We help businesses show real expertise, product craft, and customer value through consistent editorial content without fake followers or spam engagement.",
    problemsSolved: [
      "Inconsistent posting with generic festival templates that get zero meaningful engagement.",
      "B2B founders ignoring LinkedIn despite their decision-makers spending time there daily.",
      "Zero link between social content and actual website visits or enquiries.",
    ],
    subServices: [
      "Instagram & Reels Content Strategy",
      "LinkedIn B2B & Founder Positioning",
      "YouTube Shorts & Channel Optimization",
      "Monthly Content Calendars & Community Management",
    ],
    scope: [
      "Profile and content audit across active social platforms",
      "Monthly editorial content calendar aligned with business priorities",
      "Carousel, static graphic, and short-form video scripting/editing",
      "UTM-tracked bio and post links plus monthly analytics review",
    ],
    deliverables: [
      "Channel positioning & visual template system",
      "Monthly content calendar & creative assets",
      "Monthly reach, engagement, and referral traffic summary",
    ],
    technologies: ["Instagram", "LinkedIn", "YouTube", "Figma", "GA4"],
    processSteps: [
      {
        title: "Channel Audit",
        detail: "Review audience fit, visual consistency, and bio conversion paths.",
      },
      {
        title: "Content Pillars",
        detail: "Define 3 to 4 repeatable themes around education, work, and culture.",
      },
      {
        title: "Production & Publishing",
        detail: "Deliver approved batches on schedule with prompt community replies.",
      },
    ],
    pricingNote:
      "Social media retainers typically start from ₹16,000 per month depending on platform count and short-form video volume.",
    faqs: [
      {
        question: "Do you sell follower packages or engagement pods?",
        answer:
          "Never. Fake followers destroy organic reach and damage brand credibility. We focus strictly on real content and targeted distribution.",
      },
    ],
    relatedSlugs: ["content-marketing", "meta-ads", "branding-design"],
  },
  {
    slug: "content-marketing",
    title: "Content Marketing & SEO Copywriting",
    shortTitle: "Content Marketing",
    category: "marketing",
    pillar: "marketing",
    summary:
      "Human-written website copy, topic clusters, buyer guides, case studies, and landing page messaging grounded in real product knowledge and Indian search intent.",
    seoTitle: "Content Marketing & SEO Copywriting Services India | TechbyHIT",
    seoDescription:
      "Original website copywriting, SEO topic clusters, technical articles, and conversion landing copy written for Indian B2B and consumer audiences.",
    heroHeadline: "Clear, human-written content that earns search visibility and buyer trust.",
    heroSubheadline:
      "We replace generic filler text with structured explanations, realistic comparisons, and practical guides that help Indian buyers choose confidently.",
    problemsSolved: [
      "Websites filled with buzzwords that never explain what the company actually builds.",
      "Mass-generated AI blog posts that fail to rank or earn credibility.",
      "Disconnected articles lacking internal links into commercial service pages.",
    ],
    subServices: [
      "Website & Service Page Copywriting",
      "Topic Clusters & Long-Form SEO Guides",
      "Case Study & Technical Documentation Writing",
      "Landing Page & Ad Copywriting",
    ],
    scope: [
      "Audience question research and topic cluster mapping",
      "Conversion-focused service and landing page rewrites",
      "Original educational guides with verified examples and internal links",
      "Content audit and optimization for existing pages",
    ],
    deliverables: [
      "Editorial calendar mapped to search intent",
      "Published markdown/TSX articles and rewritten core pages",
      "Internal linking and metadata optimization",
    ],
    technologies: ["Search Console", "Keyword Planner", "MDX", "Schema.org"],
    processSteps: [
      {
        title: "Topic & Intent Mapping",
        detail: "Match every article or page to a real customer question.",
      },
      {
        title: "Subject Interviews & Drafting",
        detail: "Capture genuine technical and business details before writing.",
      },
      {
        title: "Publish & Link",
        detail: "Format cleanly with headings, lists, and contextual service CTAs.",
      },
    ],
    pricingNote:
      "Website copywriting sprints start from ₹20,000; monthly editorial retainers start from ₹15,000.",
    faqs: [
      {
        question: "Do you mass-publish AI articles?",
        answer:
          "No. Search engines reward original experience and accuracy. Every guide is researched, structured, and reviewed by humans.",
      },
    ],
    relatedSlugs: ["search-engine-optimization", "ui-ux-design", "social-media-marketing"],
  },
  {
    slug: "email-whatsapp-marketing",
    title: "Email & WhatsApp Business Automation",
    shortTitle: "Email & WhatsApp",
    category: "marketing",
    pillar: "marketing",
    summary:
      "Permission-based email sequences, newsletter design, and official WhatsApp Business Platform notification workflows integrated with your website and CRM.",
    seoTitle: "Email & WhatsApp Business Automation Services India | TechbyHIT",
    seoDescription:
      "Consent-based email marketing automation and official WhatsApp Business Platform integrations for Indian businesses: onboarding, order alerts, and lead routing.",
    heroHeadline: "Respond to enquiries faster and retain customers on channels they actually check.",
    heroSubheadline:
      "We set up clean opt-in email nurturing and official WhatsApp Business Platform notification flows with zero spam.",
    problemsSolved: [
      "Warm enquiries waiting 24+ hours for a reply because notifications went unseen.",
      "Customers abandoning carts or appointments due to missing reminders.",
      "Unverified bulk blasting tools getting business numbers banned.",
    ],
    subServices: [
      "Email Onboarding & Retention Automation",
      "WhatsApp Business Platform Template Setup",
      "Instant Enquiry & Appointment Alerts",
      "Order Updates & CRM Sync",
    ],
    scope: [
      "Permission-based capture and consent flow design",
      "Email sequence architecture (welcome, follow-up, reactivation)",
      "Official WhatsApp Business API template approval & webhook hooks",
      "Bounce, unsubscribe, and opt-out hygiene",
    ],
    deliverables: [
      "Automated email/WhatsApp flow diagrams",
      "Responsive HTML email templates",
      "Webhook and CRM lead-routing integration",
    ],
    technologies: ["WhatsApp Business Platform", "Node.js Webhooks", "Nodemailer / Resend", "n8n"],
    processSteps: [
      {
        title: "Compliance & Opt-In Review",
        detail: "Ensure explicit user consent and platform template compliance.",
      },
      {
        title: "Flow & Copy Setup",
        detail: "Write helpful, concise messages triggered by real user actions.",
      },
      {
        title: "Webhook Testing",
        detail: "Verify delivery status, opt-outs, and CRM logging.",
      },
    ],
    pricingNote:
      "Email and WhatsApp integration setups typically start from ₹22,000 plus third-party platform usage charges.",
    faqs: [
      {
        question: "Do you support unsolicited bulk WhatsApp blasting?",
        answer:
          "No. We integrate exclusively with consent-based Email and official WhatsApp Business Platform templates to protect your brand reputation and comply with privacy laws.",
      },
    ],
    relatedSlugs: ["business-automation", "conversion-rate-optimization", "ecommerce-development"],
  },
  {
    slug: "analytics-tracking",
    title: "Analytics, Attribution & Conversion Tracking",
    shortTitle: "Analytics & Tracking",
    category: "marketing",
    pillar: "intelligence",
    summary:
      "Accurate GA4, Google Tag Manager, Google Ads enhanced conversions, Meta Pixel + Conversions API, and Looker Studio reporting setup.",
    seoTitle: "GA4 & Conversion Tracking Setup Services India | TechbyHIT",
    seoDescription:
      "Google Analytics 4, GTM, Google Ads enhanced conversions, Meta Conversions API, UTM strategy, and Looker Studio dashboards for Indian businesses.",
    heroHeadline: "Measure real business enquiries instead of guessing which channel works.",
    heroSubheadline:
      "We configure clean event tracking across forms, WhatsApp clicks, phone calls, and checkouts while explaining attribution limits honestly.",
    problemsSolved: [
      "GA4 installed with default pageviews only, tracking zero leads or checkout steps.",
      "Double-counted purchase events inflating reported ad ROAS.",
      "Messy or missing UTM parameters making campaign attribution impossible.",
    ],
    subServices: [
      "Google Analytics 4 (GA4) & GTM Implementation",
      "Form, WhatsApp & Phone Click Conversion Tracking",
      "Meta Pixel + Conversions API Deduplication",
      "Google Ads Enhanced Conversions & UTM Strategy",
      "Looker Studio Executive Reporting",
    ],
    scope: [
      "Audit of existing tags, pixels, and double-counting bugs",
      "Event taxonomy covering enquiries, calls, WhatsApp, and e-commerce steps",
      "Server-side tagging or CAPI integration where appropriate",
      "Consent-aware configuration and Looker Studio report template",
    ],
    deliverables: [
      "Documented event & UTM tracking plan",
      "Verified GTM container, GA4 events, and ad pixels",
      "Looker Studio dashboard connected to your live data",
    ],
    technologies: ["GA4", "Google Tag Manager", "Looker Studio", "Meta CAPI", "Search Console"],
    processSteps: [
      {
        title: "Measurement Plan",
        detail: "List every action that represents genuine commercial value.",
      },
      {
        title: "Tagging & Deduplication",
        detail: "Implement clean triggers and verify events in debug consoles.",
      },
      {
        title: "Reporting & Handover",
        detail: "Build readable Looker Studio views and train your team.",
      },
    ],
    pricingNote:
      "Complete GA4, GTM, and ad conversion tracking setups typically start from ₹15,000 as a one-time sprint.",
    faqs: [
      {
        question: "Do we keep full ownership of GA4 and Tag Manager?",
        answer:
          "Yes. All analytics and tag containers are created under your business Google account.",
      },
    ],
    relatedSlugs: ["monitoring-intelligence", "google-ads", "meta-ads"],
  },
  {
    slug: "monitoring-intelligence",
    title: "Monitoring & Intelligence Systems",
    shortTitle: "Monitoring & Intelligence",
    category: "development",
    pillar: "intelligence",
    summary:
      "Structured visibility across marketing pacing, website uptime and SSL health, application API errors, and business KPIs using authorized integrations.",
    seoTitle: "Website, Application & Marketing Monitoring Solutions India | TechbyHIT",
    seoDescription:
      "Monitoring and intelligence architecture for Indian businesses: website uptime, SSL/Core Web Vitals checks, error tracking, and authorized marketing reporting.",
    heroHeadline: "Catch broken forms, slow APIs, and budget leaks before customers notice.",
    heroSubheadline:
      "We help teams configure dependable uptime alerts, application error tracking, and scheduled marketing/business reports using OpenTelemetry, Sentry, Grafana, or Looker Studio.",
    problemsSolved: [
      "Contact forms or checkout APIs failing silently over the weekend without alerting anyone.",
      "SSL certificates or domains expiring unexpectedly and taking business sites offline.",
      "Fragmented campaign spend and website data checked manually once a month.",
    ],
    subServices: [
      "Marketing Performance & Budget Pacing Monitoring",
      "Website Uptime, SSL, Broken-Link & CWV Monitoring",
      "Application Error, API & Database Health Monitoring",
      "Business Intelligence & Scheduled KPI Reporting",
    ],
    scope: [
      "Uptime, HTTP status, SSL expiry, and form health checks",
      "Application error monitoring integration (e.g., Sentry / OpenTelemetry)",
      "Authorized API reporting pipelines for Search Console, GA4, and ad spend",
      "Threshold-based email or Slack/WhatsApp alert configuration",
    ],
    deliverables: [
      "Monitoring & alerting checklist configured for your stack",
      "Error tracking SDK integration in your web/app codebase",
      "Reporting template showing data source and last sync timestamp",
    ],
    technologies: ["OpenTelemetry", "Sentry", "Grafana", "GA4", "Google Search Console", "Looker Studio"],
    processSteps: [
      {
        title: "Critical Path Mapping",
        detail: "Identify the URLs, forms, and APIs whose failure stops revenue.",
      },
      {
        title: "Instrumentation",
        detail: "Wire uptime probes, error capture, and authorized API connectors.",
      },
      {
        title: "Alert Tuning",
        detail: "Set sensible thresholds so alerts remain actionable rather than noisy.",
      },
    ],
    pricingNote:
      "Monitoring and intelligence setups typically start from ₹20,000 depending on application and reporting scope.",
    faqs: [
      {
        question: "Do you expose customer monitoring data on a public dashboard?",
        answer:
          "Never. All private client monitoring stays behind authenticated, access-controlled tooling in your own cloud or reporting workspace. Any showcase on techbyhit.com uses strictly labeled illustrative synthetic data.",
      },
      {
        question: "Are advertising platform numbers always instantaneous?",
        answer:
          "No. Platforms like Google Ads and Meta have reporting attribution delays. Good monitoring displays the data source and last synchronization time honestly.",
      },
    ],
    relatedSlugs: ["analytics-tracking", "website-security", "cloud-devops"],
  },
  {
    slug: "conversion-rate-optimization",
    title: "Conversion Rate Optimization (CRO)",
    shortTitle: "CRO",
    category: "marketing",
    pillar: "intelligence",
    summary:
      "Practical UX audits, message-to-ad alignment, form simplification, checkout clarity, and structured A/B experiments without manipulative dark patterns.",
    seoTitle: "Conversion Rate Optimization (CRO) Services India | TechbyHIT",
    seoDescription:
      "Improve website enquiry and e-commerce checkout rates in India with UX audits, mobile speed fixes, form optimization, and ethical A/B testing.",
    heroHeadline: "Turn more of your existing website visitors into genuine enquiries.",
    heroSubheadline:
      "We diagnose where mobile and desktop visitors hesitate, clarify your offer and pricing cues, and remove form or checkout friction.",
    problemsSolved: [
      "Paying for Google or Meta traffic that lands on confusing pages and leaves immediately.",
      "Long, intimidating contact forms asking 15 mandatory questions upfront.",
      "Slow mobile checkout steps causing D2C cart abandonment.",
    ],
    subServices: [
      "Website & Landing Page Conversion Audits",
      "Form & Checkout Friction Reduction",
      "Message-to-Ad Alignment",
      "Mobile UX & Trust Signal Improvements",
    ],
    scope: [
      "Funnel drop-off review in GA4 and qualitative UX audit",
      "Above-the-fold clarity, CTA hierarchy, and mobile tap-target fixes",
      "Progressive form redesign and trust documentation",
      "Hypothesis-driven experiment backlog",
    ],
    deliverables: [
      "Prioritized CRO audit with annotated screen fixes",
      "Implemented copy and UI improvements",
      "Before/after event tracking verification",
    ],
    technologies: ["GA4", "Next.js", "Playwright", "A/B Experimentation"],
    processSteps: [
      {
        title: "Friction Audit",
        detail: "Walk through your mobile and desktop funnels as a first-time buyer.",
      },
      {
        title: "High-Impact Fixes",
        detail: "Clarify headlines, fix speed bottlenecks, and streamline forms first.",
      },
      {
        title: "Measure & Refine",
        detail: "Compare qualified conversion quality before running complex split tests.",
      },
    ],
    pricingNote:
      "Standalone conversion audits start from ₹18,000, or are embedded into redesign and growth retainers.",
    faqs: [
      {
        question: "Do you use countdown timers or urgency popups to boost conversions?",
        answer:
          "No. Manipulative dark patterns erode trust with serious Indian buyers. We focus on speed, clarity, proof, and effortless contact paths.",
      },
    ],
    relatedSlugs: ["ui-ux-design", "ppc-performance-marketing", "analytics-tracking"],
  },
  {
    slug: "ai-solutions",
    title: "Practical AI & Intelligent Workflows",
    shortTitle: "AI Solutions",
    category: "development",
    pillar: "intelligence",
    summary:
      "Grounded AI integrations for document processing, internal knowledge-base search, customer support drafting, and structured workflow automation.",
    seoTitle: "Practical AI Integration & Automation Services India | TechbyHIT",
    seoDescription:
      "Custom AI workflow integrations, document processing, and knowledge-base assistants built with privacy, human review, and security guardrails in India.",
    heroHeadline: "Useful AI workflows built with clear guardrails and human oversight.",
    heroSubheadline:
      "We integrate LLMs and semantic search into practical business tools where accuracy, data privacy, and human review remain firmly in your control.",
    problemsSolved: [
      "Teams manually searching hundreds of PDFs, manuals, or catalog specs to answer routine questions.",
      "Repetitive enquiry categorization and document data entry slowing down operations.",
      "Concerns over sending sensitive business data to unvetted AI wrappers.",
    ],
    subServices: [
      "Internal Knowledge-Base Search Assistants",
      "Structured Document Extraction & Summarization",
      "Customer Enquiry Triage & Draft Assistants",
      "AI API Integration into Existing Web Apps",
    ],
    scope: [
      "Use-case feasibility & accuracy boundary assessment",
      "API integration with structured JSON outputs and citations",
      "Human-in-the-loop approval interfaces before customer-facing actions",
      "Rate limiting, cost caps, and data minimization controls",
    ],
    deliverables: [
      "Scoped AI workflow architecture",
      "Production Node.js / TypeScript integration with validation",
      "Prompt, fallback, and cost-guardrail documentation",
    ],
    technologies: ["TypeScript", "Node.js", "Next.js", "Vector Search", "Zod"],
    processSteps: [
      {
        title: "Use-Case Scoping",
        detail: "Identify tasks where AI assists staff reliably without risky autonomy.",
      },
      {
        title: "Grounded Retrieval & Validation",
        detail: "Constrain outputs to verified documents and strict schemas.",
      },
      {
        title: "Human Review & Rollout",
        detail: "Test edge cases and monitor token costs before expanding usage.",
      },
    ],
    pricingNote:
      "Focused AI workflow and knowledge-assistant integrations start from ₹45,000, excluding third-party model API usage.",
    faqs: [
      {
        question: "Should an AI assistant respond automatically without review?",
        answer:
          "For internal search and structured extraction, citations make verification easy. For external pricing, legal, or medical advice, we recommend human review or strict deterministic fallbacks.",
      },
    ],
    relatedSlugs: ["business-automation", "software-development", "backend-api-development"],
  },
  {
    slug: "website-security",
    title: "Website Security Audits & Hardening",
    shortTitle: "Security & Hardening",
    category: "development",
    pillar: "intelligence",
    summary:
      "Dependency vulnerability reviews, security header hardening, exposed credential cleanup, backup hygiene, and legacy admin surface removal.",
    seoTitle: "Website Security Hardening & Audit Services India | TechbyHIT",
    seoDescription:
      "Website security audits, CSP & HSTS headers, credential cleanup, API rate limiting, and maintenance hardening for Indian businesses.",
    heroHeadline: "Close obvious website security gaps before they become costly incidents.",
    heroSubheadline:
      "We audit legacy codebases for hardcoded secrets, vulnerable dependencies, missing CSP/HSTS headers, and unnecessary admin portals.",
    problemsSolved: [
      "Legacy HTML or PHP sites containing exposed credentials or unpatched plugins.",
      "Unprotected contact endpoints getting flooded with automated spam.",
      "Missing security headers leaving sites vulnerable to clickjacking or injection.",
    ],
    subServices: [
      "Codebase & Dependency Vulnerability Review",
      "Security Headers (CSP, HSTS, X-Frame-Options)",
      "API Input Validation & Rate Limiting",
      "Unused Admin Surface Removal & Recovery Planning",
    ],
    scope: [
      "Full repository and dependency audit (`npm audit` and manual code check)",
      "Removal of client-side hardcoded credentials and unused admin routes",
      "Strict Zod server-side input validation and rate limiting",
      "SSL, backup cadence, and least-privilege credential review",
    ],
    deliverables: [
      "Prioritized security findings and remediation checklist",
      "Implemented header, validation, and dependency updates",
      "Credential rotation & backup verification guide",
    ],
    technologies: ["Next.js", "TypeScript", "Zod", "CSP / HSTS", "Playwright"],
    processSteps: [
      {
        title: "Surface & Repo Audit",
        detail: "Inspect routes, headers, dependencies, and exposed endpoints.",
      },
      {
        title: "Hardening & Cleanup",
        detail: "Patch dependencies, add strict headers, and retire unsafe routes.",
      },
      {
        title: "Verification",
        detail: "Re-test headers, validation, and status codes in production builds.",
      },
    ],
    pricingNote:
      "One-time website security hardening sprints start from ₹18,000.",
    faqs: [
      {
        question: "Can any website be guaranteed 100% immune to attacks?",
        answer:
          "No software system can promise 100% immunity. Good security drastically reduces common attack surfaces through clean code, input validation, least privilege, and regular updates.",
      },
    ],
    relatedSlugs: ["website-maintenance", "cloud-devops", "website-redesign"],
  },
];
