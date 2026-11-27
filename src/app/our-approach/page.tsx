import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buildMetadata } from "@/lib/seo/metadata";
import { breadcrumbJsonLd } from "@/lib/seo/jsonld";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ProcessJourney } from "@/components/sections/ProcessJourney";
import { EngagementModels } from "@/components/sections/EngagementModels";

export const metadata = buildMetadata({
  title: "Our Approach & Engineering Methodology | TechbyHIT",
  description:
    "How TechbyHIT connects product discovery, UI/UX systems, Next.js engineering, digital marketing, and transparent INR scopes for Indian businesses.",
  path: "/our-approach",
});

export default function OurApproachPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Our Approach", path: "/our-approach" },
        ])}
      />

      <section className="border-b border-[var(--color-border)] py-16 md:py-24">
        <div className="container-site max-w-4xl">
          <Breadcrumbs items={[{ label: "Our Approach" }]} />
          <p className="text-xs font-medium text-xs uppercase text-[var(--color-accent)]">
            Methodology
          </p>
          <h1 className="mt-3">
            Technology and marketing designed as one connected system.
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-[var(--color-muted)]">
            Most agencies split software engineering, UI/UX design, SEO, and paid
            advertising into disconnected vendors. We align them under one workflow so
            your speed, search architecture, and messaging pull in the same direction.
          </p>
        </div>
      </section>

      <section className="section-pad border-b border-[#dcdde1] bg-[#f7f7f5]">
        <div className="container-site">
          <h2 className="mb-8 text-[#222329]">Six-stage delivery lifecycle</h2>
          <div className="liquid-glass-panel p-6 md:p-10">
            <ProcessJourney />
          </div>
        </div>
      </section>

      <section className="section-pad border-b border-[var(--color-border)] bg-white">
        <div className="container-site">
          <h2 className="mb-8">Engagement models in INR</h2>
          <EngagementModels />
          <div className="mt-10">
            <Link
              href="/contact"
              className="btn-liquid-primary px-6 py-3.5 text-base font-medium"
            >
              <span>Start a Project Enquiry</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
