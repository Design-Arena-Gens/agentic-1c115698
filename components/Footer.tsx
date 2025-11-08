export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black/60">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-10 text-xs uppercase tracking-[0.3em] text-white/50 md:flex-row md:items-center md:justify-between">
        <span>© {new Date().getFullYear()} ViralHooks AI. Built for TikTok-native growth.</span>
        <div className="flex gap-6">
          <a href="#overview" className="hover:text-white">
            Product
          </a>
          <a href="#pipeline" className="hover:text-white">
            Pipeline
          </a>
          <a href="#archetypes" className="hover:text-white">
            Hook Matrix
          </a>
          <a href="mailto:ops@viralhooks.ai" className="hover:text-white">
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
}
