import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { articles, getArticleBySlug } from "@/content/articles";
import { services } from "@/content/services";
import { buildMetadata } from "@/lib/seo/metadata";
import { articleJsonLd, breadcrumbJsonLd } from "@/lib/seo/jsonld";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) {
    return buildMetadata({
      title: "Article Not Found | TechbyHIT",
      description: "The requested article was not found.",
      path: `/insights/${slug}`,
      noIndex: true,
    });
  }
  return buildMetadata({
    title: article.seoTitle,
    description: article.seoDescription,
    path: `/insights/${article.slug}`,
    type: "article",
    publishedTime: article.publishedAt,
    modifiedTime: article.updatedAt,
  });
}

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) {
    notFound();
  }

  const related = services.filter((s) => article.relatedServices.includes(s.slug));

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Insights", path: "/insights" },
          { name: article.title, path: `/insights/${article.slug}` },
        ])}
      />
      <JsonLd
        data={articleJsonLd({
          title: article.title,
          description: article.seoDescription,
          path: `/insights/${article.slug}`,
          publishedAt: article.publishedAt,
          updatedAt: article.updatedAt,
          authorName: article.author.name,
          authorUrl: article.author.url,
        })}
      />

      <article className="section-pad">
        <div className="container-site max-w-3xl">
          <Breadcrumbs
            items={[
              { label: "Insights", href: "/insights" },
              { label: article.category },
            ]}
          />

          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent)]">
            {article.category} · {article.readTime}
          </p>
          <h1 className="mt-3">{article.title}</h1>
          <p className="mt-5 text-lg leading-relaxed text-[var(--color-muted)]">
            {article.excerpt}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 border-y border-[var(--color-border)] py-4 text-sm text-[var(--color-muted)]">
            <span>
              By{" "}
              <a
                href={article.author.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[var(--color-ink)] underline hover:text-[var(--color-accent)]"
              >
                {article.author.name}
              </a>
            </span>
            <span>Published: {article.publishedAt}</span>
            <span>Updated: {article.updatedAt}</span>
          </div>

          <div className="mt-10 space-y-10">
            {article.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="text-2xl md:text-3xl">{section.heading}</h2>
                <div className="mt-4 space-y-4 text-base leading-relaxed text-[var(--color-ink)]">
                  {section.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
                {section.bullets && (
                  <ul className="mt-4 space-y-2.5 border-l-2 border-[var(--color-accent)] pl-5 text-base text-[var(--color-ink)]">
                    {section.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          {related.length > 0 && (
            <div className="mt-14 border-t border-[var(--color-border)] pt-10">
              <h2 className="text-xl">Related Services</h2>
              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {related.map((service) => (
                  <Link
                    key={service.slug}
                    href={`/services/${service.slug}`}
                    className="border border-[var(--color-border)] bg-[var(--color-surface)] p-5 transition-colors hover:border-[var(--color-ink)]"
                  >
                    <h3 className="text-lg">{service.title}</h3>
                    <p className="mt-1 text-sm text-[var(--color-muted)]">
                      {service.summary}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          )}

          <div className="mt-12 border border-[var(--color-border)] bg-[var(--color-surface)] p-8">
            <h2 className="text-2xl">Need help applying this to your business?</h2>
            <p className="mt-2 text-base text-[var(--color-muted)]">
              Share your website URL or goals with our team for a practical review.
            </p>
            <Link
              href="/contact"
              className="mt-5 inline-flex items-center gap-2 bg-[var(--color-accent)] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[var(--color-accent-hover)]"
            >
              <span>Discuss Your Project</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </article>
    </>
  );
}
