import { siteConfig } from "@/config/site";
import {
  homeFaqs,
  homeGoals,
  homeIndustries,
  homeProcess,
  homeReasons,
  homeServices,
  homeSolutions,
} from "@/data/home-redesign";
import { services } from "@/content/services";
import { solutions } from "@/content/solutions";
import { projects } from "@/content/projects";
import { articles } from "@/content/articles";

import { AGENT_LINK_HEADER } from "@/lib/agent/constants";

export { AGENT_LINK_HEADER };

export function buildLlmsTxt(): string {
  const baseUrl = siteConfig.url.replace(/\/$/, "");
  return [
    `# ${siteConfig.name}`,
    "",
    `> ${siteConfig.description}`,
    "",
    `TechbyHIT helps startups, SMEs, and established brands across India launch fast websites, mobile apps, online stores, search growth strategies, and business automation under one clear team.`,
    "",
    "## Contact & Availability",
    `- Website: ${baseUrl}/`,
    `- Email: ${siteConfig.contact.email}`,
    `- Phone / WhatsApp: ${siteConfig.contact.phoneDisplay}`,
    `- Service Coverage: ${siteConfig.contact.serviceArea} (${siteConfig.contact.indianMarkets.join(", ")})`,
    `- Hours: Monday to Friday 10:00 AM - 7:00 PM IST, Saturday 10:00 AM - 4:00 PM IST`,
    "",
    "## Key Pages",
    `- [Homepage](${baseUrl}/): Full overview of TechbyHIT services, solutions, case studies, FAQs, and project enquiry form.`,
    `- [Services Directory](${baseUrl}/services): Explore all 15+ core capabilities from website development to AI automation.`,
    `- [Business Solutions](${baseUrl}/solutions): Goal-based service bundles for launching, growing, or streamlining operations.`,
    `- [Our Work & Concepts](${baseUrl}/work): Interactive showcase previews and B2B/D2C reference portals.`,
    `- [About TechbyHIT](${baseUrl}/about): Company story, remote-first team model, and transparent working principles.`,
    `- [Pricing Guide](${baseUrl}/pricing): Realistic INR project scope ranges across starter sites, custom web apps, and stores.`,
    `- [Project Estimator](${baseUrl}/estimator): Interactive INR scope and timeline planner.`,
    `- [Insights & Guides](${baseUrl}/insights): Practical articles on website costs, SEO, and online growth in India.`,
    `- [Contact & Project Brief](${baseUrl}/contact): Step-by-step project planner and direct contact channels.`,
    "",
    "## Core Services",
    ...homeServices.map(
      (svc) => `- [${svc.title}](${baseUrl}${svc.href}): ${svc.lead} ${svc.copy}`
    ),
    "",
    "## Solutions by Goal",
    ...solutions.map(
      (sol) => `- [${sol.objective}](${baseUrl}/solutions/${sol.slug}): ${sol.summary}`
    ),
    "",
    "## Selected Work & Demonstrations",
    ...projects.map(
      (p) => `- [${p.title}](${baseUrl}/case-studies/${p.slug}): ${p.summary}`
    ),
    "",
    "## Agent & Protocol Endpoints",
    `- [Sitemap XML](${baseUrl}/sitemap.xml)`,
    `- [Homepage Markdown](${baseUrl}/api/markdown?path=/)`,
    `- [MCP Server Card (SEP-1649)](${baseUrl}/.well-known/mcp/server-card.json)`,
    `- [MCP Endpoint (Streamable HTTP)](${baseUrl}/api/mcp)`,
    "",
  ].join("\n");
}

