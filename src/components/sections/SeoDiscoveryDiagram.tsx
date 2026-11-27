export function SeoDiscoveryDiagram() {
  const nodes = [
    {
      stage: "Search Intent",
      detail: "Commercial, transactional, and informational queries researched via Search Console and Google Trends India.",
    },
    {
      stage: "Clean Site Architecture",
      detail: "One clear topic per URL, canonical tags, server-rendered HTML, and XML sitemaps free of admin clutter.",
    },
    {
      stage: "Internal Linking & Topics",
      detail: "Educational Insights articles link contextually into commercial Service pages to build topical authority.",
    },
    {
      stage: "Measured Discovery",
      detail: "Non-branded impressions, clicks, Core Web Vitals, and enquiry paths verified in Search Console and GA4.",
    },
  ];

  return (
    <div className="border-y border-[var(--color-border)] py-10">
      <h2 className="text-2xl md:text-3xl">
        How websites become discoverable on Google India
      </h2>
      <p className="mt-2 max-w-2xl text-sm text-[var(--color-muted)]">
        Sustainable organic visibility connects search intent, crawlable page hierarchy,
        and helpful documentation rather than shortcuts or guaranteed ranking promises.
      </p>

      <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-4">
        {nodes.map((node, index) => (
          <div key={node.stage} className="border-t-2 border-[var(--color-accent)] pt-4">
            <p className="text-xs text-[var(--color-muted)]">Stage {index + 1}</p>
            <h3 className="mt-1 text-lg">{node.stage}</h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">
              {node.detail}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

