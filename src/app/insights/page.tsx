import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buildMetadata } from "@/lib/seo/metadata";
import { breadcrumbJsonLd } from "@/lib/seo/jsonld";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { articles } from "@/content/articles";

export const metadata = buildMetadata({
  title: "Insights & Guides on Web Development & SEO in India | TechbyHIT",
  description:
    "Practical guides on website costs in India, Next.js vs React, technical SEO, local SEO, and website redesigns written for Indian business owners.",
  path: "/insights",
});

export default function InsightsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Insights", path: "/insights" },
        ])}
      />

      <section className="border-b border-[var(--color-border)] py-16 md:py-24">
        <div className="container-site">
          <Breadcrumbs items={[{ label: "Insights" }]} />
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent)]">
            Insights
          </p>
          <h1 className="mt-3 max-w-4xl">
            Practical guides on web engineering and organic search in India.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[var(--color-muted)]">
            Clear explanations of pricing, architecture choices, and SEO fundamentals
            without hype or filler.
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-site grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => (
            <article
              key={article.slug}
              className="flex flex-col justify-between border border-[var(--color-border)] bg-[var(--color-surface)] p-7"
            >
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-[var(--color-accent)]">
                  {article.category} · {article.readTime}
                </p>
                <h2 className="mt-3 text-2xl">
                  <Link
                    href={`/insights/${article.slug}`}
                    className="transition-colors hover:text-[var(--color-accent)]"
                  >
                    {article.title}
                  </Link>
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[var(--color-muted)]">
                  {article.excerpt}
                </p>
              </div>
              <div className="mt-6 flex items-center justify-between border-t border-[var(--color-border)] pt-4 text-xs text-[var(--color-muted)]">
                <span>Updated {article.updatedAt}</span>
                <Link
                  href={`/insights/${article.slug}`}
                  className="inline-flex items-center gap-1 font-medium text-[var(--color-ink)] hover:text-[var(--color-accent)]"
                >
                  <span>Read</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
