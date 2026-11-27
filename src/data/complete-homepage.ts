export interface CompleteFaqItem {
  question: string;
  answer: string;
}

export interface CompleteServiceCard {
  number: string;
  category: "web-apps" | "seo-marketing" | "design-media" | "software-consulting";
  title: string;
  tagline: string;
  description: string;
  detailedExplanation: string;
  whoItHelps: string;
  keyFeatures: readonly string[];
  items: readonly string[];
  buttonLabel: string;
  href: string;
}

export const completeServices: readonly CompleteServiceCard[] = [
  {
    number: "01",
    category: "web-apps",
    title: "Website Development",
    tagline: "Make your first impression unforgettable.",
    description:
      "Build a professional online presence that reflects your brand, attracts customers and creates new business opportunities.",
    detailedExplanation:
      "We engineer fast, mobile-first websites using semantic HTML, Next.js SSR/SSG, clean URL structures, and accessible UI so visitors on everyday 4G smartphones convert reliably and Google crawls every page cleanly.",
    whoItHelps: "Startups, local businesses, corporates & service providers",
    keyFeatures: [
      "Custom responsive layout tested across 320px–1920px screens",
      "Technical SEO metadata, XML sitemap, and schema markup included",
      "Direct lead forms, WhatsApp click-to-chat & GA4 conversion events",
      "SSL security headers, speed optimisation & full code ownership",
    ],
    items: [
      "Business Websites",
      "Corporate Websites",
      "Personal Portfolio Websites",
      "E-Commerce Websites",
      "Educational Websites",
      "Landing Pages",
      "Service-Based Websites",
      "Website Redesign",
      "Website Maintenance",
    ],
    buttonLabel: "Build Your Website",
    href: "/services/website-development",
  },
  {
    number: "02",
    category: "web-apps",
    title: "Mobile App Development",
    tagline: "Bring your business closer to your customers.",
    description:
      "Create convenient, engaging mobile experiences that make your services accessible anytime, anywhere.",
    detailedExplanation:
      "From intuitive customer booking flows to B2B field apps, we build reliable Android and iOS applications backed by clean REST/GraphQL APIs, OTP verification, push alerts, and offline-resilient states.",
    whoItHelps: "Retail brands, service networks, educators & product startups",
    keyFeatures: [
      "Cross-platform React Native or Flutter Android & iOS builds",
      "OTP authentication, push notifications & payment gateway hooks",
      "Clean API sync with offline fallbacks for low-network areas",
      "Guided Google Play Store & Apple App Store release support",
    ],
    items: [
      "Android Apps",
      "iPhone Apps",
      "Business Apps",
      "Shopping Apps",
      "Booking Apps",
      "Educational Apps",
      "Event Apps",
      "Customer Service Apps",
      "Custom Mobile Apps",
    ],
    buttonLabel: "Bring Your App Idea to Life",
    href: "/services/mobile-app-development",
  },
  {
    number: "03",
    category: "seo-marketing",
    title: "Search Engine Optimisation (SEO)",
    tagline: "Be found when customers need you most.",
    description:
      "Improve your visibility on Google, attract relevant visitors and build a stronger online presence through sustainable organic growth.",
    detailedExplanation:
      "Instead of guesswork keyword stuffing, we align site structure, local Google Business Profiles, Core Web Vitals speed, internal linking, and intent-focused service pages so buyers actively searching in India discover you first.",
    whoItHelps: "Local clinics, B2B companies, D2C stores & regional brands",
    keyFeatures: [
      "Technical audit: crawlability, canonical tags, 301 hygiene & speed",
      "Local SEO & Google Maps optimisation for city-level discovery",
      "Search-intent keyword mapping & high-clarity service landing copy",
      "Clean Search Console + GA4 organic traffic & enquiry reporting",
    ],
    items: [
      "Organic SEO",
      "Local SEO",
      "Google Maps Visibility",
      "E-Commerce SEO",
      "Business Website SEO",
      "Content Optimisation",
      "Competitor Research",
      "Search Visibility Improvement",
      "Website Performance Reviews",
    ],
    buttonLabel: "Get Discovered Online",
    href: "/services/search-engine-optimization",
  },
  {
    number: "04",
    category: "seo-marketing",
    title: "Digital Marketing",
    tagline: "Turn attention into business opportunities.",
    description:
      "Reach the right audience, promote your services and create meaningful connections that support business growth.",
    detailedExplanation:
      "Paid campaigns fail when clicks land on slow, confusing homepages. We pair tightly targeted Google Search and Meta campaigns with dedicated landing pages, negative keyword filtering, and verified lead tracking.",
    whoItHelps: "Lead-driven B2B teams, healthcare clinics, institutes & retail",
    keyFeatures: [
      "Google Search & Shopping campaigns structured by buyer intent",
      "Facebook & Instagram creative testing with retargeting funnels",
      "Server-side Conversions API (CAPI) & GA4 event deduplication",
      "WhatsApp & email follow-up workflows built to nurture warm leads",
    ],
    items: [
      "Google Advertising",
      "Facebook & Instagram Advertising",
      "Online Business Promotion",
      "Lead Generation",
      "Brand Awareness Campaigns",
      "Email Marketing",
      "WhatsApp Marketing",
      "Marketing Strategy",
      "Customer Engagement",
    ],
    buttonLabel: "Grow Your Business",
    href: "/services/digital-marketing",
  },
  {
    number: "05",
    category: "seo-marketing",
    title: "Social Media Management",
    tagline: "Build a brand people love to follow.",
    description:
      "Create a consistent, engaging social media presence that reflects your personality and connects with your audience.",
    detailedExplanation:
      "Consistent visual storytelling builds long-term recall. We plan monthly content calendars, design branded carousels and short-form video hooks, and maintain cohesive messaging across Instagram, LinkedIn, and Facebook.",
    whoItHelps: "Consumer brands, founders, restaurants & community hubs",
    keyFeatures: [
      "Structured monthly content calendars aligned with product launches",
      "Custom visual templates, carousels & short-form Reel concepts",
      "LinkedIn thought-leadership & company profile positioning",
      "Audience engagement tracking & best-performing format analysis",
    ],
    items: [
      "Instagram Management",
      "Facebook Management",
      "LinkedIn Management",
      "Content Planning",
      "Social Media Creatives",
      "Reels & Short Videos",
      "Promotional Campaigns",
      "Community Engagement",
      "Social Media Growth Strategies",
    ],
    buttonLabel: "Strengthen Your Social Presence",
    href: "/services/social-media-marketing",
  },
  {
    number: "06",
    category: "design-media",
    title: "Branding & Graphic Design",
    tagline: "Be recognised. Be remembered. Be chosen.",
    description:
      "Give your business a distinctive identity that tells your story and makes a lasting impression.",
    detailedExplanation:
      "A coherent visual identity earns trust before a sales call begins. We design scalable vector logos, typography & colour rules, print collaterals, digital pitch decks, and packaging systems that stay consistent everywhere.",
    whoItHelps: "New ventures launching cleanly & established firms rebranding",
    keyFeatures: [
      "Original scalable vector logo suites (light, dark & monochrome)",
      "Comprehensive colour palette, font pairing & usage guidelines",
      "Print-ready business cards, brochures, standees & packaging files",
      "Reusable pitch decks, social kits & digital brochure PDFs",
    ],
    items: [
      "Logo Design",
      "Complete Brand Identity",
      "Business Cards",
      "Brochure Design",
      "Posters & Banners",
      "Product Packaging",
      "Digital Catalogues",
      "Brand Guidelines",
      "Presentation Design",
      "Promotional Materials",
    ],
    buttonLabel: "Build Your Brand",
    href: "/services/branding-design",
  },
  {
    number: "07",
    category: "design-media",
    title: "UI/UX & Digital Experience Design",
    tagline: "Beautiful experiences. Effortless interactions.",
    description:
      "Create visually appealing, easy-to-use experiences that make every customer interaction feel natural and enjoyable.",
    detailedExplanation:
      "Great UX removes confusion so users find answers and take action quickly. We map user journeys, build low-fidelity wireframes first, validate contrast and mobile thumb-zones, and hand over clean component systems.",
    whoItHelps: "SaaS founders, product teams & businesses redesigning legacy sites",
    keyFeatures: [
      "Information architecture & low-fidelity flow wireframing first",
      "Interactive Figma design systems with reusable UI tokens",
      "WCAG AA contrast validation & accessible form ergonomics",
      "Friction audits to improve sign-up & checkout completion rates",
    ],
    items: [
      "Website Design",
      "Mobile App Design",
      "Customer Experience Design",
      "Business Dashboard Design",
      "Online Store Design",
      "Landing Page Design",
      "Digital Product Design",
      "Existing Design Improvements",
    ],
    buttonLabel: "Create Better Experiences",
    href: "/services/ui-ux-design",
  },
  {
    number: "08",
    category: "web-apps",
    title: "E-Commerce Solutions",
    tagline: "Take your business beyond boundaries.",
    description:
      "Create enjoyable shopping experiences and give your customers more ways to discover, purchase and connect with your products.",
    detailedExplanation:
      "We build online stores optimised for Indian buyers — fast product filtering, clean variant selectors, UPI/Razorpay checkout flows, GST invoicing readiness, shipping status tracking, and inventory clarity.",
    whoItHelps: "D2C retail brands, wholesalers, boutiques & specialty makers",
    keyFeatures: [
      "Fast filterable catalogues, clean product pages & cart drawers",
      "UPI, card & Indian payment gateway integration with order webhooks",
      "Inventory, coupon, GST billing & order dispatch workflows",
      "Product schema & clean category URLs built for organic shopping discovery",
    ],
    items: [
      "Online Stores",
      "Product Catalogues",
      "Shopping Experiences",
      "Online Payments",
      "Order Management",
      "Inventory Management",
      "Customer Management",
      "Marketplace Solutions",
      "Online Store Improvements",
    ],
    buttonLabel: "Start Selling Online",
    href: "/services/ecommerce-development",
  },
  {
    number: "09",
    category: "software-consulting",
    title: "Custom Software & Business Solutions",
    tagline: "Your business is unique. Your solutions should be too.",
    description:
      "Get personalised business solutions that simplify everyday operations and support the way your organisation works.",
    detailedExplanation:
      "When spreadsheets and generic off-the-shelf tools slow down billing, attendance, approvals, or B2B client portals, we architect tailored web applications built strictly around your actual daily workflow.",
    whoItHelps: "MSMEs, distributors, clinics, agencies & operations teams",
    keyFeatures: [
      "Role-based customer, staff & admin dashboards with audit trails",
      "Custom CRM, quoting, invoicing, inventory & booking modules",
      "Typed REST/API integrations connecting accounting or ERP tools",
      "Automated PDF reports, CSV exports & daily summary digests",
    ],
    items: [
      "Business Management Solutions",
      "Customer Management",
      "Employee Management",
      "Billing & Invoicing",
      "Sales Management",
      "Inventory Management",
      "Appointment & Booking Solutions",
      "Business Reports",
      "Custom Business Applications",
    ],
    buttonLabel: "Find Your Business Solution",
    href: "/services/software-development",
  },
  {
    number: "10",
    category: "software-consulting",
    title: "AI & Business Automation",
    tagline: "Work smarter. Focus on what matters.",
    description:
      "Discover better ways to manage repetitive tasks, respond to customers and make everyday business activities more convenient.",
    detailedExplanation:
      "Practical automation eliminates manual copy-pasting and delayed lead follow-ups. We connect website enquiries, WhatsApp replies, calendar booking, payment reminders, and vetted AI knowledge assistants reliably.",
    whoItHelps: "Teams drowning in repetitive enquiries, reminders & spreadsheet syncs",
    keyFeatures: [
      "AI support & internal assistants grounded on your real business docs",
      "Instant enquiry routing into CRM, Slack, Email & WhatsApp alerts",
      "Automated appointment confirmations & overdue payment reminders",
      "Zero-hallucination guardrails with human handoff for complex cases",
    ],
    items: [
      "AI Business Assistants",
      "Customer Support Assistants",
      "Automated Customer Replies",
      "Appointment Scheduling",
      "Payment Reminders",
      "Customer Follow-ups",
      "Enquiry Management",
      "Business Communication",
      "Everyday Task Automation",
    ],
    buttonLabel: "Simplify Your Business",
    href: "/services/ai-solutions",
  },
  {
    number: "11",
    category: "software-consulting",
    title: "Event Management Solutions",
    tagline: "Create experiences worth remembering.",
    description:
      "Make your events more organised, engaging and memorable, from the first registration to the final celebration.",
    detailedExplanation:
      "Run conferences, college fests, corporate summits, and hackathons without spreadsheet chaos. We set up branded event microsites, QR ticket check-ins, team submissions, attendance logs, and bulk certificate generation.",
    whoItHelps: "Conferences, student communities, hackathons & corporate events",
    keyFeatures: [
      "Fast schedule & speaker showcase websites with mobile ticket flows",
      "Online registration, team formation & payment-verified QR passes",
      "On-site participant check-in, attendance tracking & judge scoring",
      "Automated verifiable digital certificate generation & feedback forms",
    ],
    items: [
      "Event Websites",
      "Online Registrations",
      "Ticket Booking",
      "Participant Management",
      "Hackathon Management",
      "Competition Management",
      "Attendance Management",
      "Digital Certificates",
      "Event Promotions",
      "Feedback Management",
    ],
    buttonLabel: "Plan Your Next Event",
    href: "/contact?service=Event+Management+Solutions",
  },
  {
    number: "12",
    category: "software-consulting",
    title: "Educational Solutions",
    tagline: "Better experiences for better learning.",
    description:
      "Help schools, colleges and institutions simplify management and create meaningful experiences for students and educators.",
    detailedExplanation:
      "From modern admission-ready institution websites to student portals, fee/attendance workflows, and digital event certificates, we build accessible platforms tailored for Indian schools, colleges, and training academies.",
    whoItHelps: "Schools, universities, coaching institutes & EdTech platforms",
    keyFeatures: [
      "Fast institution websites with course catalogues & online admissions",
      "Student, parent, faculty & attendance management portals",
      "Course material sharing, quiz workflows & exam result publishing",
      "Branded campus event portals & automated student recognition badges",
    ],
    items: [
      "School & College Websites",
      "Student Management",
      "Admission Management",
      "Attendance Management",
      "Online Learning",
      "Educational Applications",
      "Campus Assistance",
      "Examination Management",
      "Educational Events",
      "Certificates & Recognition",
    ],
    buttonLabel: "Explore Education Solutions",
    href: "/industries/educational-institutions",
  },
  {
    number: "13",
    category: "design-media",
    title: "Content Creation & Creative Media",
    tagline: "Give your story the attention it deserves.",
    description:
      "Communicate your ideas through meaningful content and engaging visuals that connect with the right people.",
    detailedExplanation:
      "Clear messaging turns browsers into buyers. We craft jargon-free website copy, product descriptions, ad hooks, carousel visual stories, and structured sales presentations aligned with your exact customer audience.",
    whoItHelps: "Businesses needing persuasive websites, ad creatives & sales decks",
    keyFeatures: [
      "Clear, conversion-focused website & service page copywriting",
      "Product showcase visuals, campaign banners & social media series",
      "Promotional short video scripts & ad creative variations",
      "Structured company profiles, pitch decks & customer case write-ups",
    ],
    items: [
      "Website Content",
      "Business Content",
      "Social Media Content",
      "Promotional Videos",
      "Product Creatives",
      "Advertising Content",
      "Brand Storytelling",
      "Campaign Content",
      "Digital Invitations",
      "Business Presentations",
    ],
    buttonLabel: "Tell Your Story",
    href: "/services/content-marketing",
  },
  {
    number: "14",
    category: "web-apps",
    title: "Website Care & Business Support",
    tagline: "Keep your business moving forward.",
    description:
      "Keep your online presence fresh, reliable and ready for your customers with ongoing improvements and support.",
    detailedExplanation:
      "Websites aren't 'build once and forget'. We monitor uptime, SSL expiry, dependency updates, contact form health, broken links, and publish regular content or layout improvements so your digital storefront never goes stale.",
    whoItHelps: "Businesses without an in-house web developer or DevOps team",
    keyFeatures: [
      "Scheduled uptime monitoring, SSL checks & backup verification",
      "Rapid text, banner, team & pricing updates without breaking layouts",
      "Security patching, dependency updates & Core Web Vitals checks",
      "Dedicated email/WhatsApp support queue with documented SLAs",
    ],
    items: [
      "Website Updates",
      "Content Updates",
      "Design Improvements",
      "Website Maintenance",
      "Online Store Support",
      "Regular Website Reviews",
      "Business Email Assistance",
      "Online Presence Management",
    ],
    buttonLabel: "Explore Support Services",
    href: "/services/website-maintenance",
  },
  {
    number: "15",
    category: "software-consulting",
    title: "Digital Consulting & Strategy",
    tagline: "Find the right direction for your business.",
    description:
      "Not sure where to start? We help you understand your opportunities and choose solutions that match your goals.",
    detailedExplanation:
      "Before spending lakhs on the wrong platform or ad channel, get an honest technical & growth roadmap: competitor benchmarks, build-vs-buy guidance, phased scope estimation, and realistic timeline sequencing.",
    whoItHelps: "Founders scoping a new digital product or auditing current spend",
    keyFeatures: [
      "Practical platform & tech-stack selection (avoiding over-engineering)",
      "Competitor positioning & customer journey bottleneck audit",
      "Phased MVP vs Phase-2 rollout roadmap with clear INR ranges",
      "Vendor-neutral recommendations focused on business return",
    ],
    items: [
      "Business Growth Planning",
      "Digital Strategy",
      "Brand Positioning",
      "Online Business Planning",
      "Competitor Research",
      "Customer Experience Planning",
      "New Business Ideas",
      "Personalised Recommendations",
    ],
    buttonLabel: "Discuss Your Goals",
    href: "/our-approach",
  },
];

