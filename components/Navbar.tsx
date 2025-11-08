const navigation = [
  { name: "Overview", href: "#overview" },
  { name: "Pipeline", href: "#pipeline" },
  { name: "Archetypes", href: "#archetypes" },
  { name: "Collaboration", href: "#collaboration" },
  { name: "Pricing", href: "#cta" }
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-black/40 backdrop-blur-md border-b border-white/10">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-full bg-gradient-to-br from-plasma to-aurora shadow-glow" />
          <div>
            <span className="font-display text-lg tracking-[0.2em] text-plasma">
              VIRALHOOKS
            </span>
            <p className="text-xs uppercase text-white/60 tracking-[0.35em]">
              Ai Command Hub
            </p>
          </div>
        </div>

        <nav className="hidden gap-7 text-sm uppercase tracking-[0.25em] text-white/60 md:flex">
          {navigation.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="relative transition hover:text-plasma"
            >
              {item.name}
            </a>
          ))}
        </nav>

        <a
          href="#cta"
          className="rounded-full border border-plasma/60 px-5 py-2 text-xs uppercase tracking-[0.25em] text-plasma shadow-glow transition hover:bg-plasma/10"
        >
          Launch Console
        </a>
      </div>
    </header>
  );
}
