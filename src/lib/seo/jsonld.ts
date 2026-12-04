import { siteConfig } from "@/config/site";

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${siteConfig.url}/#organization`,
    name: siteConfig.name,
    url: siteConfig.url,
    logo: `${siteConfig.url}/brand/logo.png`,
    email: siteConfig.contact.email,
    telephone: "+917719606181",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Remote-first across India",
      addressRegion: "Punjab",
      addressCountry: "IN",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+91-77196-06181",
      contactType: "customer service",
      email: siteConfig.contact.email,
      areaServed: "IN",
      availableLanguage: ["English", "Hindi", "Punjabi"],
    },
    founder: {
      "@type": "Person",
      name: siteConfig.founder.name,
      url: siteConfig.founder.linkedin,
    },
    areaServed: {
      "@type": "Country",
      name: "India",
    },
    sameAs: [siteConfig.social.instagram, siteConfig.social.linkedin],
  };
}

export function professionalServiceJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${siteConfig.url}/#business`,
    name: siteConfig.name,
    description: siteConfig.description,
    url: `${siteConfig.url}/`,
    logo: `${siteConfig.url}/brand/logo.png`,
    image: `${siteConfig.url}/brand/logo-lockup-dark.png`,
    telephone: "+917719606181",
    email: siteConfig.contact.email,
    priceRange: "₹25,000 - ₹2,50,000+",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Remote-first across India",
      addressRegion: "Punjab",
      addressCountry: "IN",
    },
    areaServed: siteConfig.contact.indianMarkets.map((city) => ({
      "@type": "City",
      name: city,
    })),
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "10:00",
        closes: "19:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Saturday"],
        opens: "10:00",
        closes: "16:00",
      },
    ],
    sameAs: [siteConfig.social.instagram, siteConfig.social.linkedin],
  };
}

export function webPageJsonLd(params: {
  name: string;
  description: string;
  path: string;
}) {
  const pageUrl = `${siteConfig.url}${params.path === "/" ? "/" : params.path}`;
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${pageUrl}#webpage`,
    url: pageUrl,
    name: params.name,
    description: params.description,
    inLanguage: "en-IN",
    isPartOf: { "@id": `${siteConfig.url}/#website` },
    about: { "@id": `${siteConfig.url}/#organization` },
  };
}

export function itemListServicesJsonLd(
  items: readonly { title: string; copy: string; href: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "TechbyHIT Digital Services",
    itemListOrder: "https://schema.org/ItemListOrderAscending",
    numberOfItems: items.length,
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      item: {
        "@type": "Service",
        name: item.title,
        description: item.copy,
        url: `${siteConfig.url}${item.href}`,
        provider: { "@id": `${siteConfig.url}/#organization` },
      },
    })),
  };
}

export function faqPageJsonLd(
  faqs: readonly { question: string; answer: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteConfig.url}/#website`,
    name: siteConfig.name,
    url: `${siteConfig.url}/`,
    inLanguage: "en-IN",
    publisher: {
      "@type": "Organization",
      "@id": `${siteConfig.url}/#organization`,
      name: siteConfig.name,
    },
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${siteConfig.url}${item.path === "/" ? "" : item.path}`,
    })),
  };
}

export function serviceJsonLd(params: {
  name: string;
  description: string;
  path: string;
  serviceType: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: params.name,
    description: params.description,
    serviceType: params.serviceType,
    url: `${siteConfig.url}${params.path}`,
    provider: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    areaServed: {
      "@type": "Country",
      name: "India",
    },
  };
}

export function articleJsonLd(params: {
  title: string;
  description: string;
  path: string;
  publishedAt: string;
  updatedAt: string;
  authorName: string;
  authorUrl: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: params.title,
    description: params.description,
    url: `${siteConfig.url}${params.path}`,
    datePublished: params.publishedAt,
    dateModified: params.updatedAt,
    inLanguage: "en-IN",
    author: {
      "@type": "Person",
      name: params.authorName,
      url: params.authorUrl,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      logo: {
        "@type": "ImageObject",
        url: `${siteConfig.url}/brand/logo.png`,
      },
    },
  };
}
