"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, Check, Loader2 } from "lucide-react";
import { budgetRangesInr } from "@/lib/validation/contact";

const ENQUIRY_SERVICES = [
  "Website Development",
  "Mobile App Development",
  "Search Engine Optimisation (SEO)",
  "Digital Marketing & Ads",
  "Social Media Management",
  "Branding & Graphic Design",
  "UI/UX Design",
  "E-Commerce Solutions",
  "Custom Software & Business Solutions",
  "AI & Business Automation",
  "Event or Educational Solutions",
  "Website Care & Consulting",
] as const;

export function QuickEnquiryForm() {
  const [fullName, setFullName] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [selectedServices, setSelectedServices] = useState<string[]>([
    "Website Development",
  ]);
  const [budgetInr, setBudgetInr] = useState<string>("₹25,000 - ₹60,000");
  const [description, setDescription] = useState("");
  const [consent, setConsent] = useState(true);
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">(
    "idle"
  );
  const [feedback, setFeedback] = useState("");

  function toggleService(label: string) {
    setSelectedServices((prev) =>
      prev.includes(label) ? prev.filter((item) => item !== label) : [...prev, label]
    );
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");

    if (selectedServices.length === 0) {
      setStatus("error");
      setFeedback("Please select at least one interested service.");
      return;
    }
    if (description.trim().length < 20) {
      setStatus("error");
      setFeedback("Please share at least 20 characters about your idea or goals.");
      return;
    }
    if (!consent) {
      setStatus("error");
      setFeedback("Please confirm consent so our team can respond to your enquiry.");
      return;
    }

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          primaryObjective: "Complete digital solutions enquiry",
          service: selectedServices.join(", "),
          businessStage: "Homepage Enquiry",
          existingWebsite: "",
          description: description.trim(),
          budgetInr,
          timeline: "Flexible / Exploring",
          fullName: fullName.trim(),
          businessName: businessName.trim(),
          email: email.trim(),
          phone: phone.trim(),
          consent: true,
          honeypot,
        }),
      });

      const data = (await response.json()) as { ok?: boolean; message?: string };
      if (!response.ok || !data.ok) {
        setStatus("error");
        setFeedback(
          data.message ?? "Unable to submit your enquiry. Please check your details."
        );
        return;
      }

      setStatus("success");
      setFeedback(
        data.message ??
          "Thank you. Your project enquiry has been received and we will reach out shortly."
      );
    } catch {
      setStatus("error");
      setFeedback("Network error while sending your enquiry. Please try again.");
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="liquid-glass-panel p-6 md:p-10"
      noValidate
      {...({
        toolname: "submit_project_enquiry",
        tooldescription:
          "Submit a website, mobile app, SEO, AI automation, or digital marketing enquiry to TechbyHIT.",
      } as Record<string, string>)}
    >
      {/* Spam honeypot */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="quick-website-trap">Website</label>
        <input
          id="quick-website-trap"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="home-full-name"
            className="mb-1.5 block text-sm font-medium text-[#0b1220]"
          >
            Your Name
          </label>
          <input
            id="home-full-name"
            type="text"
            required
            placeholder="Your full name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="w-full rounded-[12px] border border-black/15 bg-white/85 px-4 py-3 text-sm text-[#0b1220] placeholder:text-[#64748b]"
          />
        </div>

        <div>
          <label
            htmlFor="home-business-name"
            className="mb-1.5 block text-sm font-medium text-[#0b1220]"
          >
            Business Name
          </label>
          <input
            id="home-business-name"
            type="text"
            required
            placeholder="Company or organisation name"
            value={businessName}
            onChange={(e) => setBusinessName(e.target.value)}
            className="w-full rounded-[12px] border border-black/15 bg-white/85 px-4 py-3 text-sm text-[#0b1220] placeholder:text-[#64748b]"
          />
        </div>

        <div>
          <label
            htmlFor="home-email"
            className="mb-1.5 block text-sm font-medium text-[#0b1220]"
          >
            Email Address
          </label>
          <input
            id="home-email"
            type="email"
            required
            placeholder="you@company.in"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-[12px] border border-black/15 bg-white/85 px-4 py-3 text-sm text-[#0b1220] placeholder:text-[#64748b]"
          />
        </div>

        <div>
          <label
            htmlFor="home-phone"
            className="mb-1.5 block text-sm font-medium text-[#0b1220]"
          >
            Phone Number
          </label>
          <input
            id="home-phone"
            type="tel"
            required
            placeholder="+91 98765 43210"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full rounded-[12px] border border-black/15 bg-white/85 px-4 py-3 text-sm text-[#0b1220] placeholder:text-[#64748b]"
          />
        </div>
      </div>

      {/* Interested Services */}
      <div className="mt-6">
        <p className="mb-3 text-sm font-medium text-[#0f172a]">Interested Services</p>
        <div className="flex flex-wrap gap-2">
          {ENQUIRY_SERVICES.map((svc) => {
            const active = selectedServices.includes(svc);
            return (
              <button
                key={svc}
                type="button"
                aria-pressed={active}
                onClick={() => toggleService(svc)}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition-colors sm:text-[13px] ${
                  active
                    ? "border-[#0070f3] bg-[#0070f3] text-white"
                    : "border-[#cbd5e1] bg-white text-[#0f172a] hover:border-[#0070f3] hover:text-[#0070f3]"
                }`}
              >
                <span>{svc}</span>
                {active && <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Estimated Budget */}
      <div className="mt-6">
        <label
          htmlFor="home-budget"
          className="mb-1.5 block text-sm font-medium text-[#0b1220]"
        >
          Estimated Budget
        </label>
        <select
          id="home-budget"
          value={budgetInr}
          onChange={(e) => setBudgetInr(e.target.value)}
          className="w-full rounded-[12px] border border-black/15 bg-white/90 px-4 py-3 text-sm text-[#0b1220] sm:max-w-md"
        >
          {budgetRangesInr.map((range) => (
            <option key={range} value={range}>
              {range}
            </option>
          ))}
        </select>
      </div>

      {/* Tell Us About Your Idea */}
      <div className="mt-6">
        <label
          htmlFor="home-idea"
          className="mb-1.5 block text-sm font-medium text-[#0b1220]"
        >
          Project Requirements
        </label>
        <textarea
          id="home-idea"
          rows={4}
          required
          placeholder="Tell us about your business goals, timeline, or what you'd like to build or improve..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full rounded-[12px] border border-black/15 bg-white/85 px-4 py-3 text-sm text-[#0b1220] placeholder:text-[#64748b]"
        />
      </div>

      <div className="mt-5 flex items-start gap-2.5">
        <input
          id="home-consent"
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-1 h-4 w-4 rounded border-[#cbd5e1] accent-[#0070f3]"
        />
        <label htmlFor="home-consent" className="text-xs leading-relaxed text-[#475569]">
          I agree to let TechbyHIT contact me regarding this project enquiry in accordance
          with the Privacy Policy.
        </label>
      </div>

      {feedback && (
        <p
          role={status === "error" ? "alert" : "status"}
          className={`mt-4 rounded-[6px] border px-4 py-3 text-sm font-medium ${
            status === "error"
              ? "border-[#b91c1c]/30 bg-red-50 text-[#b91c1c]"
              : "border-[#15803d]/30 bg-emerald-50 text-[#15803d]"
          }`}
        >
          {feedback}
        </p>
      )}

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="btn-liquid-primary px-6 py-3.5 text-base font-medium disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Sending Enquiry...</span>
            </>
          ) : (
            <>
              <span>Let&apos;s Get Started</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </>
          )}
        </button>

        <p className="text-xs text-[#5c6068]">
          Not sure which service you need? We can help you explore your options.
        </p>
      </div>
    </form>
  );
}
