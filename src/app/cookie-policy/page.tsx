import { buildMetadata } from "@/lib/seo/metadata";
import { breadcrumbJsonLd } from "@/lib/seo/jsonld";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { siteConfig } from "@/config/site";

export const metadata = buildMetadata({
  title: "Cookie Policy | TechbyHIT",
  description:
    "How techbyhit.com uses essential browser functionality and optional consent-aware analytics cookies.",
  path: "/cookie-policy",
});

export default function CookiePolicyPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Cookie Policy", path: "/cookie-policy" },
        ])}
      />

      <section className="section-pad">
        <div className="container-site max-w-3xl space-y-6">
          <Breadcrumbs items={[{ label: "Cookie Policy" }]} />
          <h1>Cookie Policy</h1>
          <p className="text-sm text-[var(--color-muted)]">
            Last updated: November 27, 2026
          </p>
          <p className="text-base leading-relaxed text-[var(--color-ink)]">
            TechbyHIT minimizes cookie usage and avoids invasive third-party tracking
            scripts. We do not set authentication or advertising tracking cookies without
            explicit configuration and consent.
          </p>
          <h2 className="pt-3 text-2xl">1. Essential Functionality</h2>
          <p className="text-base leading-relaxed text-[var(--color-ink)]">
            Basic navigation, form validation, and 3D rendering preferences (such as
            checking reduced-motion settings) run strictly in memory in your browser and
            do not require persistent tracking cookies.
          </p>
          <h2 className="pt-3 text-2xl">2. Analytics Measurement</h2>
          <p className="text-base leading-relaxed text-[var(--color-ink)]">
            Where Google Analytics 4 is configured on production builds, IP
            anonymization is enabled to understand aggregate page traffic and conversion
            events such as enquiry submissions or WhatsApp clicks.
          </p>
          <h2 className="pt-3 text-2xl">3. Questions</h2>
          <p className="text-base leading-relaxed text-[var(--color-ink)]">
            Contact{" "}
            <a
              href={siteConfig.contact.emailHref}
              className="text-[var(--color-accent)] underline"
            >
              {siteConfig.contact.email}
            </a>{" "}
            for any privacy or cookie questions.
          </p>
        </div>
      </section>
    </>
  );
}
