'use client';

import { motion } from "framer-motion";

export function Hero() {
  return (
    <section
      id="overview"
      className="relative overflow-hidden border-b border-white/10"
    >
      <div className="grid-overlay pointer-events-none absolute inset-0 opacity-60" />
      <div className="absolute -right-72 -top-72 h-[520px] w-[520px] rounded-full bg-plasma/30 blur-3xl" />
      <div className="absolute -left-32 top-1/3 h-64 w-64 rounded-full bg-aurora/20 blur-3xl" />

      <div className="mx-auto flex max-w-6xl flex-col px-6 py-24 md:flex-row md:items-center md:justify-between md:py-32">
        <div className="max-w-xl space-y-6">
          <motion.span
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/5 px-5 py-2 text-xs uppercase tracking-[0.35em] text-white/70"
          >
            <span className="h-2 w-2 rounded-full bg-plasma animate-pulse" />
            Quantum Content Fabricator
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.8 }}
            className="font-display text-5xl leading-tight md:text-6xl"
          >
            ViralHooks AI
            <br />
            <span className="bg-gradient-to-r from-plasma via-white to-aurora bg-clip-text text-transparent">
              Translates landing pages into 100 TikTok-native hooks.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-lg text-white/70"
          >
            Feed ViralHooks your product URL (and optionally a viral reference),
            then watch the orchestrator assemble authentic, platform-native hook
            libraries in minutes. Built for founders, agencies, and growth
            teams that refuse generic AI copy.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.8 }}
            className="flex flex-col gap-4 sm:flex-row sm:items-center"
          >
            <a
              href="#cta"
              className="group inline-flex items-center justify-center gap-3 rounded-full border border-plasma/70 bg-plasma/10 px-8 py-3 text-sm uppercase tracking-[0.3em] text-plasma shadow-plasma transition hover:bg-plasma/20"
            >
              Initiate Hook Run
              <span className="h-2 w-2 rounded-full bg-plasma group-hover:animate-ping" />
            </a>
            <a
              href="#pipeline"
              className="text-sm uppercase tracking-[0.3em] text-white/60 transition hover:text-white"
            >
              Observe Pipeline →
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.35, duration: 0.8 }}
          className="mt-12 max-w-sm md:mt-0"
        >
          <div className="neon-border rounded-3xl border border-white/10 bg-white/[0.03] p-6 shadow-glow backdrop-blur">
            <header className="flex items-center justify-between text-xs uppercase tracking-[0.35em] text-white/60">
              <span>Pipeline Status</span>
              <span className="flex items-center gap-2 text-plasma">
                Live
                <span className="h-2 w-2 rounded-full bg-plasma animate-pulse" />
              </span>
            </header>

            <div className="mt-6 space-y-4 text-sm text-white/80">
              {[
                {
                  stage: "Scraping Site",
                  detail: "Firecrawl converts landing page → structured markdown",
                  active: false
                },
                {
                  stage: "Analyzing Signal",
                  detail: "LLM + heuristics decode tone, audience, value props",
                  active: true
                },
                {
                  stage: "Generating Hooks",
                  detail: "20 archetypes × 5 variations = 100 ready-to-use hooks",
                  active: false
                },
                {
                  stage: "Convex Sync",
                  detail: "Results stored in collaborative board for live iteration",
                  active: false
                }
              ].map((item) => (
                <div
                  key={item.stage}
                  className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/5 px-4 py-3"
                >
                  <span
                    className={`mt-1 h-2.5 w-2.5 rounded-full ${item.active ? "bg-plasma shadow-glow" : "bg-white/30"}`}
                  />
                  <div>
                    <p className="font-semibold text-white">{item.stage}</p>
                    <p className="text-xs text-white/60">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>

            <footer className="mt-8 flex flex-col gap-3 text-xs uppercase tracking-[0.3em] text-white/50">
              <div className="flex items-center justify-between">
                <span>Latency</span>
                <span className="text-white/80">03m : 12s</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Accuracy</span>
                <span className="text-plasma">97.3%</span>
              </div>
            </footer>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
