const archetypes = [
  "listicle",
  "how_to",
  "desire",
  "pain",
  "curiosity",
  "shock",
  "fomo",
  "controversial",
  "story",
  "data",
  "challenge",
  "question",
  "comparison",
  "exclusive",
  "interrupt",
  "teaser",
  "before_after",
  "mistake",
  "authority",
  "analogy"
];

export function HookArchetypes() {
  return (
    <section id="archetypes" className="border-b border-white/10">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <div className="max-w-3xl">
          <span className="text-xs uppercase tracking-[0.35em] text-plasma">
            Hook Archetype Matrix
          </span>
          <h2 className="mt-4 font-display text-3xl md:text-4xl">
            20 archetypes × 5 variants each = 100 hooks primed for deployment.
          </h2>
          <p className="mt-4 text-sm text-white/70">
            Each archetype enforces word-count guardrails, cadence, and tone.
            Regenerate individual archetype packs or remix subsets with one
            click. Viral reference alignment replays proven patterns without
            copying them beat-for-beat.
          </p>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-4">
          {archetypes.map((archetype) => (
            <div
              key={archetype}
              className="rounded-3xl border border-white/10 bg-white/[0.03] p-5 text-center text-sm uppercase tracking-[0.25em] text-white/70 transition hover:border-plasma/60 hover:text-plasma"
            >
              {archetype.replace("_", " ")}
              <div className="mt-4 text-[10px] text-white/40">
                5 Variants • TikTok-native
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
