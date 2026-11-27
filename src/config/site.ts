export const siteConfig = {
  name: "TechbyHIT",
  legalName: "TechbyHIT",
  tagline: "Digital Product, Web Engineering & Growth Studio",
  domain: "techbyhit.com",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://techbyhit.com",
  description:
    "TechbyHIT is an independent Indian technology and digital growth studio designing and building websites, web software, and organic search systems for businesses across India.",
  founder: {
    name: "Siddushines",
    role: "Founder & Principal Strategist",
    linkedin: "https://www.linkedin.com/in/siddushines",
  },
  contact: {
    phoneDisplay: "+91 77196 06181",
    phoneHref: "tel:+917719606181",
    whatsappHref:
      "https://wa.me/917719606181?text=Hi%20TechbyHIT%20Team%2C%20I%20would%20like%20to%20discuss%20a%20project.",
    email: "contact@techbyhit.com",
    emailHref: "mailto:contact@techbyhit.com",
    workingHours: [
      { day: "Monday to Friday", hours: "10:00 AM - 7:00 PM IST" },
      { day: "Saturday", hours: "10:00 AM - 4:00 PM IST" },
      { day: "Sunday", hours: "Closed" },
    ],
    serviceArea: "Remote-first across India",
    indianMarkets: [
      "Delhi NCR",
      "Mumbai",
      "Bengaluru",
      "Hyderabad",
      "Pune",
      "Chennai",
      "Ahmedabad",
      "Kolkata",
      "Chandigarh",
      "Punjab",
    ],
  },
  social: {
    instagram: "https://instagram.com/techbyhit",
    linkedin: "https://www.linkedin.com/in/siddushines",
  },
  nav: [
    { label: "Services", href: "/services" },
    { label: "Solutions", href: "/solutions" },
    { label: "Industries", href: "/industries" },
    { label: "Our Work", href: "/work" },
    { label: "Company", href: "/about" },
    { label: "Insights", href: "/insights" },
  ],
} as const;
