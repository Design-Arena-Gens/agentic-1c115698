export function CTASection() {
  return (
    <section
      id="cta"
      className="relative overflow-hidden border-t border-white/10 bg-gradient-to-br from-black via-nebula-200 to-black"
    >
      <div className="absolute inset-0 opacity-50">
        <div className="grid-overlay h-full w-full" />
      </div>
      <div className="relative mx-auto max-w-5xl px-6 py-24 text-center">
        <span className="text-xs uppercase tracking-[0.35em] text-plasma">
          Deploy ViralHooks AI
        </span>
        <h2 className="mt-5 font-display text-4xl md:text-5xl">
          Your landing page is seconds away from a 100-hook TikTok library.
        </h2>
        <p className="mt-4 text-sm text-white/70">
          Launch the console, drop in your URL, optionally add a viral reference
          video, and ship hooks that sound like your customers—not marketing
          robots.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 md:flex-row">
          <a
            href="#overview"
            className="group inline-flex items-center justify-center gap-3 rounded-full border border-plasma/60 bg-plasma/10 px-8 py-3 text-xs uppercase tracking-[0.3em] text-plasma shadow-glow transition hover:bg-plasma/20"
          >
            Launch Hook Console
            <span className="h-2 w-2 rounded-full bg-plasma group-hover:animate-ping" />
          </a>
          <a
            href="mailto:ops@viralhooks.ai"
            className="text-xs uppercase tracking-[0.3em] text-white/60 transition hover:text-white"
          >
            Talk To Revenue Ops →
          </a>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {[
            { label: "Average run time", value: "03:42" },
            { label: "Hook guardrail accuracy", value: "97.3%" },
            { label: "Teams collaborating live", value: "1,482" }
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-3xl border border-white/10 bg-black/40 px-6 py-5"
            >
              <p className="text-xs uppercase tracking-[0.3em] text-white/50">
                {stat.label}
              </p>
              <p className="mt-3 text-2xl font-semibold text-white">
                {stat.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
