import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({
  title: "Page Not Found | TechbyHIT",
  description: "The requested page could not be found on TechbyHIT.",
  path: "/404",
  noIndex: true,
});

export default function NotFound() {
  return (
    <section className="section-pad">
      <div className="container-site max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent)]">
          404 Error
        </p>
        <h1 className="mt-3">This page is no longer available.</h1>
        <p className="mt-4 text-base leading-relaxed text-[var(--color-muted)]">
          The URL you visited may have been moved or retired during our website upgrade.
          You can return to the homepage or explore our services below.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link
            href="/"
            className="btn-liquid-primary px-5 py-3 text-sm font-medium"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-5 py-3 text-sm font-medium text-[var(--color-ink)] hover:border-[var(--color-ink)]"
          >
            <span>Explore Services</span>
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-5 py-3 text-sm font-medium text-[var(--color-ink)] hover:border-[var(--color-ink)]"
          >
            <span>Contact Us</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
