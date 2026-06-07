"use client";

import { motion, useReducedMotion } from "motion/react";
import { Boxes, Database, Gauge, ShoppingCart } from "lucide-react";
import { cn } from "@/lib/utils";

type ProjectVisualProps = {
  variant: "performance" | "commerce" | "system" | "latency";
  metric: string;
  signal: string;
  compact?: boolean;
};

const variants = {
  performance: {
    icon: Gauge,
    label: "Render pipeline",
    bars: [44, 62, 78, 54, 88, 70, 94, 82],
  },
  commerce: {
    icon: ShoppingCart,
    label: "Order lifecycle",
    bars: [36, 52, 48, 72, 64, 86, 78, 92],
  },
  system: {
    icon: Boxes,
    label: "Adoption graph",
    bars: [28, 42, 56, 52, 68, 76, 84, 94],
  },
  latency: {
    icon: Database,
    label: "Frame telemetry",
    bars: [82, 72, 65, 56, 48, 38, 31, 24],
  },
};

export function ProjectVisual({ variant, metric, signal, compact = false }: ProjectVisualProps) {
  const reduce = useReducedMotion();
  const config = variants[variant];
  const Icon = config.icon;

  return (
    <div
      className={cn(
        "relative isolate overflow-hidden border border-white/[0.08] bg-[#0d0d0f]",
        compact ? "min-h-44 rounded-xl p-4" : "min-h-[300px] rounded-2xl p-5 sm:p-6",
      )}
      aria-label={`${signal}: ${metric}`}
    >
      <div className="pointer-events-none absolute inset-0 grid-bg opacity-35" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_72%_18%,rgba(227,168,87,0.15),transparent_42%)]" />

      <div className="relative flex items-start justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <span className="grid size-9 place-items-center rounded-lg border border-white/[0.08] bg-white/[0.035] text-accent">
            <Icon className="size-4" strokeWidth={1.7} />
          </span>
          <div>
            <p className="text-[13px] font-medium text-zinc-200">{config.label}</p>
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-600">Production signal</p>
          </div>
        </div>
        <span className="size-2 rounded-full bg-emerald-400 shadow-[0_0_14px_rgba(52,211,153,0.65)]" />
      </div>

      <div className={cn("relative grid", compact ? "mt-6 gap-5" : "mt-9 gap-6 sm:grid-cols-[0.8fr_1.2fr]")}>
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-600">{signal}</p>
          <p className={cn("mt-2 font-semibold tracking-[-0.04em] text-zinc-50", compact ? "text-3xl" : "text-5xl")}>
            {metric}
          </p>
          {!compact ? <p className="mt-3 max-w-32 text-xs leading-5 text-zinc-500">Measured against production workflows.</p> : null}
        </div>

        <div className={cn("flex items-end gap-1.5", compact ? "h-16" : "h-32")}>
          {config.bars.map((height, index) => (
            <motion.span
              key={`${height}-${index}`}
              initial={reduce ? false : { scaleY: 0, opacity: 0 }}
              whileInView={{ scaleY: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
              style={{ height: `${height}%`, transformOrigin: "bottom" }}
              className="min-w-0 flex-1 rounded-t-[2px] bg-gradient-to-t from-accent/20 to-accent/80"
            />
          ))}
        </div>
      </div>

      {!compact ? (
        <div className="relative mt-8 grid grid-cols-3 gap-2 border-t border-white/[0.07] pt-4 font-mono text-[10px] uppercase tracking-[0.12em] text-zinc-600">
          <span>Profile</span>
          <span>Verify</span>
          <span className="text-right text-accent/80">Ship</span>
        </div>
      ) : null}
    </div>
  );
}
