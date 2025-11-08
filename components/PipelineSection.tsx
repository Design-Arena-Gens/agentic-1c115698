const stages = [
  {
    id: "01",
    title: "Scraping Site",
    description:
      "Firecrawl renders your landing page, unifies multi-page flows, and outputs a markdown knowledge base primed for analysis.",
    output: "Structured markdown + asset map"
  },
  {
    id: "02",
    title: "Analyzing Signal",
    description:
      "LLM inference + deterministic heuristics tag value props, tone, audience personas, and differentiators for downstream prompts.",
    output: "Brand voice + Persona profiles"
  },
  {
    id: "03",
    title: "Generating Variants",
    description:
      "20 archetypes × 5 hooks each, tuned to TikTok cadence: short, punchy, conversational. Optional viral reference alignment.",
    output: "100 hooks in JSON + preview"
  },
  {
    id: "04",
    title: "Convex Sync",
    description:
      "Hooks stream into a shared board with live presence, version history, and regeneration controls to iterate in real time.",
    output: "Collaborative board state"
  }
];

export function PipelineSection() {
  return (
    <section id="pipeline" className="border-b border-white/10 bg-white/[0.01]">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <div className="flex flex-col gap-12 md:flex-row md:items-start md:justify-between">
          <div className="max-w-xl space-y-5">
            <span className="text-xs uppercase tracking-[0.35em] text-plasma">
              Orchestration Timeline
            </span>
            <h2 className="font-display text-3xl md:text-4xl">
              Mission control tracks every hop—if a provider fails, ViralHooks
              spins up fallbacks, not 404s.
            </h2>
            <p className="text-sm text-white/70">
              Each run is logged with latency, guardrail status, and output
              fingerprints so you can trust every hook library before pushing it
              into campaign tooling.
            </p>
          </div>

          <div className="flex-1 space-y-6">
            {stages.map((stage) => (
              <div
                key={stage.id}
                className="neon-border relative rounded-3xl border border-white/10 bg-black/50 p-6"
              >
                <div className="flex items-center justify-between">
                  <p className="font-display text-xl text-plasma">{stage.id}</p>
                  <span className="text-xs uppercase tracking-[0.35em] text-white/40">
                    Status: Ready
                  </span>
                </div>
                <h3 className="mt-4 text-2xl font-semibold text-white">
                  {stage.title}
                </h3>
                <p className="mt-3 text-sm text-white/70">{stage.description}</p>
                <div className="mt-5 rounded-2xl border border-white/10 bg-white/5 p-4 text-xs uppercase tracking-[0.25em] text-white/60">
                  Output: <span className="text-white/80">{stage.output}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
