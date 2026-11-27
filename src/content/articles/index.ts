import type { ArticleItem } from "@/types";

export const articles: ArticleItem[] = [
  {
    slug: "business-website-cost-in-india",
    title: "How Much Does a Business Website Cost in India?",
    category: "Website Costs",
    publishedAt: "2026-10-15",
    updatedAt: "2026-11-20",
    readTime: "6 min read",
    author: {
      name: "Siddushines",
      role: "Founder & Principal Strategist, TechbyHIT",
      url: "https://www.linkedin.com/in/siddushines",
    },
    seoTitle: "Business Website Cost in India (2026 Realistic Guide) | TechbyHIT",
    seoDescription:
      "A transparent breakdown of business website development costs in India in INR, what affects pricing, and how to avoid hidden lock-in fees.",
    excerpt:
      "Website quotes in India range from ₹8,000 templates to ₹5,00,000+ custom builds. Here is what actually drives the cost and what your business should expect.",
    sections: [
      {
        heading: "Why website quotes in India vary so widely",
        paragraphs: [
          "If you ask three agencies or freelancers in India for a website quote, you might receive numbers ranging from ₹10,000 to ₹3,00,000 for what sounds like the same request. The difference usually comes down to whether you are buying a pre-made template with swapped text or custom-engineered architecture built around your business goals.",
          "Low-cost templates often ship with dozens of unused plugins, slow mobile performance, and poor SEO structure. Fixing those issues six months later frequently costs more than building cleanly from the start.",
        ],
      },
      {
        heading: "Typical INR price brackets in India",
        paragraphs: [
          "While every project depends on scope, Indian businesses can use these realistic ranges for planning:",
        ],
        bullets: [
          "Starter Company Website (5 to 8 pages, custom responsive design, enquiry form, technical SEO baseline): ₹35,000 to ₹65,000",
          "Growth / Multi-Service Website (10 to 20 pages, custom Next.js build, insights/blog system, conversion tracking): ₹65,000 to ₹1,50,000",
          "E-Commerce Storefront or Custom Web Application (catalog, payment gateway, custom workflows): ₹90,000 to ₹3,50,000+",
        ],
      },
      {
        heading: "Ongoing costs you should budget for separately",
        paragraphs: [
          "Beyond the initial build, keep annual domain renewal (typically ₹900 to ₹1,500/year for .com or .in) and hosting under your own business account. Never let an agency register your domain in their personal name.",
        ],
      },
    ],
    relatedServices: ["website-development", "website-redesign"],
  },
  {
    slug: "react-vs-nextjs-for-business-websites",
    title: "React vs Next.js for Indian Business Websites",
    category: "Web Development",
    publishedAt: "2026-10-22",
    updatedAt: "2026-11-18",
    readTime: "5 min read",
    author: {
      name: "Siddushines",
      role: "Founder & Principal Strategist, TechbyHIT",
      url: "https://www.linkedin.com/in/siddushines",
    },
    seoTitle: "React vs Next.js for Business Websites in India | TechbyHIT",
    seoDescription:
      "Should your Indian business website use plain React or Next.js? Compare SEO indexing, mobile load speed, and maintenance before choosing.",
    excerpt:
      "Plain React single-page apps work well behind a login screen, but for public business websites targeting Google India, Next.js solves critical speed and indexing gaps.",
    sections: [
      {
        heading: "The core difference: where the HTML is built",
        paragraphs: [
          "In a traditional React single-page application (SPA), the server sends an almost empty HTML file and a large JavaScript bundle. The visitor's phone has to download, parse, and execute that JavaScript before your headline and services appear.",
          "In Next.js with React Server Components, the server renders complete HTML immediately. Visitors on 4G connections see your content right away, and Googlebot can read every heading, link, and schema block on the first pass.",
        ],
      },
      {
        heading: "When Next.js is the clear choice",
        paragraphs: [
          "For agency sites, B2B company portals, D2C storefronts, and content-driven businesses in India, Next.js provides built-in image optimization, font optimization, per-page metadata, XML sitemaps, and lightweight API Route Handlers in one codebase.",
        ],
      },
    ],
    relatedServices: ["nextjs-development", "technical-seo"],
  },
  {
    slug: "seo-checklist-for-indian-small-businesses",
    title: "Technical & On-Page SEO Checklist for Indian Small Businesses",
    category: "SEO",
    publishedAt: "2026-11-01",
    updatedAt: "2026-11-22",
    readTime: "7 min read",
    author: {
      name: "Siddushines",
      role: "Founder & Principal Strategist, TechbyHIT",
      url: "https://www.linkedin.com/in/siddushines",
    },
    seoTitle: "SEO Checklist for Indian Small Businesses (2026) | TechbyHIT",
    seoDescription:
      "Practical technical and on-page SEO checklist for Indian MSMEs and small businesses: Search Console, mobile speed, service pages, and local trust.",
    excerpt:
      "Before spending money on backlinks or content agencies, make sure your website passes these foundational technical and on-page SEO checks.",
    sections: [
      {
        heading: "1. Search Console and clean indexation",
        paragraphs: [
          "Verify your domain in Google Search Console and submit a clean XML sitemap containing only your canonical, indexable pages. Remove staging URLs, old admin login pages, and duplicate parameter paths.",
        ],
      },
      {
        heading: "2. One clear search intent per service page",
        paragraphs: [
          "Avoid stuffing every service onto one homepage. Give each core service its own dedicated page with a clear H1, problems solved, deliverables, and realistic pricing or process details.",
        ],
      },
      {
        heading: "3. Mobile speed and readable typography",
        paragraphs: [
          "Test your pages at 375px width on a real mid-range Android device. Ensure body text is at least 16px, buttons have comfortable tap targets, and images are served in WebP or AVIF.",
        ],
      },
    ],
    relatedServices: ["search-engine-optimization", "technical-seo"],
  },
  {
    slug: "how-long-does-seo-take",
    title: "How Long Does SEO Take to Show Results in India?",
    category: "SEO",
    publishedAt: "2026-11-05",
    updatedAt: "2026-11-21",
    readTime: "5 min read",
    author: {
      name: "Siddushines",
      role: "Founder & Principal Strategist, TechbyHIT",
      url: "https://www.linkedin.com/in/siddushines",
    },
    seoTitle: "How Long Does SEO Take to Show Results in India? | TechbyHIT",
    seoDescription:
      "An honest timeline of what happens in months 1 to 6 of an SEO campaign in India, and why agencies promising instant rankings should be avoided.",
    excerpt:
      "SEO is a compounding channel, not an overnight switch. Here is a realistic month-by-month view of technical fixes, indexing, and qualified leads.",
    sections: [
      {
        heading: "Months 1 to 2: Technical cleanup and baseline",
        paragraphs: [
          "Early work focuses on fixing crawl errors, improving page speed, restructuring service pages, and setting up clean Search Console and GA4 tracking. You will often see indexing stability improve first.",
        ],
      },
      {
        heading: "Months 3 to 6: Impressions and long-tail traction",
        paragraphs: [
          "As Google re-crawls your updated pages and helpful educational articles, non-branded impressions and long-tail clicks begin to grow. Competitive commercial terms in metro markets like Mumbai, Bengaluru, or Delhi NCR naturally take longer than niche B2B or regional terms.",
        ],
      },
    ],
    relatedServices: ["search-engine-optimization", "local-seo"],
  },
  {
    slug: "local-seo-guide-indian-service-businesses",
    title: "Local SEO Guide for Indian Service Businesses",
    category: "Local SEO",
    publishedAt: "2026-11-10",
    updatedAt: "2026-11-23",
    readTime: "6 min read",
    author: {
      name: "Siddushines",
      role: "Founder & Principal Strategist, TechbyHIT",
      url: "https://www.linkedin.com/in/siddushines",
    },
    seoTitle: "Local SEO Guide for Indian Service Businesses | TechbyHIT",
    seoDescription:
      "How Indian clinics, consultants, and service businesses can improve local Google visibility without creating spammy city pages.",
    excerpt:
      "Winning local searches in India comes down to accurate business details, helpful service pages, and genuine customer trust, not 50 copy-pasted city pages.",
    sections: [
      {
        heading: "Keep your business details consistent and honest",
        paragraphs: [
          "Only list physical addresses where you genuinely operate and meet customers. If you serve clients remotely across India, state that clearly instead of using virtual office addresses.",
        ],
      },
      {
        heading: "Make contacting you effortless on mobile",
        paragraphs: [
          "Indian local searchers frequently prefer calling or messaging on WhatsApp directly from their phone. Place clear, clickable phone and WhatsApp options alongside your enquiry form.",
        ],
      },
    ],
    relatedServices: ["local-seo", "website-development"],
  },
  {
    slug: "website-redesign-checklist-without-losing-rankings",
    title: "Website Redesign Checklist: How to Upgrade Without Losing Google Rankings",
    category: "Website Performance",
    publishedAt: "2026-11-14",
    updatedAt: "2026-11-24",
    readTime: "6 min read",
    author: {
      name: "Siddushines",
      role: "Founder & Principal Strategist, TechbyHIT",
      url: "https://www.linkedin.com/in/siddushines",
    },
    seoTitle: "Website Redesign SEO Checklist for Businesses | TechbyHIT",
    seoDescription:
      "Protect your existing Google rankings and backlinks during a website redesign with URL mapping, 301 redirects, and post-launch Search Console checks.",
    excerpt:
      "Many businesses lose 40% of their organic traffic after launching a new website simply because old URLs were deleted without redirects.",
    sections: [
      {
        heading: "Audit every existing URL before writing new code",
        paragraphs: [
          "Export your indexed URLs from Google Search Console and crawl your current site. Identify which pages earn organic clicks or hold backlinks, and map every old path to its exact new destination.",
        ],
      },
      {
        heading: "Return 410 or 404 for genuinely retired pages",
        paragraphs: [
          "If you are retiring an old admin login or unused demo page, do not redirect it to your homepage. Return a clean 404 or 410 status and remove it from your XML sitemap.",
        ],
      },
    ],
    relatedServices: ["website-redesign", "technical-seo"],
  },
  {
    slug: "how-to-choose-web-development-company-india",
    title: "How to Choose a Web Development Company in India",
    category: "Strategy",
    publishedAt: "2026-11-16",
    updatedAt: "2026-11-25",
    readTime: "6 min read",
    author: {
      name: "Siddushines",
      role: "Founder & Principal Strategist, TechbyHIT",
      url: "https://www.linkedin.com/in/siddushines",
    },
    seoTitle: "How to Choose a Web Development Company in India | TechbyHIT",
    seoDescription:
      "Practical evaluation criteria for Indian businesses hiring a web development agency: code ownership, mobile performance, SEO literacy, and honest scope.",
    excerpt:
      "Looking past flashy slide decks to evaluate code ownership, mobile speed, technical SEO awareness, and communication before signing a contract.",
    sections: [
      {
        heading: "Verify domain, hosting, and code ownership upfront",
        paragraphs: [
          "Before paying an advance, confirm that your business domain, cloud hosting account, and analytics properties will be registered under your company email. Request full repository access upon completion.",
        ],
      },
      {
        heading: "Inspect how their own website performs on mobile",
        paragraphs: [
          "Open an agency's website on a standard Android phone over 4G. Check whether headings are readable without zooming, whether navigation works smoothly, and whether they rely on exaggerated claims or fake badges.",
        ],
      },
    ],
    relatedServices: ["website-development", "nextjs-development"],
  },
  {
    slug: "product-discovery-before-coding",
    title: "Why Product Discovery and Wireframing Save Weeks of Rework",
    category: "UI/UX Design",
    publishedAt: "2026-11-18",
    updatedAt: "2026-11-25",
    readTime: "5 min read",
    author: {
      name: "Siddushines",
      role: "Founder & Principal Strategist, TechbyHIT",
      url: "https://www.linkedin.com/in/siddushines",
    },
    seoTitle: "Product Discovery & Wireframing Guide for Startups & MSMEs | TechbyHIT",
    seoDescription:
      "How structured discovery, user journey mapping, and wireframes prevent expensive rework during website and software development in India.",
    excerpt:
      "Jumping straight into coding without aligned user flows or information architecture is the fastest way to blow past budgets and deadlines.",
    sections: [
      {
        heading: "Align business goals with user tasks first",
        paragraphs: [
          "Discovery workshops clarify who your primary visitor is, what doubts stop them from enquiring, and what information they need at each step. Resolving these questions on a wireframe takes hours instead of weeks of refactored code.",
        ],
      },
      {
        heading: "Deliverables that keep engineering predictable",
        paragraphs: [
          "A solid discovery and UX phase produces a clear sitemap, user journey flowcharts, clickable wireframes, and a realistic milestone schedule in INR.",
        ],
      },
    ],
    relatedServices: ["ui-ux-design", "software-development"],
  },
  {
    slug: "how-to-improve-website-conversion-rates",
    title: "How Indian Businesses Can Improve Website Enquiry Conversion Rates",
    category: "Digital Marketing",
    publishedAt: "2026-11-20",
    updatedAt: "2026-11-26",
    readTime: "6 min read",
    author: {
      name: "Siddushines",
      role: "Founder & Principal Strategist, TechbyHIT",
      url: "https://www.linkedin.com/in/siddushines",
    },
    seoTitle: "Improve Website Conversion Rates for Indian Businesses | TechbyHIT",
    seoDescription:
      "Actionable UX and messaging fixes to turn existing website traffic into genuine phone, WhatsApp, and form enquiries in India.",
    excerpt:
      "Before doubling your Google Ads budget, fix the clarity, speed, and contact friction points already costing you enquiries on your current pages.",
    sections: [
      {
        heading: "Answer 'what you do' and 'who it is for' above the fold",
        paragraphs: [
          "Avoid vague slogans. State your exact service, target market, and next step clearly in your H1 and primary CTA so visitors know immediately they are in the right place.",
        ],
      },
      {
        heading: "Offer low-friction contact options tailored to India",
        paragraphs: [
          "Pair a focused project enquiry form with clickable telephone and WhatsApp links, realistic INR budget ranges, and transparent response times.",
        ],
      },
    ],
    relatedServices: ["digital-marketing", "ui-ux-design"],
  },
  {
    slug: "google-ads-vs-meta-ads-india",
    title: "Google Ads vs Meta Ads for Indian Businesses: Which Should Come First?",
    category: "Paid Advertising",
    publishedAt: "2026-11-21",
    updatedAt: "2026-11-26",
    readTime: "6 min read",
    author: {
      name: "Siddushines",
      role: "Founder & Principal Strategist, TechbyHIT",
      url: "https://www.linkedin.com/in/siddushines",
    },
    seoTitle: "Google Ads vs Meta Ads for Indian Businesses | TechbyHIT",
    seoDescription:
      "Compare Google Search Ads and Meta (Facebook & Instagram) Ads for Indian service businesses, B2B companies, and D2C brands without hype.",
    excerpt:
      "Google captures people actively searching for a solution right now; Meta creates demand in feeds. Choosing the right starting point protects your ad spend.",
    sections: [
      {
        heading: "Start with Google Search when buyers already search for what you sell",
        paragraphs: [
          "If prospects search terms like 'CA firm in Pune', 'industrial valve manufacturer India', or 'Next.js agency India', Google Search Ads put your offer in front of high-intent queries immediately.",
        ],
      },
      {
        heading: "Use Meta Ads for visual discovery and retargeting",
        paragraphs: [
          "D2C brands, lifestyle products, local events, and broad consumer offers perform well on Instagram and Facebook when paired with clear creative angles, Meta Pixel, Conversions API, and retargeting.",
        ],
      },
    ],
    relatedServices: ["google-ads", "meta-ads", "ppc-performance-marketing"],
  },
  {
    slug: "mobile-app-development-cost-india",
    title: "Mobile App Development Cost in India: Cross-Platform vs Native",
    category: "Mobile Apps",
    publishedAt: "2026-11-22",
    updatedAt: "2026-11-26",
    readTime: "6 min read",
    author: {
      name: "Siddushines",
      role: "Founder & Principal Strategist, TechbyHIT",
      url: "https://www.linkedin.com/in/siddushines",
    },
    seoTitle: "Mobile App Development Cost in India (2026 Guide) | TechbyHIT",
    seoDescription:
      "What drives mobile app costs in India: PWA vs React Native vs Flutter vs Native iOS/Android, backend APIs, and App Store maintenance.",
    excerpt:
      "Understand when a Progressive Web App suffices, when React Native or Flutter makes financial sense, and what backend infrastructure actually drives cost.",
    sections: [
      {
        heading: "The three realistic tiers for Indian businesses",
        paragraphs: [
          "Before hiring an app team, verify whether you genuinely need App Store installation. A fast Progressive Web App (PWA) can often validate early demand for a fraction of the cost.",
        ],
        bullets: [
          "Progressive Web App (Next.js mobile-first experience): Typically ₹65,000 to ₹1,40,000",
          "Cross-Platform MVP (React Native or Flutter + backend APIs): Typically ₹1,50,000 to ₹3,50,000+",
          "Multi-role Marketplace or Enterprise App: Scoped after discovery based on workflows and integrations",
        ],
      },
      {
        heading: "Do not forget backend APIs and OS updates",
        paragraphs: [
          "Mobile screens are only half the build. Authentication, push notifications, payment webhooks, and annual Android/iOS SDK compliance must be factored into your plan.",
        ],
      },
    ],
    relatedServices: ["mobile-app-development", "backend-api-development", "ui-ux-design"],
  },
  {
    slug: "ga4-and-conversion-tracking-explained",
    title: "GA4 & Conversion Tracking Explained for Indian Business Owners",
    category: "Analytics",
    publishedAt: "2026-11-24",
    updatedAt: "2026-11-27",
    readTime: "5 min read",
    author: {
      name: "Siddushines",
      role: "Founder & Principal Strategist, TechbyHIT",
      url: "https://www.linkedin.com/in/siddushines",
    },
    seoTitle: "GA4 & Conversion Tracking Explained for Indian Businesses | TechbyHIT",
    seoDescription:
      "Stop tracking only pageviews. Learn how to measure form submissions, WhatsApp clicks, phone taps, and UTM attribution cleanly in GA4.",
    excerpt:
      "Pageviews alone cannot tell you whether SEO or Google Ads produced real customer enquiries. Here is the clean event setup every Indian business needs.",
    sections: [
      {
        heading: "Track actions that actually mean commercial intent",
        paragraphs: [
          "Configure custom GA4 events via Google Tag Manager for successful enquiry form submissions (only after server confirmation), WhatsApp button clicks, and tel: phone link clicks.",
        ],
      },
      {
        heading: "Understand attribution limits honestly",
        paragraphs: [
          "No tracking tool is 100% exact due to browser privacy controls and cross-device behaviour (for example, clicking an ad on mobile and calling later). Use UTM parameters consistently to spot directional trends.",
        ],
      },
    ],
    relatedServices: ["analytics-tracking", "monitoring-intelligence", "conversion-rate-optimization"],
  },
];

export function getArticleBySlug(slug: string): ArticleItem | undefined {
  return articles.find((article) => article.slug === slug);
}
