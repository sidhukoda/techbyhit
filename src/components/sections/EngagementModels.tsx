import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { engagementModels } from "@/data/home";

export function EngagementModels() {
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
      {engagementModels.map((model) => (
        <div
          key={model.code}
          className="flex flex-col justify-between rounded-[22px] border border-[#e2e8f0] bg-white p-7 shadow-[0_8px_24px_rgba(15,23,42,0.04)] transition-all hover:border-[#0066e6] hover:shadow-[0_18px_36px_rgba(0,102,230,0.08)] md:p-9"
        >
          <div>
            <p className="inline-flex rounded-full bg-[#eff6ff] px-3 py-1 text-xs font-semibold text-[#0066e6]">
              {model.code}
            </p>
            <h3 className="mt-4 text-[24px] font-semibold leading-snug text-[#0f172a]">
              {model.title}
            </h3>
            <p className="mt-3 text-[16.5px] leading-relaxed text-[#475569]">
              {model.bestFor}
            </p>

            <div className="mt-6 border-y border-[#dce6f2] py-4">
              <p className="font-[var(--font-heading)] text-xl font-medium text-[#0f172a]">
                {model.pricingGuide}
              </p>
              <p className="mt-1 text-xs font-medium uppercase tracking-wider text-[#475569]">
                {model.cadence}
              </p>
            </div>

            <ul className="mt-6 space-y-3 text-sm text-[#0f172a]">
              {model.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#0070f3]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 pt-4">
            <Link
              href={model.href}
              className="btn-liquid-primary w-full justify-between px-5 py-3 text-sm font-medium"
            >
              <span>{model.ctaLabel}</span>
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/15">
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
}
