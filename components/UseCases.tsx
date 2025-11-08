const uses = [
  {
    role: "Founders & Builders",
    description:
      "Ship launch hooks that sound native to your ICP, not a corporate press release. Iterate before or after your actual product launch.",
    metrics: ["90% faster ideation cycles", "Consistent voice across campaigns"]
  },
  {
    role: "Agencies & Creators",
    description:
      "Spin up client-specific hook libraries, align to viral references, and invite collaborators to annotate and approve in real time.",
    metrics: ["Multi-board workspace", "Approval workflows baked in"]
  },
  {
    role: "Growth Teams",
    description:
      "Test new angles weekly. Sync hooks into experimentation tooling and track which archetypes drive retention and ROAS.",
    metrics: ["Archetype level analytics", "Structured exports"]
  }
];

export function UseCases() {
  return (
    <section className="border-b border-white/10 bg-white/[0.015]">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <div className="max-w-3xl space-y-4">
          <span className="text-xs uppercase tracking-[0.35em] text-plasma">
            Intended Use
          </span>
          <h2 className="font-display text-3xl md:text-4xl">
            ViralHooks AI is tuned for high-velocity teams that need repeatable,
            platform-native ideation.
          </h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {uses.map((use) => (
            <div
              key={use.role}
              className="neon-border flex flex-col rounded-3xl border border-white/10 bg-black/45 p-6"
            >
              <h3 className="text-xl font-semibold uppercase tracking-[0.25em] text-plasma">
                {use.role}
              </h3>
              <p className="mt-4 text-sm text-white/70">{use.description}</p>
              <div className="mt-6 space-y-2 text-xs uppercase tracking-[0.25em] text-white/50">
                {use.metrics.map((metric) => (
                  <p
                    key={metric}
                    className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-white/70"
                  >
                    {metric}
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
