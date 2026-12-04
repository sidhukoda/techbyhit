import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buildMetadata } from "@/lib/seo/metadata";
import { breadcrumbJsonLd } from "@/lib/seo/jsonld";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ProcessJourney } from "@/components/sections/ProcessJourney";
import { EngagementModels } from "@/components/sections/EngagementModels";

export const metadata = buildMetadata({
  title: "Our Approach | Design, Development & Growth Working Together | TechbyHIT",
  description:
    "How TechbyHIT brings website design, mobile apps, search visibility, and digital marketing together under one clear, results-focused workflow.",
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
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#0070f3]">
            How We Work
          </p>
          <h1 className="mt-3 text-[#0f172a]">
            Design, development, and marketing working together for your business.
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-[#475569]">
            Instead of splitting your website designer, app developer, and marketing team
            across disconnected vendors, we bring everything under one roof so your speed,
            customer experience, and growth goals pull in the exact same direction.
          </p>
        </div>
      </section>

      <section className="section-pad border-b border-[#dce6f2] bg-[#eff5fc]/75">
        <div className="container-site">
          <h2 className="mb-8 text-[#0f172a]">Our 6-step project workflow</h2>
          <div className="rounded-[24px] border border-[#dce6f2] bg-white p-6 shadow-[0_12px_32px_rgba(15,23,42,0.045)] md:p-10">
            <ProcessJourney />
          </div>
        </div>
      </section>

      <section className="section-pad border-b border-[var(--color-border)] bg-white">
        <div className="container-site">
          <h2 className="mb-8 text-[#0f172a]">Flexible ways to work with us</h2>
          <EngagementModels />
          <div className="mt-10">
            <Link
              href="/contact"
              className="btn-liquid-primary rounded-full px-7 py-3.5 text-base font-semibold"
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
