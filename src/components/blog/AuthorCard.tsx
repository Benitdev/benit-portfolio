import { Terminal } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";

export function AuthorCard() {
  return (
    <GlassCard className="p-5" glow="violet">
      <div className="mb-4 flex items-center gap-3 border-b border-white/10 pb-4">
        <div className="grid size-11 place-items-center rounded-md border border-cyan-300/30 bg-cyan-300/10 text-cyan-100">
          <Terminal className="size-5" />
        </div>
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-cyan-300">Author</p>
          <p className="font-semibold text-white">Phan Van Thien / Software Engineer</p>
        </div>
      </div>
      <div className="space-y-2 font-mono text-sm text-slate-300">
        <p>
          <span className="text-fuchsia-300">$</span> focus --systems
        </p>
        <p className="text-slate-400">React, Next.js, TypeScript, Golang, PHP, performance</p>
      </div>
    </GlassCard>
  );
}
