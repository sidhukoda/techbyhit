"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2, AlertCircle, Loader2, Check } from "lucide-react";
import {
  budgetRangesInr,
  businessObjectives,
  contactSchema,
  multiServiceOptions,
  timelineOptions,
} from "@/lib/validation/contact";
import { trackEvent } from "@/lib/analytics/events";

interface FieldErrors {
  [key: string]: string | undefined;
}

const STEPS = [
  { id: 1, title: "Objective" },
  { id: 2, title: "Services" },
  { id: 3, title: "Requirements" },
  { id: 4, title: "Budget & Pace" },
  { id: 5, title: "Contact" },
  { id: 6, title: "Review" },
] as const;

function mapInitialServices(raw?: string): string[] {
  if (!raw) return [];
  const lower = raw.toLowerCase();
  const matched: string[] = [];
  if (lower.includes("website") || lower.includes("redesign") || lower.includes("next")) {
    matched.push("Website Development");
  }
  if (lower.includes("mobile") || lower.includes("app")) {
    matched.push("Mobile App Development");
  }
  if (lower.includes("software") || lower.includes("saas") || lower.includes("backend")) {
    matched.push("Custom Software / SaaS");
  }
  if (lower.includes("commerce")) {
    matched.push("E-Commerce Storefront");
  }
  if (lower.includes("ui/ux") || lower.includes("design") || lower.includes("brand")) {
    matched.push("UI/UX & Brand Design");
  }
  if (lower.includes("seo") || lower.includes("content")) {
    matched.push("SEO & Content");
  }
  if (lower.includes("ads") || lower.includes("ppc") || lower.includes("marketing")) {
    matched.push("Google Ads / Meta Ads / PPC");
  }
  if (lower.includes("analytics") || lower.includes("monitor")) {
    matched.push("Analytics & Monitoring");
  }
  if (lower.includes("ai") || lower.includes("automation")) {
    matched.push("AI & Workflow Automation");
  }
  if (lower.includes("security") || lower.includes("cloud") || lower.includes("maint")) {
    matched.push("Cloud, Security & Maintenance");
  }
  return matched.length > 0 ? matched : ["Website Development"];
}

