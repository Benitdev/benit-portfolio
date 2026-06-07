const tools = [
  "React",
  "Next.js",
  "TypeScript",
  "Three.js",
  "GLSL",
  "Golang",
  "Tailwind",
  "Storybook",
  "Node.js",
  "Docker",
];

export function TechMarquee() {
  return (
    <section aria-label="Core technologies" className="relative border-b border-white/[0.06] py-5">
      <div className="section-inner flex items-center gap-5 overflow-x-auto px-5 sm:px-8 lg:px-0">
        <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.18em] text-accent/70">Core stack</span>
        <div className="h-4 w-px shrink-0 bg-white/[0.1]" />
        {tools.map((tool) => (
          <span key={tool} className="shrink-0 text-sm text-zinc-500">
            {tool}
          </span>
        ))}
      </div>
    </section>
  );
}
