import Image from "next/image";
import type { OrbitServiceId } from "@/data/hero-orbit";

function resolveCategory(slug: string): OrbitServiceId {
  if (
    slug === "website-development" ||
    slug === "nextjs-development" ||
    slug === "website-redesign" ||
    slug === "website-maintenance"
  ) {
    return "website-development";
  }
  if (slug === "mobile-app-development") return "mobile-app-development";
  if (slug.includes("seo") || slug === "seo-growth") return "seo-growth";
  if (
    slug === "digital-marketing" ||
    slug === "google-ads" ||
    slug === "meta-ads" ||
    slug === "ppc-performance-marketing" ||
    slug === "conversion-rate-optimization"
  ) {
    return "digital-marketing";
  }
  if (slug === "branding-design") return "branding-design";
  if (slug === "ui-ux-design") return "ui-ux-design";
  if (slug === "ecommerce-development" || slug === "ecommerce-solutions") {
    return "ecommerce-solutions";
  }
  if (
    slug === "ai-solutions" ||
    slug === "ai-automation" ||
    slug === "business-automation" ||
    slug === "business-management" ||
    slug === "email-whatsapp-marketing"
  ) {
    return "ai-automation";
  }
  if (
    slug === "software-development" ||
    slug === "custom-software" ||
    slug === "backend-api-development" ||
    slug === "cloud-devops" ||
    slug === "website-security" ||
    slug === "monitoring-intelligence" ||
    slug === "analytics-tracking"
  ) {
    return "custom-software";
  }
  if (slug === "social-media-marketing" || slug === "social-media") {
    return "social-media";
  }
  if (slug === "content-marketing" || slug === "content-creation") {
    return "content-creation";
  }
  if (slug === "event-management") return "event-management";
  if (slug === "educational-solutions") return "educational-solutions";
  if (slug === "digital-consulting") return "digital-consulting";
  return "website-development";
}