export function buildMarkdownForPath(rawPath: string): string {
  const baseUrl = siteConfig.url.replace(/\/$/, "");
  const cleanPath = (rawPath || "/").split("?")[0] || "/";

  if (cleanPath === "/" || cleanPath === "/index.html") {
    return [
      `---`,
      `title: "${siteConfig.name} | Everything Digital. One Powerful Partner."`,
      `canonical: "${baseUrl}/"`,
      `language: "en-IN"`,
      `---`,
      "",
      `# Everything Digital. One Powerful Partner.`,
      "",
      `We create fast websites, friendly mobile apps, and digital marketing campaigns that help real customers discover, trust, and choose you. From your first idea to daily enquiries, our team handles design, launch, and ongoing support smoothly.`,
      "",
      `- Explore Services: ${baseUrl}/services`,
      `- Start a Project: ${baseUrl}/contact`,
      "",
      `## Our 15 Core Services`,
      "",
      ...homeServices.flatMap((svc, i) => [
        `### ${String(i + 1).padStart(2, "0")}. ${svc.title}`,
        `**${svc.lead}**`,
        "",
        svc.copy,
        "",
        `- Highlights: ${svc.points.slice(0, 4).join(" · ")}`,
        `- Link: ${baseUrl}${svc.href}`,
        "",
      ]),
      `## What Would You Like to Achieve?`,
      "",
      ...homeGoals.map((g) => `- **${g.title}**: ${g.copy} (${baseUrl}${g.href})`),
      "",
      `## Solutions by Stage`,
      "",
      ...homeSolutions.map(
        (s) => `- **${s.title}**: ${s.copy} — Includes: ${s.includes} (${baseUrl}${s.href})`
      ),
      "",
      `## Industries We Serve`,
      homeIndustries.join(" · "),
      "",
      `## Why Work With TechbyHIT`,
      ...homeReasons.map(([title, desc]) => `- **${title}**: ${desc}`),
      "",
      `## How We Work`,
      ...homeProcess.map(([step, desc], i) => `${i + 1}. **${step}** — ${desc}`),
      "",
      `## Frequently Asked Questions`,
      "",
      ...homeFaqs.flatMap((faq) => [`### ${faq.question}`, faq.answer, ""]),
      `## Contact`,
      `- Email: ${siteConfig.contact.email}`,
      `- Phone / WhatsApp: ${siteConfig.contact.phoneDisplay}`,
      `- Address: ${siteConfig.contact.serviceArea}`,
      `- Resource Index: ${baseUrl}/llms.txt`,
      "",
    ].join("\n");
  }

  if (cleanPath.startsWith("/services/")) {
    const slug = cleanPath.replace("/services/", "").replace(/\/$/, "");
    const found = services.find((s) => s.slug === slug);
    if (found) {
      return [
        `# ${found.title}`,
        `URL: ${baseUrl}/services/${found.slug}`,
        "",
        `> ${found.summary}`,
        "",
        `## Problems Solved`,
        ...found.problemsSolved.map((p) => `- ${p}`),
        "",
        `## Typical Scope & Deliverables`,
        ...found.scope.map((s) => `- ${s}`),
        "",
        `Get started: ${baseUrl}/contact?service=${encodeURIComponent(found.title)}`,
        "",
      ].join("\n");
    }
  }

  if (cleanPath === "/services") {
    return [
      `# Services — ${siteConfig.name}`,
      `URL: ${baseUrl}/services`,
      "",
      ...services.map((s) => `- **${s.title}** (${baseUrl}/services/${s.slug}): ${s.summary}`),
      "",
    ].join("\n");
  }

  if (cleanPath === "/solutions") {
    return [
      `# Solutions — ${siteConfig.name}`,
      `URL: ${baseUrl}/solutions`,
      "",
      ...solutions.map(
        (sol) => `- **${sol.objective}** (${baseUrl}/solutions/${sol.slug}): ${sol.summary}`
      ),
      "",
    ].join("\n");
  }

  if (cleanPath === "/work" || cleanPath === "/case-studies") {
    return [
      `# Selected Work & Concepts — ${siteConfig.name}`,
      `URL: ${baseUrl}/work`,
      "",
      ...projects.map(
        (p) => `- **${p.title}** (${baseUrl}/case-studies/${p.slug}): ${p.summary}`
      ),
      "",
    ].join("\n");
  }

  if (cleanPath === "/insights") {
    return [
      `# Insights & Practical Guides — ${siteConfig.name}`,
      `URL: ${baseUrl}/insights`,
      "",
      ...articles.map(
        (a) => `- **${a.title}** (${baseUrl}/insights/${a.slug}): ${a.excerpt}`
      ),
      "",
    ].join("\n");
  }

  return [
    `# ${siteConfig.name} — ${cleanPath}`,
    `Canonical: ${baseUrl}${cleanPath}`,
    "",
    siteConfig.description,
    "",
    `- Full Site Guide: ${baseUrl}/llms.txt`,
    `- Email: ${siteConfig.contact.email}`,
    `- Phone: ${siteConfig.contact.phoneDisplay}`,
    "",
  ].join("\n");
}
