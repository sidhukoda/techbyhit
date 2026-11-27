import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, Check } from "lucide-react";
import { getSolutionBySlug, solutions } from "@/content/solutions";
import { services } from "@/content/services";
import { buildMetadata } from "@/lib/seo/metadata";
import { breadcrumbJsonLd } from "@/lib/seo/jsonld";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export function generateStaticParams() {
  return solutions.map((sol) => ({ slug: sol.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const sol = getSolutionBySlug(slug);
  if (!sol) {
    return buildMetadata({
      title: "Solution Not Found | TechbyHIT",
      description: "Requested solution page was not found.",
      path: `/solutions/${slug}`,
      noIndex: true,
    });
  }
  return buildMetadata({
    title: `${sol.objective} | Business Solutions India | TechbyHIT`,
    description: sol.summary,
    path: `/solutions/${sol.slug}`,
  });
}

export default async function SolutionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const sol = getSolutionBySlug(slug);
  if (!sol) {
    notFound();
  }

  const matched = services.filter((s) => sol.recommendedServiceSlugs.includes(s.slug));

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Solutions", path: "/solutions" },
          { name: sol.objective, path: `/solutions/${sol.slug}` },
        ])}
      />

      <section className="border-b border-[var(--color-border)] py-16 md:py-24">
        <div className="container-site max-w-4xl">
          <Breadcrumbs
            items={[
              { label: "Solutions", href: "/solutions" },
              { label: sol.objective },
            ]}
          />
          <p className="text-xs font-medium text-xs uppercase text-[var(--color-accent)]">
            Solution Blueprint · Typical Timeline: {sol.timelineEstimate}
          </p>
          <h1 className="mt-3">{sol.objective}</h1>
          <p className="mt-5 text-lg leading-relaxed text-[var(--color-muted)]">
            {sol.summary}
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-site max-w-4xl space-y-12">
          <div className="border border-[var(--color-border)] bg-[var(--color-surface)] p-8">
            <h2 className="text-2xl">Common problem context</h2>
            <p className="mt-3 text-base leading-relaxed text-[var(--color-muted)]">
              {sol.problemContext}
            </p>
          </div>

          <div>
            <h2 className="text-2xl">Recommended approach</h2>
            <ul className="mt-5 space-y-3">
              {sol.recommendedApproach.map((item) => (
                <li key={item} className="flex items-start gap-3 text-base text-[var(--color-ink)]">
                  <Check
                    className="mt-1 h-4 w-4 shrink-0 text-[var(--color-accent)]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="mb-6 text-2xl">Core services involved</h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {matched.map((svc) => (
                <Link
                  key={svc.slug}
                  href={`/services/${svc.slug}`}
                  className="border border-[var(--color-border)] bg-[var(--color-surface)] p-6 transition-colors hover:border-[var(--color-ink)]"
                >
                  <h3 className="text-lg">{svc.title}</h3>
                  <p className="mt-2 text-sm text-[var(--color-muted)]">{svc.summary}</p>
                </Link>
              ))}
            </div>
          </div>

          <div className="border-t border-[var(--color-border)] pt-8">
            <Link
              href={`/contact?service=${encodeURIComponent(sol.objective)}`}
              className="inline-flex items-center gap-2 bg-[var(--color-accent)] px-6 py-3.5 text-base font-medium text-white hover:bg-[var(--color-accent-hover)]"
            >
              <span>Plan This Objective With TechbyHIT</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
