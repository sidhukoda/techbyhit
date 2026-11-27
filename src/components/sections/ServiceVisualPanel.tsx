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
      <div className="rounded-[18px] border border-[#d9dade] bg-[#f7f7f6] p-5">
        <div className="mb-3 flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-[#6255d8]">
          <span>Website &amp; Responsive Experience</span>
          <span className="text-[#62666e]">Desktop + Mobile</span>
        </div>
        <div className="border border-[#222329] bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-[#e5e6ea] bg-[#f4f4f6] px-3 py-1.5 text-[10px] text-[#5c6068]">
            <span>Fast Loading Business Website</span>
            <span>techbyhit.com</span>
          </div>
          <div className="relative aspect-[16/10] w-full">
            <Image
              src="/concepts/techbyhit-home-desktop.webp"
              alt="Responsive desktop website visual built by TechbyHIT"
              fill
              sizes="(max-width: 1024px) 92vw, 460px"
              className="object-cover object-top"
            />
          </div>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2 text-center text-[11px] font-medium text-[#222329]">
          <div className="border border-[#e1e2e6] bg-white py-2">Mobile Ready</div>
          <div className="border border-[#e1e2e6] bg-white py-2">Clear Enquiry Path</div>
          <div className="border border-[#e1e2e6] bg-white py-2">Search Indexed</div>
        </div>
      </div>
    );
  }

  if (kind === "mobile-app-development") {
    return (
      <div className="rounded-[18px] border border-[#d9dade] bg-[#f7f7f6] p-5">
        <div className="mb-3 flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-[#6255d8]">
          <span>Android &amp; iPhone App Preview</span>
          <span className="text-[#62666e]">Mobile Customer Experience</span>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-12">
          <div className="relative aspect-[4/3] border border-[#d4d6dc] bg-white sm:col-span-6">
            <Image
              src="/images/mobile-workspace.webp"
              alt="Real smartphone and laptop mobile application testing workspace"
              fill
              sizes="(max-width: 768px) 90vw, 240px"
              className="object-cover"
            />
          </div>
          <div className="flex flex-col justify-between border border-[#222329] bg-white p-3.5 sm:col-span-6">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#695ce6]">
                Mobile Booking &amp; Orders
              </p>
              <p className="mt-1 text-sm font-bold text-[#222329]">
                Your Business in Customers&apos; Hands
              </p>
              <p className="mt-1.5 text-xs text-[#5c6068]">
                Direct appointment alerts, order updates, and simple navigation on Android &amp; iOS.
              </p>
            </div>
            <div className="mt-3 bg-[#222329] py-2 text-center text-[11px] font-semibold text-white">
              Request App Prototype
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (kind === "seo-growth") {
    return (
      <div className="rounded-[18px] border border-[#d9dade] bg-[#f7f7f6] p-5">
        <div className="mb-3 flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-[#6255d8]">
          <span>Search &amp; Local Visibility</span>
          <span className="text-[#62666e]">Authentic Local Listing</span>
        </div>
        <div className="grid grid-cols-1 gap-3 border border-[#d4d6dc] bg-white p-4 sm:grid-cols-12 sm:items-center">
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
            <div className="border border-[#cfd1d6] bg-[#f7f7f6] px-3 py-1.5 text-[11px] text-[#222329]">
              trusted clinic consultation near me
            </div>
            <p className="mt-2.5 text-[10px] text-[#5c6068]">yourclinic.in &rsaquo; consultation</p>
            <p className="mt-0.5 text-sm font-bold text-[#6255d8]">
              Same-Day OPD Consultations &amp; Care Hours
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#444850]">
              Clean service structure, accurate consultation timings, and direct phone support.
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (kind === "digital-marketing") {
    return (
      <div className="rounded-[18px] border border-[#d9dade] bg-[#f7f7f6] p-5">
        <div className="mb-3 flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-[#f16f4f]">
          <span>Targeted Search &amp; Social Campaigns</span>
          <span className="text-[#62666e]">Enquiry Focused</span>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-12">
          <div className="relative aspect-[4/3] border border-[#d4d6dc] bg-white sm:col-span-6">
            <Image
              src="/images/dm-team-analytics.webp"
              alt="Digital marketing strategists reviewing campaign analytics data together"
              fill
              sizes="(max-width: 768px) 90vw, 240px"
              className="object-cover"
            />
          </div>
          <div className="flex flex-col justify-between border border-[#d4d6dc] bg-white p-3.5 sm:col-span-6">
            <div>
              <span className="text-[10px] font-bold uppercase text-[#222329]">Sponsored Search</span>
              <p className="mt-1 text-xs font-bold text-[#6255d8]">
                Custom Business Websites Built for Indian Customers
              </p>
              <p className="mt-1 text-[11px] text-[#5c6068]">
                Direct enquiry landing pages matched cleanly to campaign intent.
              </p>
            </div>
            <div className="mt-3 bg-[#222329] py-1.5 text-center text-[10px] font-semibold text-white">
              Request Proposal
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (kind === "branding-design" || kind === "ui-ux-design") {
    return (
      <div className="rounded-[18px] border border-[#d9dade] bg-[#f7f7f6] p-5">
        <div className="mb-3 flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-[#6255d8]">
          <span>
            {kind === "branding-design" ? "Brand Identity & Craft" : "UI/UX Wireframes & Systems"}
          </span>
          <span className="text-[#62666e]">Design Studio</span>
        </div>
        <div className="border border-[#d4d6dc] bg-white">
          <div className="relative aspect-[16/9] w-full">
            <Image
              src="/images/brand-studio.webp"
              alt="Designer working on laptop, graphic drawing tablet, and colour swatch guides"
              fill
              sizes="(max-width: 1024px) 92vw, 460px"
              className="object-cover"
            />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#e5e6ea] px-4 py-3 text-xs text-[#222329]">
            <span className="font-semibold">
              {kind === "branding-design"
                ? "Custom Logo · Swatches · Packaging · Print Collateral"
                : "Wireframes · Interface Hierarchy · Mobile Ergonomics"}
            </span>
            <span className="font-bold text-[#695ce6]">TechbyHIT Studio</span>
          </div>
        </div>
      </div>
    );
  }

  if (kind === "ecommerce-solutions" || kind === "social-media") {
    return (
      <div className="rounded-[18px] border border-[#d9dade] bg-[#faf6f1] p-5">
        <div className="mb-3 flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-[#9a5b3e]">
          <span>
            {kind === "ecommerce-solutions"
              ? "Online Store & Product Experience"
              : "Social Presence & Campaign Creative"}
          </span>
          <span className="text-[#6a5b52]">Authentic Visuals</span>
        </div>
        <div className="grid grid-cols-12 items-center border border-[#2c221e]/20 bg-white">
          <div className="relative col-span-5 aspect-square bg-[#efe7dc]">
            <Image
              src="/concepts/skincare-product.webp"
              alt="Minimalist botanical skincare retail display photography"
              fill
              sizes="220px"
              className="object-cover"
            />
          </div>
          <div className="col-span-7 space-y-2 p-3.5 text-[#2c221e]">
            <p className="text-[10px] font-bold uppercase text-[#9a5b3e]">
              {kind === "ecommerce-solutions" ? "Storefront Collection" : "Instagram & Meta Feed"}
            </p>
            <p className="text-sm font-bold leading-snug">
              {kind === "ecommerce-solutions"
                ? "Botanical Care Range · Fast Mobile Checkout"
                : "Consistent Brand Feed & Campaign Shoots"}
            </p>
            <p className="text-xs text-[#6a5b52]">
              {kind === "ecommerce-solutions"
                ? "UPI, Card & COD checkout ready"
                : "Weekly Reels, carousels & lead hooks"}
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (kind === "ai-automation") {
    return (
      <div className="rounded-[18px] border border-[#d9dade] bg-[#f7f7f6] p-5">
        <div className="mb-3 flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-[#6255d8]">
          <span>AI &amp; Automated Business Workflows</span>
          <span className="text-[#62666e]">Save Daily Time</span>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-12 sm:items-stretch">
          <div className="relative aspect-[4/3] border border-[#d4d6dc] bg-white sm:col-span-5">
            <Image
              src="/images/mobile-workspace.webp"
              alt="Connected desktop and mobile notification workflow"
              fill
              sizes="210px"
              className="object-cover"
            />
          </div>
          <div className="space-y-2 text-xs sm:col-span-7">
            <div className="border border-[#d4d6dc] bg-white p-2.5">
              <span className="text-[10px] font-bold uppercase text-[#6255d8]">01 Trigger</span>
              <p className="font-semibold text-[#222329]">New Enquiry or Order Received</p>
            </div>
            <div className="border border-[#d4d6dc] bg-[#efedff] p-2.5">
              <span className="text-[10px] font-bold uppercase text-[#695ce6]">02 Smart Sort</span>
              <p className="font-semibold text-[#222329]">Categorises Need &amp; Priority</p>
            </div>
            <div className="border border-[#222329] bg-white p-2.5">
              <span className="text-[10px] font-bold uppercase text-[#f16f4f]">03 Team Alert</span>
              <p className="font-semibold text-[#222329]">WhatsApp &amp; Email Follow-Up Ready</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (kind === "custom-software") {
    return (
      <div className="rounded-[18px] border border-[#d9dade] bg-[#f7f7f6] p-5">
        <div className="mb-3 flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-[#222329]">
          <span>Custom Business Portals &amp; Systems</span>
          <span className="text-[#6255d8]">Operations Hub</span>
        </div>
        <div className="grid grid-cols-1 gap-3 border border-[#222329] bg-white p-4 sm:grid-cols-12 sm:items-center">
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
            <div className="flex items-center justify-between border border-[#e5e6ea] bg-[#f7f7f6] px-3 py-2">
              <span className="font-medium text-[#222329]">Quotation #QT-1042</span>
              <span className="font-semibold text-[#695ce6]">Approved</span>
            </div>
            <div className="flex items-center justify-between border border-[#e5e6ea] bg-[#f7f7f6] px-3 py-2">
              <span className="font-medium text-[#222329]">Billing &amp; Order Desk</span>
              <span className="font-semibold text-[#222329]">Synced</span>
            </div>
            <div className="flex items-center justify-between border border-[#e5e6ea] bg-[#f7f7f6] px-3 py-2">
              <span className="font-medium text-[#222329]">Security &amp; Backups</span>
              <span className="font-semibold text-[#f16f4f]">Active</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (kind === "event-management") {
    return (
      <div className="rounded-[18px] border border-[#d9dade] bg-[#f7f7f6] p-5">
        <div className="mb-3 flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-[#6255d8]">
          <span>Event Websites, Tickets &amp; Registrations</span>
          <span className="text-[#62666e]">Live Crowd Scale</span>
        </div>
        <div className="border border-[#222329] bg-white">
          <div className="relative aspect-[16/9] w-full">
            <Image
              src="/images/event-conference.webp"
              alt="Live auditorium conference stage and attendees during keynote presentation"
              fill
              sizes="(max-width: 1024px) 92vw, 460px"
              className="object-cover"
            />
          </div>
          <div className="grid grid-cols-3 divide-x divide-[#e5e6ea] px-3 py-2.5 text-center text-[11px] text-[#222329]">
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
      <div className="rounded-[18px] border border-[#d9dade] bg-[#f7f7f6] p-5">
        <div className="mb-3 flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-[#6255d8]">
          <span>Educational Websites &amp; Campus Portals</span>
          <span className="text-[#62666e]">Schools &amp; Institutes</span>
        </div>
        <div className="border border-[#d4d6dc] bg-white">
          <div className="relative aspect-[16/9] w-full">
            <Image
              src="/images/education-campus.webp"
              alt="University students collaborating around a laptop in an academic hall"
              fill
              sizes="(max-width: 1024px) 92vw, 460px"
              className="object-cover object-top"
            />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 text-xs text-[#222329]">
            <span className="font-semibold">Course Directory · Admissions · Student Notices</span>
            <span className="font-bold text-[#695ce6]">Campus Portal</span>
          </div>
        </div>
      </div>
    );
  }

  // Content Creation & Digital Consulting
  return (
    <div className="border border-[#d9dade] bg-[#f7f7f6] p-5">
      <div className="mb-3 flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-[#6255d8]">
        <span>
          {kind === "content-creation"
            ? "Editorial Content & Strategy"
            : "Digital Consulting & Roadmap"}
        </span>
        <span className="text-[#62666e]">Business Alignment</span>
      </div>
      <div className="border border-[#d4d6dc] bg-white">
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
        <div className="grid grid-cols-3 gap-2 border-t border-[#e5e6ea] p-3 text-center text-[11px] text-[#222329]">
          <span className="font-semibold">01 Audit Goals</span>
          <span className="font-semibold">02 Build Foundation</span>
          <span className="font-semibold">03 Grow Inquiries</span>
        </div>
      </div>
    </div>
  );
}
