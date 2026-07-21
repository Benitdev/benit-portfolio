"use client";

import type { PointerEvent } from "react";
import { useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

type GlassCardProps = React.HTMLAttributes<HTMLDivElement> & {
  interactive?: boolean;
};

const handlePointer = (event: PointerEvent<HTMLDivElement>) => {
  const target = event.currentTarget;
  const rect = target.getBoundingClientRect();
  target.style.setProperty("--mx", `${event.clientX - rect.left}px`);
  target.style.setProperty("--my", `${event.clientY - rect.top}px`);
};

export function GlassCard({ className, children, interactive = true, ...props }: GlassCardProps) {
  const reduce = useReducedMotion();
  const trackPointer = interactive && !reduce;

  return (
    <div
      onPointerMove={trackPointer ? handlePointer : undefined}
      className={cn(
        "spotlight-card glass-panel relative overflow-hidden rounded-[8px] transition duration-500",
        interactive && "hover:border-white/[0.14]",
        className,
      )}
      {...props}
    >
      <div className="relative h-full">{children}</div>
    </div>
  );
}
