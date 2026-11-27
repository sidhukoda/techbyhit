import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { engagementModels } from "@/data/home";

export function EngagementModels() {
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
      {engagementModels.map((model, idx) => (
        <div
          key={model.code}
          className={`flex flex-col justify-between rounded-[20px] border p-7 shadow-[0_10px_28px_rgba(42,36,72,0.04)] transition-all hover:border-[#cbc4ee] hover:shadow-[0_18px_36px_rgba(42,36,72,0.08)] md:p-9 ${
            idx % 2 === 0
              ? "border-[#f2e4df] bg-gradient-to-b from-[#fffdfb] to-[#fff7f4]"
              : "border-[#eae7f4] bg-gradient-to-b from-[#fcfbff] to-[#f6f4fe]"
          }`}
        >
          <div>
            <p className="inline-flex rounded-full bg-[#efedff] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#6255d8]">
              {model.code}
            </p>
            <h3 className="mt-4 text-2xl text-[#201e2b]">{model.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-[#5a576c]">
              {model.bestFor}
            </p>

            <div className="mt-6 border-y border-[#eae7f4] py-4">
              <p className="font-[var(--font-heading)] text-xl font-medium text-[#201e2b]">
                {model.pricingGuide}
              </p>
              <p className="mt-1 text-xs font-medium uppercase tracking-wider text-[#5a576c]">
                {model.cadence}
              </p>
            </div>

            <ul className="mt-6 space-y-3 text-sm text-[#201e2b]">
              {model.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#6255d8]"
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