export const solutionGoals = [
  {
    title: "I Want to Start a Business",
    description: "Build your identity, establish your presence and launch with confidence.",
    outcome: "Visual brand identity, launch website, social setup & lead tracking ready together.",
    href: "/solutions/launch-new-business-online",
  },
  {
    title: "I Want a Professional Website",
    description: "Showcase your business and make it easier for customers to reach you.",
    outcome: "Fast mobile-friendly Next.js website built for trust, Google indexing & enquiries.",
    href: "/services/website-development",
  },
  {
    title: "I Want to Launch an App",
    description: "Turn your idea into a convenient mobile experience.",
    outcome: "Polished Android & iOS screens, tested API workflows & app store deployment.",
    href: "/services/mobile-app-development",
  },
  {
    title: "I Want to Rank Higher on Google",
    description: "Improve your visibility and attract more relevant customers.",
    outcome: "Technical SEO hygiene, local search optimization & intent-matched service pages.",
    href: "/services/search-engine-optimization",
  },
  {
    title: "I Want More Customers",
    description: "Reach new audiences through meaningful marketing.",
    outcome: "High-intent Google & Meta campaigns connected to verified conversion tracking.",
    href: "/services/digital-marketing",
  },
  {
    title: "I Want to Build My Brand",
    description: "Create an identity that makes your business stand out.",
    outcome: "Distinctive logo system, brand colours, typography guidelines & print assets.",
    href: "/services/branding-design",
  },
  {
    title: "I Want to Sell Online",
    description: "Bring your products to customers wherever they are.",
    outcome: "Fast catalogue browsing, seamless UPI/card checkout & clear order management.",
    href: "/services/ecommerce-development",
  },
  {
    title: "I Want to Automate My Business",
    description: "Save time and simplify your everyday activities.",
    outcome: "Connected enquiry routing, reminders, AI assistants & custom operational portals.",
    href: "/services/business-automation",
  },
  {
    title: "I Have Something Different in Mind",
    description: "Let's explore a personalised solution together.",
    outcome: "Honest technical discovery & a tailored architecture plan matched to your budget.",
    href: "/contact",
  },
] as const;

