import { Terminal } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";

export function AuthorCard() {
  return (
    <GlassCard className="p-5">
      <div className="mb-4 flex items-center gap-3 border-b border-white/10 pb-4">
        <div className="grid size-11 place-items-center rounded-md border border-accent/30 bg-accent/10 text-accent">
          <Terminal className="size-5" />
        </div>
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-accent">Author</p>
          <p className="font-semibold text-white">Phan Van Thien / Software Engineer</p>
        </div>
      </div>
      <div className="space-y-2 font-mono text-sm text-zinc-300">
        <p>
          <span className="text-accent">$</span> focus --systems
        </p>
        <p className="text-zinc-400">React, Next.js, TypeScript, Golang, PHP, performance</p>
      </div>
    </GlassCard>
  );
}
