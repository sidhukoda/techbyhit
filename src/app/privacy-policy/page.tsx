import { buildMetadata } from "@/lib/seo/metadata";
import { breadcrumbJsonLd } from "@/lib/seo/jsonld";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { siteConfig } from "@/config/site";

export const metadata = buildMetadata({
  title: "Privacy Policy | TechbyHIT",
  description:
    "How TechbyHIT collects, uses, and protects enquiry information submitted through techbyhit.com.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Privacy Policy", path: "/privacy-policy" },
        ])}
      />

      <section className="section-pad">
        <div className="container-site max-w-3xl space-y-8">
          <Breadcrumbs items={[{ label: "Privacy Policy" }]} />
          <h1>Privacy Policy</h1>
          <p className="text-sm text-[var(--color-muted)]">
            Last updated: November 27, 2026
          </p>

          <div className="space-y-6 text-base leading-relaxed text-[var(--color-ink)]">
            <p>
              TechbyHIT respects your privacy and collects only the information needed
              to respond to your business enquiries and improve website reliability.
            </p>

            <h2 className="pt-4 text-2xl">1. Information We Collect</h2>
            <p>
              When you submit our project enquiry form, we collect your full name,
              business name, email address, phone number, selected service, estimated
              budget range, and project description. We do not require user accounts or
              store payment card details on this website.
            </p>

            <h2 className="pt-4 text-2xl">2. How We Use Your Information</h2>
            <p>
              Your enquiry details are used solely to review your requirements, prepare
              project proposals, and communicate with you regarding TechbyHIT services.
              We do not sell, rent, or trade your contact details to third parties.
            </p>

            <h2 className="pt-4 text-2xl">3. Analytics & Cookies</h2>
            <p>
              Where Google Analytics 4 is enabled, we configure IP anonymization to
              understand aggregate page traffic and conversion events such as enquiry
              submissions and contact clicks.
            </p>

            <h2 className="pt-4 text-2xl">4. Data Retention & Deletion Requests</h2>
            <p>
              We retain enquiry correspondence only for as long as necessary to conduct
              business communications or maintain project records. You may request access
              to, correction of, or deletion of your contact information by emailing{" "}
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