export const businessStageSolutions = [
  {
    title: "Business Launch Solutions",
    bestFor: "New companies, clinics, educators & solo founders launching online",
    description: "Start strong with the essentials your new business needs.",
    highlights: ["Brand Identity", "Business Website", "Social Media Presence", "Promotional Materials"],
    deliverablesSummary:
      "Logo suite, brand palette, responsive website with WhatsApp & enquiry form, social handle kits, and launch brochure/cards.",
    buttonLabel: "Launch Your Business",
    href: "/solutions/launch-new-business-online",
  },
  {
    title: "Business Growth Solutions",
    bestFor: "Established businesses ready for predictable inbound leads & search traffic",
    description: "Attract customers and create new opportunities.",
    highlights: ["SEO", "Digital Marketing", "Social Media Management", "Lead Generation"],
    deliverablesSummary:
      "Technical + Local SEO setup, Google Search & Meta Ad campaigns, dedicated landing pages, and clear GA4 lead reporting.",
    buttonLabel: "Grow Your Business",
    href: "/solutions/increase-qualified-leads",
  },
  {
    title: "Online Selling Solutions",
    bestFor: "D2C retail brands, wholesalers & catalogue-driven stores across India",
    description: "Bring your products closer to customers.",
    highlights: ["Online Store", "Shopping App", "Product Promotions", "Order Management"],
    deliverablesSummary:
      "High-speed e-commerce storefront, UPI/payment checkout, order & inventory dashboard, and product feed advertising setup.",
    buttonLabel: "Start Selling",
    href: "/solutions/sell-products-online",
  },
  {
    title: "Business Transformation Solutions",
    bestFor: "Scaling organisations replacing manual spreadsheets & scattered workflows",
    description: "Discover better ways to work and serve your customers.",
    highlights: ["Custom Business Solutions", "Mobile Apps", "AI Assistants", "Business Automation"],
    deliverablesSummary:
      "Bespoke web/mobile software, customer/staff portals, workflow automation, billing tools & AI-assisted support pipelines.",
    buttonLabel: "Transform Your Business",
    href: "/solutions/automate-manual-workflows",
  },
] as const;

