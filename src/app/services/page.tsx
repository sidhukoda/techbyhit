import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buildMetadata } from "@/lib/seo/metadata";
import { breadcrumbJsonLd } from "@/lib/seo/jsonld";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { EngagementModels } from "@/components/sections/EngagementModels";
import { ServiceShowcaseExplorer } from "@/components/sections/ServiceShowcaseExplorer";
import { getServicesByPillar } from "@/content/services";

export const metadata = buildMetadata({
  title: "Technology Development & Digital Marketing Services | TechbyHIT",
  description:
    "Explore TechbyHIT website, app and software development alongside SEO, digital marketing and paid campaigns.",
  path: "/services",
});

export default function ServicesPage() {
  const sections = [
    {
      id: "technology",
      code: "TECHNOLOGY DEVELOPMENT",
      title: "Build a stronger digital foundation.",
      subtitle:
        "Websites, mobile applications, custom business software, e-commerce, APIs, and cloud infrastructure.",
      items: getServicesByPillar("technology"),
    },
    {
      id: "marketing",
      code: "DIGITAL MARKETING",
      title: "Help the right people find you.",
      subtitle:
        "Search engine optimization, Google Ads, Meta Ads, PPC performance marketing, social media, and content.",
      items: getServicesByPillar("marketing"),
    },
  ];

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ])}
      />

      <section className="border-b border-[var(--color-border)] py-16 md:py-24">
        <div className="container-site">
          <Breadcrumbs items={[{ label: "Services" }]} />
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-[var(--color-accent)]">
            TechbyHIT Services
          </p>
          <h1 className="mt-3 max-w-5xl">
            Technology development and digital marketing, working together.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[var(--color-muted)]">
            Websites, apps and software create the experience. Search and campaigns help
            people discover it. Explore the services that fit your next goal.
          </p>
          <div className="mt-10">
            <ServiceShowcaseExplorer />
          </div>
        </div>
      </section>

      {sections.map((sec, idx) => (
        <section
          key={sec.id}
          id={sec.id}
          className={`section-pad border-b border-[var(--color-border)] ${
            idx % 2 === 0 ? "bg-[var(--color-surface)]" : "bg-[var(--color-paper)]"
          }`}
        >
          <div className="container-site">
            <div className="mb-10 max-w-2xl">
              <p className="text-xs font-medium text-xs uppercase text-[var(--color-accent)]">
                {sec.code}
              </p>
              <h2 className="mt-2">{sec.title}</h2>
              <p className="mt-2 text-base text-[var(--color-muted)]">{sec.subtitle}</p>
            </div>

            <div className="space-y-4">
              {sec.items.map((service, itemIdx) => (
                <div
                  key={service.slug}
                  className={`group grid grid-cols-1 gap-5 rounded-[22px] border p-6 shadow-[0_8px_24px_rgba(15,23,42,0.04)] transition-all lg:grid-cols-12 lg:items-center ${
                    itemIdx % 2 === 0
                      ? "border-[#d5e6f8] bg-gradient-to-r from-[#ffffff] to-[#f4f8ff] hover:border-[#0070f3] hover:shadow-[0_14px_32px_rgba(0,112,243,0.09)]"
                      : "border-[#fde6c8] bg-gradient-to-r from-[#ffffff] to-[#fff9f2] hover:border-[#ea6a00] hover:shadow-[0_14px_32px_rgba(234,106,0,0.09)]"
                  }`}
                >
                  <div className="lg:col-span-4">
                    <h3 className="text-xl md:text-2xl text-[#0f172a]">
                      <Link
                        href={`/services/${service.slug}`}
                        className="transition-colors hover:text-[#0070f3]"
                      >
                        {service.title}
                      </Link>
                    </h3>
                  </div>
                  <div className="lg:col-span-5">
                    <p className="text-sm leading-relaxed text-[#475569]">
                      {service.summary}
                    </p>
                  </div>
                  <div className="lg:col-span-3 lg:flex lg:justify-end">
                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex items-center gap-2.5 text-sm font-semibold text-[#0f172a] transition-colors hover:text-[#0070f3]"
                    >
                      <span>Explore {service.shortTitle}</span>
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#d5e6f8] bg-[#eff6ff] text-[#0f172a] transition-colors group-hover:border-[#0070f3] group-hover:bg-[#0070f3] group-hover:text-white">
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}

      <section className="section-pad bg-[var(--color-surface)]">
        <div className="container-site">
          <div className="mb-10 max-w-2xl">
            <p className="text-xs font-medium text-xs uppercase text-[var(--color-muted)]">
              Engagement Structures
            </p>
            <h2 className="mt-2">Flexible models built around your stage</h2>
          </div>
          <EngagementModels />
        </div>
      </section>
    </>
  );
}
