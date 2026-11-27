export function AutomationWorkflowDiagram() {
  const steps = [
    {
      label: "Trigger Event",
      detail: "Customer submits enquiry form, clicks WhatsApp, or completes payment webhook.",
    },
    {
      label: "Validation & Guardrails",
      detail: "Node.js verifies payload schema with Zod, filters spam, and applies rate limits.",
    },
    {
      label: "Human Review (Where Needed)",
      detail: "Sensitive quotes, AI-drafted replies, or support escalations pause for staff approval.",
    },
    {
      label: "Downstream Action",
      detail: "Creates clean CRM/sheet log and triggers instant WhatsApp or email confirmation.",
    },
  ];

  return (
    <div className="border-y border-[var(--color-border)] py-10">
      <h2 className="text-2xl md:text-3xl">
        Automation architecture with human oversight
      </h2>
      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-4">
        {steps.map((s) => (
          <div key={s.label} className="border-l-2 border-[var(--color-accent)] pl-4">
            <h3 className="text-lg">{s.label}</h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">
              {s.detail}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function CloudTopologyDiagram() {
  const layers = [
    {
      name: "Edge & DNS",
      detail: "HTTPS TLS certificates, HSTS headers, domain canonical redirects, and CDN static asset caching.",
    },
    {
      name: "Application Compute",
      detail: "Containerized Docker or serverless Node.js LTS runtime with zero-downtime CI/CD deployments.",
    },
    {
      name: "Data & Backups",
      detail: "Managed PostgreSQL or structured storage with automated daily snapshots and tested restore paths.",
    },
    {
      name: "Observability",
      detail: "HTTP status probes, SSL expiry alerts, and centralized error logs under your cloud billing account.",
    },
  ];

  return (
    <div className="border-y border-[var(--color-border)] py-10">
      <h2 className="text-2xl md:text-3xl">
        Production cloud & deployment topology
      </h2>
      <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
        {layers.map((layer) => (
          <div key={layer.name} className="border-t border-[var(--color-border-strong)] pt-4">
            <h3 className="text-lg">{layer.name}</h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">
              {layer.detail}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