export interface CompleteIndustryItem {
  name: string;
  href: string;
  focus: string;
  typicalStack: string;
}

export const completeIndustries: readonly CompleteIndustryItem[] = [
  {
    name: "Retail & E-Commerce",
    href: "/industries/ecommerce-companies",
    focus: "Fast mobile product discovery, intuitive variants, UPI checkout flows, and inventory-linked product feeds.",
    typicalStack: "Online Storefront · Shopping App · E-Commerce SEO · Meta Product Ads",
  },
  {
    name: "Education & Institutions",
    href: "/industries/educational-institutions",
    focus: "Clear course & admission portals, student/faculty dashboards, attendance logs, and automated recognition certificates.",
    typicalStack: "Institution Website · Student Portal · Admission Forms · Educational Events",
  },
  {
    name: "Healthcare & Wellness",
    href: "/industries/local-service-businesses",
    focus: "Credible doctor profiles, local Google Maps visibility, mobile appointment booking, and instant WhatsApp enquiries.",
    typicalStack: "Local SEO · Booking Website · Appointment Automation · Healthcare Branding",
  },
  {
    name: "Real Estate & Construction",
    href: "/industries/local-service-businesses",
    focus: "High-clarity project showcases, interactive floorplans/brochures, lead capture forms, and targeted search campaigns.",
    typicalStack: "Project Landing Pages · Google Search Ads · Brochure Design · CRM Lead Routing",
  },
  {
    name: "Restaurants & Cafés",
    href: "/industries/local-service-businesses",
    focus: "Search-ready digital menus, Google Maps prominence, table/catering enquiries, and engaging social reels.",
    typicalStack: "Google Maps SEO · Menu Website · Social Media Creatives · QR Experience",
  },
  {
    name: "Travel & Hospitality",
    href: "/industries/local-service-businesses",
    focus: "Visual itinerary showcases, direct booking enquiry workflows, multilingual readiness, and seasonal search visibility.",
    typicalStack: "Booking Platform · Experience Design · Local SEO · WhatsApp Follow-ups",
  },
  {
    name: "Startups & Entrepreneurs",
    href: "/industries/startups",
    focus: "Cohesive brand identity, rapid MVP web/mobile builds, clear pitch positioning, and scalable technical foundations.",
    typicalStack: "Brand Identity · MVP Web/Mobile App · UI/UX System · Launch Strategy",
  },
  {
    name: "Events & Entertainment",
    href: "/industries/startups",
    focus: "Branded event websites, seamless attendee registration, ticket/QR passes, hackathon portals, and digital certificates.",
    typicalStack: "Event Microsite · Registration & Ticketing · Attendance Portal · Promotions",
  },
  {
    name: "Fashion & Lifestyle",
    href: "/industries/ecommerce-companies",
    focus: "Editorial lookbooks, high-speed product galleries, Instagram-ready visual campaigns, and smooth mobile checkout.",
    typicalStack: "D2C Storefront · Visual Branding · Social Media · Meta Shopping Campaigns",
  },
  {
    name: "Professional Services",
    href: "/industries/professional-service-providers",
    focus: "Authority-led positioning for law firms, CA practices, consultants, and agencies with structured consultation booking.",
    typicalStack: "Corporate Website · SEO Content · Presentation Design · Consultation Flow",
  },
  {
    name: "Local Businesses",
    href: "/industries/local-service-businesses",
    focus: "Helping city & regional businesses get discovered on Google Search & Maps with zero wasted agency overhead.",
    typicalStack: "Business Website · Google Maps SEO · WhatsApp Enquiries · Care & Support",
  },
  {
    name: "Non-Profit Organisations",
    href: "/industries/msmes",
    focus: "Impact storytelling, volunteer registration portals, transparent event reporting, and accessible donor pathways.",
    typicalStack: "Impact Website · Volunteer & Event Tools · Content Storytelling · Support",
  },
  {
    name: "Corporate Businesses",
    href: "/industries/established-enterprises",
    focus: "Multi-department corporate portals, custom B2B workflow software, security hardening, and unified design systems.",
    typicalStack: "Custom Software · Corporate Web Redesign · UI Systems · Monitoring & DevOps",
  },
  {
    name: "Personal Brands",
    href: "/industries/professional-service-providers",
    focus: "Distinctive digital portfolios, speaking & consultation booking, LinkedIn content structure, and personal identity systems.",
    typicalStack: "Portfolio Website · Personal Branding · LinkedIn & Content · Lead Capture",
  },
];

