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
        "holo-border relative overflow-hidden rounded-lg border border-white/10 bg-white/[0.045] backdrop-blur-xl",
        glowMap[glow],
        className,
      )}
      {...props}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(34,211,238,0.15),transparent_32%),radial-gradient(circle_at_85%_0%,rgba(217,70,239,0.12),transparent_30%)]" />
      <div className="relative">{children}</div>
    </div>
  );
}
