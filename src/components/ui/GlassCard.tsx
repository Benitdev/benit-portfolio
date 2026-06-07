"use client";

import type { PointerEvent } from "react";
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
  return (
    <div
      onPointerMove={interactive ? handlePointer : undefined}
      className={cn(
        "spotlight-card glass-panel relative overflow-hidden rounded-2xl transition duration-500",
        interactive && "hover:border-white/[0.14]",
        className,
      )}
      {...props}
    >
      <div className="relative h-full">{children}</div>
    </div>
  );
}