export const whyChooseUsItems = [
  {
    title: "Complete Digital Solutions",
    description: "Find everything your business needs through one partner.",
    detail:
      "Web engineering, design, SEO, paid campaigns, and business automation built together so nothing breaks between separate vendors.",
  },
  {
    title: "Personalised Services",
    description: "Solutions shaped around your ideas, requirements and ambitions.",
    detail:
      "We scope what your stage genuinely needs rather than forcing bloated templates or unnecessary monthly retainers.",
  },
  {
    title: "Creative Approach",
    description: "Fresh ideas that help your business stand out.",
    detail:
      "Clean hierarchy, memorable branding, interactive clarity, and thoughtful product presentation built for human readers.",
  },
  {
    title: "Customer-Focused Experiences",
    description: "Every decision starts with understanding your customers.",
    detail:
      "Fast mobile loading on Indian 4G networks, obvious calls to action, and zero confusing jargon or dead-end pages.",
  },
  {
    title: "Clear Communication",
    description: "Stay involved and informed throughout your project.",
    detail:
      "Written scope milestones, transparent INR estimates, direct WhatsApp/call check-ins, and full ownership of your domains and code.",
  },
  {
    title: "Growth-Focused Thinking",
    description: "Solutions designed with your future in mind.",
    detail:
      "Every launch ships with clean technical SEO, analytics tracking, and modular code ready for Phase-2 expansion.",
  },
] as const;

