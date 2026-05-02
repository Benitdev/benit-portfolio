import { cn } from "@/lib/utils";

type GlassCardProps = React.HTMLAttributes<HTMLDivElement> & {
  glow?: "cyan" | "violet" | "magenta" | "blue";
};

const glowMap = {
  cyan: "shadow-[0_0_38px_rgba(34,211,238,0.12)]",
  violet: "shadow-[0_0_38px_rgba(139,92,246,0.14)]",
  magenta: "shadow-[0_0_38px_rgba(217,70,239,0.14)]",
  blue: "shadow-[0_0_38px_rgba(59,130,246,0.14)]",
};

export function GlassCard({ className, glow = "cyan", children, ...props }: GlassCardProps) {
  return (
    <div
      className={cn(
        "holo-border card-hover group/card relative overflow-hidden rounded-lg border border-white/10 bg-white/[0.045] backdrop-blur-xl transition duration-500 hover:-translate-y-1 hover:border-cyan-300/25 hover:bg-white/[0.065]",
        glowMap[glow],
        className,
      )}
      {...props}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(34,211,238,0.15),transparent_32%),radial-gradient(circle_at_85%_0%,rgba(217,70,239,0.12),transparent_30%)]" />
      <div className="pointer-events-none absolute -inset-24 opacity-0 transition duration-700 group-hover/card:opacity-100">
        <div className="absolute inset-0 rotate-12 bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.11),transparent)] blur-sm transition duration-700 group-hover/card:translate-x-16" />
      </div>
      <div className="pointer-events-none absolute left-3 top-3 size-8 border-l border-t border-cyan-300/0 transition duration-500 group-hover/card:border-cyan-300/55" />
      <div className="pointer-events-none absolute bottom-3 right-3 size-8 border-b border-r border-fuchsia-300/0 transition duration-500 group-hover/card:border-fuchsia-300/55" />
      <div className="relative">{children}</div>
    </div>
  );
}