export function ContactForm({
  defaultService,
  defaultBudget,
  defaultScope,
}: {
  defaultService?: string;
  defaultBudget?: string;
  defaultScope?: string;
}) {
  const [step, setStep] = useState(1);

  const [primaryObjective, setPrimaryObjective] = useState(
    defaultService ? businessObjectives[0] : ""
  );
  const [selectedServices, setSelectedServices] = useState<string[]>(() =>
    mapInitialServices(defaultService)
  );
  const [businessStage, setBusinessStage] = useState("Existing business");
  const [existingWebsite, setExistingWebsite] = useState("");
  const [description, setDescription] = useState(
    defaultScope ? `Estimated Scope: ${defaultScope}\n\nProject details: ` : ""
  );
  const [budgetInr, setBudgetInr] = useState(() => {
    if (!defaultBudget) return "";
    const normalized = defaultBudget.replace("–", "-");
    return budgetRangesInr.includes(normalized as (typeof budgetRangesInr)[number])
      ? normalized
      : "";
  });
  const [timeline, setTimeline] = useState("1 to 2 months");

  const [fullName, setFullName] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState("");

  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [serverMessage, setServerMessage] = useState("");

  function toggleService(item: string) {
    setSelectedServices((prev) =>
      prev.includes(item) ? prev.filter((s) => s !== item) : [...prev, item]
    );
    setErrors((prev) => ({ ...prev, service: undefined }));
  }

  function validateStep(currentStep: number): boolean {
    setErrors({});
    if (currentStep === 1 && !primaryObjective) {
      setErrors({ primaryObjective: "Please choose your primary business objective." });
      return false;
    }
    if (currentStep === 2 && selectedServices.length === 0) {
      setErrors({ service: "Please select at least one required service." });
      return false;
    }
    if (currentStep === 3 && description.trim().length < 20) {
      setErrors({
        description: "Please describe your project or requirements (at least 20 characters).",
      });
      return false;
    }
    if (currentStep === 4 && !budgetInr) {
      setErrors({
        budgetInr: "Please select an INR budget range or choose 'Not sure yet, need guidance'.",
      });
      return false;
    }
    if (currentStep === 5) {
      const partial = contactSchema.safeParse({
        primaryObjective: primaryObjective || businessObjectives[0],
        service: selectedServices.join(", ") || "Website Development",
        businessStage,
        existingWebsite,
        description:
          description.trim().length >= 20
            ? description
            : "Placeholder requirement details for step check",
        budgetInr: budgetInr || "Not sure yet, need guidance",
        timeline,
        fullName,
        businessName,
        email,
        phone,
        consent,
        website,
      });
      if (!partial.success) {
        const nextErrors: FieldErrors = {};
        for (const issue of partial.error.issues) {
          const key = String(issue.path[0] || "form");
          if (["fullName", "businessName", "email", "phone", "consent"].includes(key)) {
            if (!nextErrors[key]) nextErrors[key] = issue.message;
          }
        }
        if (Object.keys(nextErrors).length > 0) {
          setErrors(nextErrors);
          return false;
        }
      }
    }
    return true;
  }

  function goNext() {
    if (validateStep(step)) {
      setStep((prev) => Math.min(6, prev + 1));
    }
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrors({});
    setServerMessage("");

    const payload = {
      primaryObjective,
      service: selectedServices.join(", "),
      businessStage,
      existingWebsite,
      description,
      budgetInr,
      timeline,
      fullName,
      businessName,
      email,
      phone,
      consent,
      website,
    };

    const parsed = contactSchema.safeParse(payload);
    if (!parsed.success) {
      const nextErrors: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] || "form");
        if (!nextErrors[key]) nextErrors[key] = issue.message;
      }
      setErrors(nextErrors);
      return;
    }

    setStatus("submitting");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      const result = (await response.json()) as {
        ok?: boolean;
        message?: string;
        errors?: FieldErrors;
      };

      if (!response.ok || !result.ok) {
        setStatus("error");
        if (result.errors) setErrors(result.errors);
        setServerMessage(
          result.message || "We could not submit your enquiry right now. Please try again."
        );
        return;
      }

      setStatus("success");
      setServerMessage(
        result.message ||
          "Thank you. Your project brief has been received and our team will respond within one business day."
      );
      trackEvent("contact_form_success", {
        service: parsed.data.service,
        budget: parsed.data.budgetInr,
      });
    } catch {
      setStatus("error");
      setServerMessage(
        "A network error occurred while sending your enquiry. Please try again or reach us on WhatsApp."
      );
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-8"
      {...({
        toolname: "submit_detailed_project_brief",
        tooldescription:
          "Submit a detailed project planner brief specifying goals, services, INR budget range, timeline, and contact info.",
      } as Record<string, string>)}
    >
      {/* Honeypot */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      {/* 6-Step Progress Bar */}
      <nav aria-label="Project planner steps" className="grid grid-cols-3 gap-1.5 sm:grid-cols-6">
        {STEPS.map((s) => {
          const isCurrent = step === s.id;
          const isCompleted = step > s.id;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => {
                if (s.id < step) setStep(s.id);
              }}
              disabled={s.id > step}
              className={`border px-2.5 py-2 text-left transition-colors ${
                isCurrent
                  ? "border-[#222329] bg-[#222329] text-white"
                  : isCompleted
                    ? "border-[#222329]/35 bg-white text-[#222329]"
                    : "border-[#dcdde1] bg-[#f7f7f5] text-[#5c6068]"
              }`}
            >
              <span className="text-xs font-medium block text-[10px] uppercase">0{s.id}</span>
              <span className="block truncate text-xs font-medium">{s.title}</span>
            </button>
          );
        })}
      </nav>

      {/* Step 1: Business Objective */}
      {step === 1 && (
        <div className="space-y-4">
          <h3 className="text-xl">Step 1: What is your primary business objective?</h3>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {businessObjectives.map((obj) => {
              const active = primaryObjective === obj;
              return (
                <button
                  key={obj}
                  type="button"
                  onClick={() => {
                    setPrimaryObjective(obj);
                    setErrors({});
                  }}
                  aria-pressed={active}
                  className={`border px-4 py-3.5 text-left text-sm font-medium transition-colors ${
                    active
                      ? "border-[#222329] bg-[#222329] text-white"
                      : "border-[var(--color-border-strong)] bg-[var(--color-paper)] text-[var(--color-ink)] hover:border-[#222329]"
                  }`}
                >
                  {obj}
                </button>
              );
            })}
          </div>
          {errors.primaryObjective && (
            <p className="text-xs text-[var(--color-error)]">{errors.primaryObjective}</p>
          )}
        </div>
      )}

      {/* Step 2: Multi-Select Services */}
      {step === 2 && (
        <div className="space-y-4">
          <h3 className="text-xl">Step 2: Select all services you may need</h3>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {multiServiceOptions.map((item) => {
              const checked = selectedServices.includes(item);
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => toggleService(item)}
                  aria-pressed={checked}
                  className={`flex items-center justify-between gap-3 border px-4 py-3 text-left text-sm font-medium transition-colors ${
                    checked
                      ? "border-[var(--color-accent)] bg-[var(--color-accent-soft)] text-[var(--color-ink)]"
                      : "border-[var(--color-border-strong)] bg-[var(--color-paper)] text-[var(--color-ink)] hover:border-[var(--color-ink)]"
                  }`}
                >
                  <span>{item}</span>
                  <span
                    className={`flex h-4 w-4 shrink-0 items-center justify-center border ${
                      checked
                        ? "border-[#222329] bg-[#222329] text-white"
                        : "border-black/20 bg-white"
                    }`}
                  >
                    {checked && <Check className="h-3 w-3" aria-hidden="true" />}
                  </span>
                </button>
              );
            })}
          </div>
          {errors.service && (
            <p className="text-xs text-[var(--color-error)]">{errors.service}</p>
          )}
        </div>
      )}

      {/* Step 3: Business Requirements */}
      {step === 3 && (
        <div className="space-y-5">
          <h3 className="text-xl">Step 3: Describe your business and project needs</h3>
          <div className="flex flex-wrap gap-2">
            {["New business / Launch", "Existing business", "Scaling company"].map((stage) => (
              <button
                key={stage}
                type="button"
                onClick={() => setBusinessStage(stage)}
                aria-pressed={businessStage === stage}
                className={`border px-4 py-2 text-sm font-medium ${
                  businessStage === stage
                    ? "border-[#222329] bg-[#222329] text-white"
                    : "border-[var(--color-border-strong)] bg-[var(--color-paper)] text-[var(--color-ink)]"
                }`}
              >
                {stage}
              </button>
            ))}
          </div>

          <div>
            <label
              htmlFor="existingWebsite"
              className="mb-2 block text-sm font-medium text-[var(--color-ink)]"
            >
              Existing Website URL (optional)
            </label>
            <input
              id="existingWebsite"
              name="existingWebsite"
              type="text"
              value={existingWebsite}
              onChange={(e) => setExistingWebsite(e.target.value)}
              placeholder="https://yourcompany.in"
              className="w-full border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-4 py-3 text-base text-[var(--color-ink)]"
            />
          </div>

          <div>
            <label
              htmlFor="description"
              className="mb-2 block text-sm font-medium text-[var(--color-ink)]"
            >
              Project Description <span className="text-[var(--color-error)]">*</span>
            </label>
            <textarea
              id="description"
              name="description"
              rows={4}
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              aria-invalid={Boolean(errors.description)}
              className="w-full border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-4 py-3 text-base text-[var(--color-ink)]"
              placeholder="Explain what you want to build, key features, target customers in India, or marketing goals."
            />
            {errors.description && (
              <p className="mt-1.5 text-xs text-[var(--color-error)]">{errors.description}</p>
            )}
          </div>
        </div>
      )}

      {/* Step 4: Budget & Timeline */}
      {step === 4 && (
        <div className="space-y-6">
          <h3 className="text-xl">Step 4: Indicative INR budget and timeline</h3>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {budgetRangesInr.map((range) => {
              const active = budgetInr === range;
              return (
                <button
                  key={range}
                  type="button"
                  onClick={() => {
                    setBudgetInr(range);
                    setErrors({});
                  }}
                  aria-pressed={active}
                  className={`border px-4 py-3 text-left text-sm font-medium transition-colors ${
                    active
                      ? "border-[#222329] bg-[#222329] text-white"
                      : "border-[var(--color-border-strong)] bg-[var(--color-paper)] text-[var(--color-ink)]"
                  }`}
                >
                  {range}
                </button>
              );
            })}
          </div>
          {errors.budgetInr && (
            <p className="text-xs text-[var(--color-error)]">{errors.budgetInr}</p>
          )}

          <div>
            <p className="mb-2 text-sm font-medium text-[var(--color-ink)]">
              Preferred timeline
            </p>
            <div className="flex flex-wrap gap-2.5">
              {timelineOptions.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTimeline(t)}
                  aria-pressed={timeline === t}
                  className={`border px-4 py-2.5 text-sm font-medium ${
                    timeline === t
                      ? "border-[#222329] bg-[#222329] text-white"
                      : "border-[var(--color-border-strong)] bg-[var(--color-paper)] text-[var(--color-ink)]"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Step 5: Contact Details & Consent */}
      {step === 5 && (
        <div className="space-y-5">
          <h3 className="text-xl">Step 5: Your contact details</h3>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="fullName"
                className="mb-2 block text-sm font-medium text-[var(--color-ink)]"
              >
                Full Name <span className="text-[var(--color-error)]">*</span>
              </label>
              <input
                id="fullName"
                name="fullName"
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-4 py-3 text-base text-[var(--color-ink)]"
                placeholder="e.g., Rohan Verma"
              />
              {errors.fullName && (
                <p className="mt-1.5 text-xs text-[var(--color-error)]">{errors.fullName}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="businessName"
                className="mb-2 block text-sm font-medium text-[var(--color-ink)]"
              >
                Company / Business Name <span className="text-[var(--color-error)]">*</span>
              </label>
              <input
                id="businessName"
                name="businessName"
                type="text"
                required
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
                className="w-full border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-4 py-3 text-base text-[var(--color-ink)]"
                placeholder="e.g., Verma Precision Works"
              />
              {errors.businessName && (
                <p className="mt-1.5 text-xs text-[var(--color-error)]">
                  {errors.businessName}
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-medium text-[var(--color-ink)]"
              >
                Email Address <span className="text-[var(--color-error)]">*</span>
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-4 py-3 text-base text-[var(--color-ink)]"
                placeholder="you@company.in"
              />
              {errors.email && (
                <p className="mt-1.5 text-xs text-[var(--color-error)]">{errors.email}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="phone"
                className="mb-2 block text-sm font-medium text-[var(--color-ink)]"
              >
                Phone / WhatsApp Number <span className="text-[var(--color-error)]">*</span>
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-4 py-3 text-base text-[var(--color-ink)]"
                placeholder="+91 98XXXXXXXX"
              />
              {errors.phone && (
                <p className="mt-1.5 text-xs text-[var(--color-error)]">{errors.phone}</p>
              )}
            </div>
          </div>

          <div>
            <label className="flex items-start gap-3 text-sm text-[var(--color-muted)]">
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                className="mt-1 h-4 w-4 accent-[var(--color-accent)]"
              />
              <span>
                I agree to TechbyHIT contacting me regarding this enquiry under the{" "}
                <Link
                  href="/privacy-policy"
                  className="text-[var(--color-ink)] underline hover:text-[var(--color-accent)]"
                >
                  Privacy Policy
                </Link>
                .
              </span>
            </label>
            {errors.consent && (
              <p className="mt-1.5 text-xs text-[var(--color-error)]">{errors.consent}</p>
            )}
          </div>
        </div>
      )}

      {/* Step 6: Review & Submit */}
      {step === 6 && (
        <div className="space-y-5">
          <h3 className="text-xl">Step 6: Review your project brief</h3>
          <dl className="divide-y divide-[var(--color-border)] border border-[var(--color-border)] bg-[var(--color-paper)] px-5 text-sm">
            <div className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-3">
              <dt className="text-[var(--color-muted)]">Objective</dt>
              <dd className="font-medium text-[var(--color-ink)] sm:col-span-2">
                {primaryObjective}
              </dd>
            </div>
            <div className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-3">
              <dt className="text-[var(--color-muted)]">Services</dt>
              <dd className="font-medium text-[var(--color-ink)] sm:col-span-2">
                {selectedServices.join(", ")}
              </dd>
            </div>
            <div className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-3">
              <dt className="text-[var(--color-muted)]">Budget & Timeline</dt>
              <dd className="font-medium text-[var(--color-ink)] sm:col-span-2">
                {budgetInr} ({timeline})
              </dd>
            </div>
            <div className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-3">
              <dt className="text-[var(--color-muted)]">Contact</dt>
              <dd className="font-medium text-[var(--color-ink)] sm:col-span-2">
                {fullName} ({businessName}) · {email} · {phone}
              </dd>
            </div>
            <div className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-3">
              <dt className="text-[var(--color-muted)]">Brief</dt>
              <dd className="text-[var(--color-ink)] sm:col-span-2">{description}</dd>
            </div>
          </dl>
        </div>
      )}

      {status === "success" && (
        <div
          role="status"
          className="flex items-start gap-3 border border-[var(--color-success)]/30 bg-emerald-50 p-4 text-sm text-[var(--color-success)]"
        >
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
          <p>{serverMessage}</p>
        </div>
      )}

      {status === "error" && (
        <div
          role="alert"
          className="flex items-start gap-3 border border-[var(--color-error)]/30 bg-red-50 p-4 text-sm text-[var(--color-error)]"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
          <p>{serverMessage}</p>
        </div>
      )}

      {/* Navigation Buttons */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--color-border)] pt-6">
        {step > 1 ? (
          <button
            type="button"
            onClick={() => setStep((prev) => Math.max(1, prev - 1))}
            className="inline-flex items-center gap-2 border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-5 py-3 text-sm font-medium text-[var(--color-ink)] hover:border-[var(--color-ink)]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Previous</span>
          </button>
        ) : (
          <span className="text-xs font-medium text-xs text-[var(--color-muted)]">
            6 quick steps · Zero spam
          </span>
        )}

        {step < 6 ? (
          <button
            key="btn-next"
            type="button"
            onClick={goNext}
            className="btn-liquid-primary px-6 py-3.5 text-sm font-medium"
          >
            <span>Next Step</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        ) : (
          <button
            key="btn-submit"
            type="submit"
            disabled={status === "submitting" || status === "success"}
            className="btn-liquid-primary px-6 py-3.5 text-base font-medium disabled:cursor-not-allowed disabled:opacity-60"
          >
            {status === "submitting" ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                <span>Submitting Brief...</span>
              </>
            ) : (
              <>
                <span>Submit Project Brief</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </>
            )}
          </button>
        )}
      </div>
    </form>
  );
}