export function ServiceVisualPanel({ slug }: { slug: string }) {
  const kind = resolveCategory(slug);

  if (kind === "website-development") {
    return (
      <div className="rounded-[20px] border border-[#dce6f2] bg-[#f1f7fe] p-5">
        <div className="mb-3 flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-[#0070f3]">
          <span>Business Website Preview</span>
          <span className="text-[#475569]">Desktop + Mobile</span>
        </div>
        <div className="overflow-hidden rounded-[14px] border border-[#cbd5e1] bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-[#dce6f2] bg-[#f8fbff] px-3 py-1.5 text-[10px] text-[#475569]">
            <span>Fast Customer-Focused Website</span>
            <span>yourbusiness.in</span>
          </div>
          <div className="relative aspect-[16/10] w-full">
            <Image
              src="/images/tech-software-desk.webp"
              alt="Clean modern laptop workspace creating fast business websites"
              fill
              sizes="(max-width: 1024px) 92vw, 460px"
              className="object-cover"
            />
          </div>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2 text-center text-[11px] font-semibold text-[#0f172a]">
          <div className="rounded-[10px] border border-[#dce6f2] bg-white py-2">Mobile Ready</div>
          <div className="rounded-[10px] border border-[#dce6f2] bg-white py-2">Clear Enquiry Path</div>
          <div className="rounded-[10px] border border-[#dce6f2] bg-white py-2">Search Ready</div>
        </div>
      </div>
    );
  }

  if (kind === "mobile-app-development") {
    return (
      <div className="rounded-[20px] border border-[#dce6f2] bg-[#f1f7fe] p-5">
        <div className="mb-3 flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-[#0070f3]">
          <span>Android &amp; iPhone App Preview</span>
          <span className="text-[#475569]">Mobile Customer Experience</span>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-12">
          <div className="relative aspect-[4/3] border border-[#cbd5e1] bg-white sm:col-span-6">
            <Image
              src="/images/mobile-workspace.webp"
              alt="Real smartphone and laptop mobile application testing workspace"
              fill
              sizes="(max-width: 768px) 90vw, 240px"
              className="object-cover"
            />
          </div>
          <div className="flex flex-col justify-between border border-[#0f172a] bg-white p-3.5 sm:col-span-6">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#0070f3]">
                Mobile Booking &amp; Orders
              </p>
              <p className="mt-1 text-sm font-bold text-[#0f172a]">
                Your Business in Customers&apos; Hands
              </p>
              <p className="mt-1.5 text-xs text-[#475569]">
                Direct appointment alerts, order updates, and simple navigation on Android &amp; iOS.
              </p>
            </div>
            <div className="mt-3 rounded-full bg-[#0b1324] py-2 text-center text-[11px] font-semibold text-white">
              Request App Prototype
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (kind === "seo-growth") {
    return (
      <div className="rounded-[20px] border border-[#dce6f2] bg-[#f1f7fe] p-5">
        <div className="mb-3 flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-[#0070f3]">
          <span>Search &amp; Local Visibility</span>
          <span className="text-[#475569]">Authentic Local Listing</span>
        </div>
        <div className="grid grid-cols-1 gap-3 border border-[#cbd5e1] bg-white p-4 sm:grid-cols-12 sm:items-center">
          <div className="relative aspect-[4/3] bg-[#eae5dc] sm:col-span-5">
            <Image
              src="/concepts/healthcare-interior.webp"
              alt="Medical professional consulting with patient in modern bright clinic office"
              fill
              sizes="220px"
              className="object-cover"
            />
          </div>
          <div className="sm:col-span-7">
            <div className="border border-[#cbd5e1] bg-[#f1f7fe] px-3 py-1.5 text-[11px] text-[#0f172a]">
              trusted clinic consultation near me
            </div>
            <p className="mt-2.5 text-[10px] text-[#475569]">yourclinic.in &rsaquo; consultation</p>
            <p className="mt-0.5 text-sm font-bold text-[#0070f3]">
              Same-Day OPD Consultations &amp; Care Hours
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#334155]">
              Clean service structure, accurate consultation timings, and direct phone support.
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (kind === "digital-marketing") {
    return (
      <div className="rounded-[20px] border border-[#dce6f2] bg-[#f1f7fe] p-5">
        <div className="mb-3 flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-[#0284c7]">
          <span>Targeted Search &amp; Social Campaigns</span>
          <span className="text-[#475569]">Enquiry Focused</span>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-12">
          <div className="relative aspect-[4/3] border border-[#cbd5e1] bg-white sm:col-span-6">
            <Image
              src="/images/dm-team-analytics.webp"
              alt="Digital marketing strategists reviewing campaign analytics data together"
              fill
              sizes="(max-width: 768px) 90vw, 240px"
              className="object-cover"
            />
          </div>
          <div className="flex flex-col justify-between border border-[#cbd5e1] bg-white p-3.5 sm:col-span-6">
            <div>
              <span className="text-[10px] font-bold uppercase text-[#0f172a]">Sponsored Search</span>
              <p className="mt-1 text-xs font-bold text-[#0070f3]">
                Custom Business Websites Built for Indian Customers
              </p>
              <p className="mt-1 text-[11px] text-[#475569]">
                Direct enquiry landing pages matched cleanly to campaign intent.
              </p>
            </div>
            <div className="mt-3 rounded-full bg-[#0b1324] py-1.5 text-center text-[10px] font-semibold text-white">
              Request Proposal
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (kind === "branding-design" || kind === "ui-ux-design") {
    return (
      <div className="rounded-[20px] border border-[#dce6f2] bg-[#f1f7fe] p-5">
        <div className="mb-3 flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-[#0070f3]">
          <span>
            {kind === "branding-design" ? "Brand Identity & Craft" : "UI/UX Wireframes & Systems"}
          </span>
          <span className="text-[#475569]">Design Studio</span>
        </div>
        <div className="border border-[#cbd5e1] bg-white">
          <div className="relative aspect-[16/9] w-full">
            <Image
              src="/images/brand-studio.webp"
              alt="Designer working on laptop, graphic drawing tablet, and colour swatch guides"
              fill
              sizes="(max-width: 1024px) 92vw, 460px"
              className="object-cover"
            />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#e2e8f0] px-4 py-3 text-xs text-[#0f172a]">
            <span className="font-semibold">
              {kind === "branding-design"
                ? "Custom Logo · Swatches · Packaging · Print Collateral"
                : "Wireframes · Interface Hierarchy · Mobile Ergonomics"}
            </span>
            <span className="font-bold text-[#0070f3]">Brand Ready</span>
          </div>
        </div>
      </div>
    );
  }

  if (kind === "ecommerce-solutions" || kind === "social-media") {
    return (
      <div className="rounded-[20px] border border-[#dce6f2] bg-[#f1f7fe] p-5">
        <div className="mb-3 flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-[#0070f3]">
          <span>
            {kind === "ecommerce-solutions"
              ? "Online Store & Product Experience"
              : "Social Presence & Campaign Creative"}
          </span>
          <span className="text-[#475569]">Customer Focused</span>
        </div>
        <div className="grid grid-cols-12 items-center overflow-hidden rounded-[14px] border border-[#cbd5e1] bg-white">
          <div className="relative col-span-5 aspect-square bg-[#eff6ff]">
            <Image
              src="/concepts/skincare-product.webp"
              alt="Modern botanical product showcase photography"
              fill
              sizes="220px"
              className="object-cover"
            />
          </div>
          <div className="col-span-7 space-y-2 p-3.5 text-[#0f172a]">
            <p className="text-[10px] font-bold uppercase text-[#0070f3]">
              {kind === "ecommerce-solutions" ? "Storefront Collection" : "Social Feed & Reels"}
            </p>
            <p className="text-sm font-bold leading-snug">
              {kind === "ecommerce-solutions"
                ? "Product Catalogue · Fast Mobile Checkout"
                : "Consistent Brand Posts & Audience Growth"}
            </p>
            <p className="text-xs text-[#475569]">
              {kind === "ecommerce-solutions"
                ? "UPI, Card & COD checkout ready"
                : "Weekly creatives, reels & direct lead hooks"}
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (kind === "ai-automation") {
    return (
      <div className="rounded-[20px] border border-[#dce6f2] bg-[#f1f7fe] p-5">
        <div className="mb-3 flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-[#0070f3]">
          <span>AI &amp; Automated Business Workflows</span>
          <span className="text-[#475569]">Save Daily Time</span>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-12 sm:items-stretch">
          <div className="relative aspect-[4/3] border border-[#cbd5e1] bg-white sm:col-span-5">
            <Image
              src="/images/mobile-workspace.webp"
              alt="Connected desktop and mobile notification workflow"
              fill
              sizes="210px"
              className="object-cover"
            />
          </div>
          <div className="space-y-2 text-xs sm:col-span-7">
            <div className="border border-[#cbd5e1] bg-white p-2.5">
              <span className="text-[10px] font-bold uppercase text-[#0070f3]">01 Trigger</span>
              <p className="font-semibold text-[#0f172a]">New Enquiry or Order Received</p>
            </div>
            <div className="border border-[#cbd5e1] bg-[#e0f2fe] p-2.5">
              <span className="text-[10px] font-bold uppercase text-[#0070f3]">02 Smart Sort</span>
              <p className="font-semibold text-[#0f172a]">Categorises Need &amp; Priority</p>
            </div>
            <div className="border border-[#0f172a] bg-white p-2.5">
              <span className="text-[10px] font-bold uppercase text-[#0284c7]">03 Team Alert</span>
              <p className="font-semibold text-[#0f172a]">WhatsApp &amp; Email Follow-Up Ready</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (kind === "custom-software") {
    return (
      <div className="rounded-[20px] border border-[#dce6f2] bg-[#f1f7fe] p-5">
        <div className="mb-3 flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-[#0f172a]">
          <span>Custom Business Portals &amp; Systems</span>
          <span className="text-[#0070f3]">Operations Hub</span>
        </div>
        <div className="grid grid-cols-1 gap-3 border border-[#0f172a] bg-white p-4 sm:grid-cols-12 sm:items-center">
          <div className="relative aspect-[4/3] sm:col-span-5">
            <Image
              src="/images/cnc-milling.webp"
              alt="Precision manufacturing workflow supported by custom operational software"
              fill
              sizes="210px"
              className="object-cover"
            />
          </div>
          <div className="space-y-2 text-xs sm:col-span-7">
            <div className="flex items-center justify-between border border-[#dce6f2] bg-[#f8fbff] px-3 py-2">
              <span className="font-medium text-[#0f172a]">Quotation #QT-1042</span>
              <span className="font-semibold text-[#0070f3]">Approved</span>
            </div>
            <div className="flex items-center justify-between border border-[#dce6f2] bg-[#f8fbff] px-3 py-2">
              <span className="font-medium text-[#0f172a]">Billing &amp; Order Desk</span>
              <span className="font-semibold text-[#0f172a]">Synced</span>
            </div>
            <div className="flex items-center justify-between border border-[#dce6f2] bg-[#f8fbff] px-3 py-2">
              <span className="font-medium text-[#0f172a]">Security &amp; Backups</span>
              <span className="font-semibold text-[#0284c7]">Active</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (kind === "event-management") {
    return (
      <div className="rounded-[20px] border border-[#dce6f2] bg-[#f1f7fe] p-5">
        <div className="mb-3 flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-[#0070f3]">
          <span>Event Websites, Tickets &amp; Registrations</span>
          <span className="text-[#475569]">Live Crowd Scale</span>
        </div>
        <div className="border border-[#0f172a] bg-white">
          <div className="relative aspect-[16/9] w-full">
            <Image
              src="/images/event-conference.webp"
              alt="Live auditorium conference stage and attendees during keynote presentation"
              fill
              sizes="(max-width: 1024px) 92vw, 460px"
              className="object-cover"
            />
          </div>
          <div className="grid grid-cols-3 divide-x divide-[#e2e8f0] px-3 py-2.5 text-center text-[11px] text-[#0f172a]">
            <span className="font-semibold">Online Signup</span>
            <span className="font-semibold">QR Entry Pass</span>
            <span className="font-semibold">Digital Certificates</span>
          </div>
        </div>
      </div>
    );
  }

  if (kind === "educational-solutions") {
    return (
      <div className="rounded-[20px] border border-[#dce6f2] bg-[#f1f7fe] p-5">
        <div className="mb-3 flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-[#0070f3]">
          <span>Educational Websites &amp; Campus Portals</span>
          <span className="text-[#475569]">Schools &amp; Institutes</span>
        </div>
        <div className="border border-[#cbd5e1] bg-white">
          <div className="relative aspect-[16/9] w-full">
            <Image
              src="/images/education-campus.webp"
              alt="University students collaborating around a laptop in an academic hall"
              fill
              sizes="(max-width: 1024px) 92vw, 460px"
              className="object-cover object-top"
            />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 text-xs text-[#0f172a]">
            <span className="font-semibold">Course Directory · Admissions · Student Notices</span>
            <span className="font-bold text-[#0070f3]">Campus Portal</span>
          </div>
        </div>
      </div>
    );
  }

  // Content Creation & Digital Consulting
  return (
    <div className="rounded-[20px] border border-[#dce6f2] bg-[#f1f7fe] p-5">
      <div className="mb-3 flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-[#0070f3]">
        <span>
          {kind === "content-creation"
            ? "Editorial Content & Strategy"
            : "Digital Consulting & Roadmap"}
        </span>
        <span className="text-[#475569]">Business Alignment</span>
      </div>
      <div className="border border-[#cbd5e1] bg-white">
        <div className="relative aspect-[16/9] w-full">
          <Image
            src={kind === "content-creation" ? "/images/dm-data-presentation.webp" : "/images/team-consulting.webp"}
            alt={
              kind === "content-creation"
                ? "Marketing specialist analyzing campaign performance and content metrics on a laptop"
                : "Strategy and consulting team collaborating over marketing and growth documents"
            }
            fill
            sizes="(max-width: 1024px) 92vw, 460px"
            className="object-cover"
          />
        </div>
        <div className="grid grid-cols-3 gap-2 border-t border-[#e2e8f0] p-3 text-center text-[11px] text-[#0f172a]">
          <span className="font-semibold">01 Audit Goals</span>
          <span className="font-semibold">02 Build Foundation</span>
          <span className="font-semibold">03 Grow Inquiries</span>
        </div>
      </div>
    </div>
  );
}
