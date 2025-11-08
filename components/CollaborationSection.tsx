const callouts = [
  {
    title: "Shared Boards",
    description:
      "Invite founders, editors, or clients to a Convex-backed board. Presence cursors visualize who&apos;s editing in real time."
  },
  {
    title: "Regenerate in Place",
    description:
      "Swap a single archetype or refresh a subset of hooks without rerunning the full pipeline. History logs every change."
  },
  {
    title: "Status Telemetry",
    description:
      "Live pipeline feed tracks scraping, analysis, and generation phases with resilient fallbacks and auto-retries."
  }
];

export function CollaborationSection() {
  return (
    <section
      id="collaboration"
      className="relative overflow-hidden border-b border-white/10 bg-black/50"
    >
      <div className="absolute inset-0 opacity-50">
        <div className="grid-overlay h-full w-full" />
      </div>
      <div className="relative mx-auto max-w-6xl px-6 py-24">
        <div className="flex flex-col gap-12 md:flex-row md:items-center md:justify-between">
          <div className="max-w-xl space-y-4">
            <span className="text-xs uppercase tracking-[0.35em] text-plasma">
              Real-Time Collaboration
            </span>
            <h2 className="font-display text-3xl md:text-4xl">
              Sync teams and clients inside the same hook library. No more copy
              pasting docs.
            </h2>
            <p className="text-sm text-white/70">
              ViralHooks AI is wired for fast feedback loops. Comment threads,
              presence signals, and regenerations run without leaving the
              browser so your TikTok pipeline moves at the speed of culture.
            </p>
          </div>
          <div className="neon-border max-w-lg rounded-3xl border border-white/10 bg-white/[0.04] p-8">
            <div className="flex items-center justify-between text-xs uppercase tracking-[0.35em] text-white/50">
              <span>Board: Launch Beta Hooks</span>
              <span className="text-plasma">LIVE</span>
            </div>
            <div className="mt-6 space-y-4">
              {callouts.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-white/10 bg-black/40 p-4"
                >
                  <p className="font-semibold uppercase tracking-[0.25em] text-white/70">
                    {item.title}
                  </p>
                  <p className="mt-2 text-sm text-white/60">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
