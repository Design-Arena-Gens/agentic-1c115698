const pillars = [
  {
    title: "Focused",
    signal: "TikTok-native DNA",
    description:
      "Purpose-built for short-form hooks with guardrails that enforce punchy, platform-native language patterns. No more corporate filler.",
    bullets: [
      "≤10 word enforcement + pattern interrupts",
      "Trend-aware tone shaping",
      "Configurable prompts per archetype"
    ]
  },
  {
    title: "Adaptive",
    signal: "Context Ingestion",
    description:
      "Firecrawl parses your landing page, optional viral references, and metadata to model the brand voice, target persona, and hero benefits.",
    bullets: [
      "Markdown knowledge graph",
      "LLM-backed insight extraction",
      "Dynamic prompt conditioning"
    ]
  },
  {
    title: "Reliable",
    signal: "Orchestrated Delivery",
    description:
      "Multi-stage pipeline with status tracing, fallbacks, and structured outputs stored in Convex for collaborative iteration.",
    bullets: [
      "Resilient status orchestration",
      "Convex board sync + replay",
      "Fallback templating on provider error"
    ]
  }
];

export function FeatureCluster() {
  return (
    <section className="border-b border-white/10 bg-white/[0.02]">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <div className="max-w-2xl space-y-4">
          <span className="text-xs uppercase tracking-[0.35em] text-plasma">
            Product Overview
          </span>
          <h2 className="font-display text-3xl md:text-4xl">
            Engineered for founders, agencies, and growth orgs that need
            frictionless, platform-native ideation loops.
          </h2>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {pillars.map((pillar) => (
            <div
              key={pillar.title}
              className="neon-border relative flex flex-col rounded-3xl border border-white/10 bg-black/40 p-8"
            >
              <div className="flex items-center justify-between">
                <p className="text-xl font-semibold uppercase tracking-[0.25em] text-white/80">
                  {pillar.title}
                </p>
                <span className="rounded-full border border-white/15 bg-white/5 px-4 py-1 text-xs uppercase tracking-[0.35em] text-plasma">
                  {pillar.signal}
                </span>
              </div>
              <p className="mt-6 text-sm text-white/70">{pillar.description}</p>
              <ul className="mt-6 space-y-3 text-sm text-white/70">
                {pillar.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-3">
                    <span className="mt-1 h-2 w-2 rounded-full bg-plasma shadow-glow" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
