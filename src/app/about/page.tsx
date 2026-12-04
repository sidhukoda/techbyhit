import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { buildMetadata } from "@/lib/seo/metadata";
import { breadcrumbJsonLd } from "@/lib/seo/jsonld";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { siteConfig } from "@/config/site";

export const metadata = buildMetadata({
  title: "About TechbyHIT | Websites, Apps & Digital Growth Partner in India",
  description:
    "Learn about TechbyHIT. We build reliable websites, mobile apps, online stores, and organic SEO growth systems for Indian businesses.",
  path: "/about",
});

const principles = [
  {
    title: "Clarity before decoration",
    body: "Visitors come to your website to understand what you do, whether they can trust you, and how to reach you. We design every layout around those three answers.",
  },
  {
    title: "Performance is a business feature",
    body: "Across India, most prospects browse on mid-range Android phones over mobile data. Fast server-rendered HTML and lean JavaScript directly protect your enquiries.",
  },
  {
    title: "Honest growth over vanity numbers",
    body: "We do not fabricate client logos, invent review scores, or promise guaranteed Google rankings. We focus on measurable technical health and qualified leads.",
  },
  {
    title: "Complete client ownership",
    body: "Your domain, hosting, analytics, and codebase stay in your control. We build maintainable systems your team can actually understand.",
  },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />

      <section className="border-b border-[var(--color-border)] py-16 md:py-24">
        <div className="container-site">
          <Breadcrumbs items={[{ label: "About" }]} />
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent)]">
                About TechbyHIT
              </p>
              <h1 className="mt-3">
                A practical digital design, website, and growth partner built for Indian
                businesses.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[var(--color-muted)]">
                TechbyHIT (High Impact Team) helps startups, MSMEs, D2C brands, and
                service businesses across India replace slow, outdated websites with
                fast, search-ready digital platforms.
              </p>
            </div>
            <div className="lg:col-span-4">
              <div className="rounded-[22px] border border-[#dce6f2] bg-white/95 p-6 shadow-[0_10px_28px_rgba(15,23,42,0.045)]">
                <p className="inline-flex rounded-full bg-[#e0f2fe] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#0070f3]">
                  Leadership
                </p>
                <h2 className="mt-3 text-2xl text-[#0f172a]">{siteConfig.founder.name}</h2>
                <p className="mt-1 text-sm text-[#475569]">
                  {siteConfig.founder.role}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-[#475569]">
                  Leads technical architecture, search strategy, and client delivery
                  across web development and organic growth engagements.
                </p>
                <a
                  href={siteConfig.founder.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[#0070f3] hover:underline"
                >
                  <span>LinkedIn Profile</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad border-b border-[var(--color-border)] bg-[#eff5fc]/75">
        <div className="container-site">
          <div className="mb-12 max-w-2xl">
            <h2>How we think about building for the web</h2>
            <p className="mt-3 text-base text-[var(--color-muted)]">
              Every decision we make balances design craft, engineering discipline, and
              real-world search visibility in India.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {principles.map((item, idx) => (
              <div
                key={item.title}
                className={`rounded-[22px] border p-7 shadow-[0_10px_28px_rgba(15,23,42,0.045)] ${
                  idx % 2 === 0
                    ? "border-[#d5e6f8] bg-gradient-to-b from-[#ffffff] to-[#f1f7fe]"
                    : "border-[#dce5f0] bg-gradient-to-b from-[#ffffff] to-[#f3f6fb]"
                }`}
              >
                <span
                  className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                    idx % 2 === 0
                      ? "bg-[#e0f2fe] text-[#0070f3]"
                      : "bg-[#e6edf7] text-[#0f172a]"
                  }`}
                >
                  0{idx + 1}
                </span>
                <h3 className="mt-4 text-xl text-[#0f172a]">{item.title}</h3>
                <p className="mt-3 text-base leading-relaxed text-[#475569]">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-site">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <h2>Serving businesses remotely across India</h2>
              <p className="mt-4 text-base leading-relaxed text-[var(--color-muted)]">
                TechbyHIT operates remote-first across India, partnering with founders
                and teams in {siteConfig.contact.indianMarkets.join(", ")} and beyond.
                All collaboration happens through structured video calls, shared
                documentation, and direct WhatsApp/email communication.
              </p>
            </div>
            <div className="lg:col-span-5 lg:text-right">
              <Link
                href="/contact"
                className="btn-liquid-primary px-6 py-3.5 text-base font-medium"
              >
                <span>Start a Conversation</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
