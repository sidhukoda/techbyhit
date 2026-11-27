import Link from "next/link";
import { ArrowRight } from "lucide-react";

const MARKETING_CHANNELS = [
  {
    code: "INTENT CAPTURE",
    title: "Google Ads & Search PPC",
    slug: "google-ads",
    role: "Captures buyers actively searching for your products or services across Google India.",
  },
  {
    code: "DEMAND & RETARGETING",
    title: "Meta Ads (Facebook & Instagram)",
    slug: "meta-ads",
    role: "Introduces visual offers to targeted audiences and brings back site visitors via Pixel & CAPI.",
  },
  {
    code: "COMPOUNDING VISIBILITY",
    title: "Organic & Technical SEO",
    slug: "search-engine-optimization",
    role: "Builds long-term non-branded search equity so acquisition costs do not depend solely on ads.",
  },
  {
    code: "BRAND FAMILIARITY",
    title: "Social Media & Content",
    slug: "social-media-marketing",
    role: "Educates buyers across LinkedIn, Instagram, YouTube, and your Insights library.",
  },
  {
    code: "RETENTION & ALERTS",
    title: "Email & WhatsApp Automation",
    slug: "email-whatsapp-marketing",
    role: "Follows up with opt-in enquiries promptly and turns one-time buyers into repeat customers.",
  },
  {
    code: "MEASUREMENT",
    title: "GA4, GTM & CRO",
    slug: "analytics-tracking",
    role: "Connects ad clicks to genuine phone, WhatsApp, and form conversions while improving page clarity.",
  },
] as const;

export function MarketingEcosystemPanel() {
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 gap-px bg-[var(--color-border)] md:grid-cols-2 lg:grid-cols-3">
        {MARKETING_CHANNELS.map((ch) => (
          <div
            key={ch.slug}
            className="flex flex-col justify-between bg-[var(--color-surface)] p-7"
          >
            <div>
              <p className="text-xs font-medium text-[11px] uppercase text-[var(--color-accent)]">
                {ch.code}
              </p>
              <h3 className="mt-2.5 text-xl">{ch.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--color-muted)]">
                {ch.role}
              </p>
            </div>
            <Link
              href={`/services/${ch.slug}`}
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-ink)] hover:text-[var(--color-accent)]"
            >
              <span>View service scope</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
