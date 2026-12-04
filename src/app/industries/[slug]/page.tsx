import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, Check } from "lucide-react";
import { industries } from "@/data/home";
import { services } from "@/content/services";
import { buildMetadata } from "@/lib/seo/metadata";
import { breadcrumbJsonLd } from "@/lib/seo/jsonld";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export function generateStaticParams() {
  return industries.map((ind) => ({ slug: ind.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const industry = industries.find((i) => i.slug === slug);
  if (!industry) {
    return buildMetadata({
      title: "Industry Not Found | TechbyHIT",
      description: "Requested industry page was not found.",
      path: `/industries/${slug}`,
      noIndex: true,
    });
  }
  return buildMetadata({
    title: `Web Development & SEO for ${industry.name} in India | TechbyHIT`,
    description: industry.summary,
    path: `/industries/${industry.slug}`,
  });
}

export default async function IndustryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const industry = industries.find((i) => i.slug === slug);
  if (!industry) {
    notFound();
  }

  const matchedServices = services.filter((s) =>
    industry.recommendedServices.includes(s.slug)
  );

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Industries", path: "/industries" },
          { name: industry.name, path: `/industries/${industry.slug}` },
        ])}
      />

      <section className="border-b border-[var(--color-border)] py-16 md:py-24">
        <div className="container-site max-w-4xl">
          <Breadcrumbs
            items={[
              { label: "Industries", href: "/industries" },
              { label: industry.name },
            ]}
          />
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#0070f3]">
            Industry Solutions · India
          </p>
          <h1 className="mt-3 text-[#0f172a]">
            Websites, software &amp; digital growth for {industry.name}.
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-[#475569]">
            {industry.summary}
          </p>
        </div>
      </section>

      <section className="section-pad bg-[#eff5fc]/65">
        <div className="container-site space-y-12">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div className="rounded-[22px] border border-[#dce6f2] bg-white p-8 shadow-[0_10px_28px_rgba(15,23,42,0.04)]">
              <h2 className="text-2xl text-[#0f172a]">Challenges we help solve</h2>
              <ul className="mt-5 space-y-3 text-base text-[#475569]">
                {industry.challenges.map((c) => (
                  <li key={c} className="flex items-start gap-3">
                    <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#0070f3]" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[22px] border border-[#d5e6f8] bg-gradient-to-b from-[#ffffff] to-[#f1f7fe] p-8 shadow-[0_10px_28px_rgba(0,112,243,0.05)]">
              <h2 className="text-2xl text-[#0f172a]">Our approach for {industry.name}</h2>
              <ul className="mt-5 space-y-3 text-base text-[#0f172a]">
                {industry.approach.map((a) => (
                  <li key={a} className="flex items-start gap-3">
                    <Check
                      className="mt-1 h-4 w-4 shrink-0 text-[#0070f3]"
                      aria-hidden="true"
                    />
                    <span>{a}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div>
            <h2 className="mb-6 text-2xl text-[#0f172a]">Recommended services</h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {matchedServices.map((svc, idx) => (
                <Link
                  key={svc.slug}
                  href={`/services/${svc.slug}`}
                  className={`rounded-[22px] border p-6 shadow-[0_8px_24px_rgba(15,23,42,0.035)] transition-all hover:border-[#38bdf8] hover:shadow-[0_16px_36px_rgba(0,112,243,0.08)] ${
                    idx % 2 === 0
                      ? "border-[#d5e6f8] bg-white"
                      : "border-[#dce5f0] bg-[#f8fbff]"
                  }`}
                >
                  <h3 className="text-xl text-[#0f172a]">{svc.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                    {svc.summary}
                  </p>
                </Link>
              ))}
            </div>
          </div>

          <div className="border-t border-[#dce6f2] pt-8">
            <Link
              href="/contact"
              className="btn-liquid-primary rounded-full px-7 py-3.5 text-base font-semibold"
            >
              <span>Start a Project for {industry.name}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
