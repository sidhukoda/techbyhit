import { buildMetadata } from "@/lib/seo/metadata";
import { breadcrumbJsonLd } from "@/lib/seo/jsonld";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { siteConfig } from "@/config/site";

export const metadata = buildMetadata({
  title: "Terms of Service | TechbyHIT",
  description:
    "Terms governing the use of techbyhit.com and general engagement principles for TechbyHIT services.",
  path: "/terms-of-service",
});

export default function TermsOfServicePage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Terms of Service", path: "/terms-of-service" },
        ])}
      />

      <section className="section-pad">
        <div className="container-site max-w-3xl space-y-8">
          <Breadcrumbs items={[{ label: "Terms of Service" }]} />
          <h1>Terms of Service</h1>
          <p className="text-sm text-[var(--color-muted)]">
            Last updated: November 27, 2026
          </p>

          <div className="space-y-6 text-base leading-relaxed text-[var(--color-ink)]">
            <p>
              By accessing techbyhit.com, you agree to these terms. Project engagements
              with TechbyHIT are governed by separate written proposals or statements of
              work agreed upon between TechbyHIT and the client.
            </p>

            <h2 className="pt-4 text-2xl">1. Website Information & Estimates</h2>
            <p>
              Indicative INR pricing ranges and timelines published on this website are
              for general planning guidance. Final project fees, milestones, and
              deliverables are confirmed in writing after requirement discovery.
            </p>

            <h2 className="pt-4 text-2xl">2. Intellectual Property</h2>
            <p>
              All original content, code, and brand assets on techbyhit.com belong to
              TechbyHIT unless otherwise noted. Upon full settlement of agreed project
              invoices, clients receive ownership of their custom project deliverables as
              specified in their project agreement.
            </p>

            <h2 className="pt-4 text-2xl">3. Search Engine Outcomes</h2>
            <p>
              Search engine rankings depend on third-party algorithms and market
              competition. TechbyHIT follows ethical technical and content best
              practices and does not guarantee specific search engine positions.
            </p>

            <h2 className="pt-4 text-2xl">4. Contact</h2>
            <p>
              For questions regarding these terms, contact{" "}
              <a
                href={siteConfig.contact.emailHref}
                className="text-[var(--color-accent)] underline"
              >
                {siteConfig.contact.email}
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