export const simpleProcessSteps = [
  {
    number: "01",
    title: "Share Your Idea",
    description: "Tell us about your business and what you want to achieve.",
    deliverable: "Deliverable: Clear goal brief & existing site/account review",
  },
  {
    number: "02",
    title: "Discover Possibilities",
    description: "Together, we find the right services for your goals.",
    deliverable: "Deliverable: Written technical scope, timeline & INR cost breakdown",
  },
  {
    number: "03",
    title: "Bring It to Life",
    description: "We turn your ideas into meaningful digital experiences.",
    deliverable: "Deliverable: Staging links to test design, copy & live workflows",
  },
  {
    number: "04",
    title: "Launch & Grow",
    description: "Take your next step with confidence.",
    deliverable: "Deliverable: Verified deployment, SEO indexing, tracking & ongoing care",
  },
] as const;

export const completeHomeFaqs: readonly CompleteFaqItem[] = [
  {
    question: "Can I get multiple services in one place?",
    answer:
      "Yes. Choose individual services or combine multiple solutions based on your business requirements.",
  },
  {
    question: "Do you work with startups and small businesses?",
    answer:
      "Yes. Our services are designed for individuals, startups, growing businesses and established organisations.",
  },
  {
    question: "Can you help improve my Google visibility?",
    answer:
      "Yes. Our SEO services focus on improving organic visibility and helping relevant customers discover your business.",
  },
  {
    question: "Can you create a mobile app for my business?",
    answer:
      "Yes. We offer mobile app solutions based on your business and customer requirements.",
  },
  {
    question: "Can I improve my existing website or app?",
    answer:
      "Yes. We can review your existing experience and recommend suitable improvements.",
  },
  {
    question: "How much will my project cost?",
    answer:
      "Pricing depends on your requirements, selected services and project scope.",
  },
  {
    question: "How do I get started?",
    answer:
      "Share your idea with us, and we can discuss the right next steps together.",
  },
];
