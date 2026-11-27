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
          <p className="text-xs font-medium text-xs uppercase text-[var(--color-accent)]">
            Industry Solutions · India
          </p>
          <h1 className="mt-3">Digital engineering for {industry.name}.</h1>
          <p className="mt-5 text-lg leading-relaxed text-[var(--color-muted)]">
            {industry.summary}
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-site space-y-12">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div className="border border-[var(--color-border)] bg-[var(--color-surface)] p-8">
              <h2 className="text-2xl">Challenges we address</h2>
              <ul className="mt-5 space-y-3 text-base text-[var(--color-muted)]">
                {industry.challenges.map((c) => (
                  <li key={c} className="flex items-start gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[var(--color-ink)]" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border border-[var(--color-border)] bg-[var(--color-surface)] p-8">
              <h2 className="text-2xl">TechbyHIT approach</h2>
              <ul className="mt-5 space-y-3 text-base text-[var(--color-ink)]">
                {industry.approach.map((a) => (
                  <li key={a} className="flex items-start gap-3">
                    <Check
                      className="mt-1 h-4 w-4 shrink-0 text-[var(--color-accent)]"
                      aria-hidden="true"
                    />
                    <span>{a}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div>
            <h2 className="mb-6 text-2xl">Recommended services</h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {matchedServices.map((svc) => (
                <Link
                  key={svc.slug}
                  href={`/services/${svc.slug}`}
                  className="border border-[var(--color-border)] bg-[var(--color-surface)] p-6 transition-colors hover:border-[var(--color-ink)]"
                >
                  <h3 className="text-xl">{svc.title}</h3>
                  <p className="mt-2 text-sm text-[var(--color-muted)]">
                    {svc.summary}
                  </p>
                </Link>
              ))}
            </div>
          </div>

          <div className="border-t border-[var(--color-border)] pt-8">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-[var(--color-accent)] px-6 py-3.5 text-base font-medium text-white hover:bg-[var(--color-accent-hover)]"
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
