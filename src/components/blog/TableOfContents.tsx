import type { TocItem } from "@/lib/blog";
import { GlassCard } from "@/components/ui/GlassCard";

type TableOfContentsProps = {
  toc: TocItem[];
};

export function TableOfContents({ toc }: TableOfContentsProps) {
  if (!toc.length) return null;

  return (
    <GlassCard className="sticky top-8 p-5">
      <p className="mb-4 font-mono text-xs uppercase tracking-[0.26em] text-cyan-300">Contents</p>
      <nav className="grid gap-3">
        {toc.map((item) => (
          <a
            key={`${item.id}-${item.text}`}
            href={`#${item.id}`}
            className={`text-sm leading-5 text-slate-400 transition hover:text-cyan-100 ${item.level === 3 ? "pl-4" : ""}`}
          >
            {item.text}
          </a>
        ))}
      </nav>
    </GlassCard>
  );
}
