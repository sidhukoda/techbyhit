import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buildMetadata } from "@/lib/seo/metadata";
import { breadcrumbJsonLd } from "@/lib/seo/jsonld";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { industries } from "@/data/home";
import { services } from "@/content/services";

export const metadata = buildMetadata({
  title: "Industries We Serve Across India | TechbyHIT",
  description:
    "Web development and SEO solutions tailored for Indian startups, local service businesses, MSMEs, e-commerce companies, education, and professional practices.",
  path: "/industries",
});

export default function IndustriesPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Industries", path: "/industries" },
        ])}
      />

      <section className="border-b border-[var(--color-border)] py-16 md:py-24">
        <div className="container-site">
          <Breadcrumbs items={[{ label: "Industries" }]} />
          <p className="text-xs font-medium text-xs uppercase text-[var(--color-accent)]">
            Industries
          </p>
          <h1 className="mt-3 max-w-4xl">
            Your business is different. Your technology should be too.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[var(--color-muted)]">
            Different sectors win customers differently. Explore how we adapt UX,
            engineering, and organic SEO to match how your buyers actually research and
            enquire in India.
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-site space-y-10">
          {industries.map((ind) => {
            const matchedServices = services.filter((s) =>
              ind.recommendedServices.includes(s.slug)
            );
            return (
              <article
                key={ind.slug}
                className="border border-[var(--color-border)] bg-[var(--color-surface)] p-8 md:p-10"
              >
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <h2 className="text-2xl md:text-3xl">
                    <Link
                      href={`/industries/${ind.slug}`}
                      className="transition-colors hover:text-[var(--color-accent)]"
                    >
                      {ind.name}
                    </Link>
                  </h2>
                  <Link
                    href={`/industries/${ind.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-accent)] hover:underline"
                  >
                    <span>View {ind.name} guide</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
                <p className="mt-3 max-w-3xl text-base text-[var(--color-muted)]">
                  {ind.summary}
                </p>

                <div className="mt-6 grid grid-cols-1 gap-8 border-t border-[var(--color-border)] pt-6 md:grid-cols-2">
                  <div>
                    <h3 className="text-sm font-semibold uppercase tracking-wider text-[var(--color-ink)]">
                      Common Challenges
                    </h3>
                    <ul className="mt-3 space-y-2 text-sm text-[var(--color-muted)]">
                      {ind.challenges.map((c) => (
                        <li key={c}>• {c}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold uppercase tracking-wider text-[var(--color-ink)]">
                      Our Approach
                    </h3>
                    <ul className="mt-3 space-y-2 text-sm text-[var(--color-muted)]">
                      {ind.approach.map((a) => (
                        <li key={a}>• {a}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-[var(--color-border)] pt-5">
                  <span className="text-xs font-medium text-xs uppercase text-[var(--color-muted)]">
                    Relevant services:
                  </span>
                  {matchedServices.map((s) => (
                    <Link
                      key={s.slug}
                      href={`/services/${s.slug}`}
                      className="text-sm font-medium text-[var(--color-accent)] hover:underline"
                    >
                      {s.shortTitle}
                    </Link>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}
