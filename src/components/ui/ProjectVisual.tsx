"use client";

import Image from "next/image";
import type { ProjectVisualVariant } from "@/data/portfolio";
import { cn } from "@/lib/utils";

type ProjectVisualProps = {
  variant: ProjectVisualVariant;
  metric: string;
  signal: string;
  imageSrc?: string;
  imageAlt?: string;
  compact?: boolean;
};

const focalPositions: Record<ProjectVisualVariant, string> = {
  desktop: "object-left-top",
  performance: "object-center",
  commerce: "object-center",
  system: "object-center",
  latency: "object-center",
};

const DEFAULT_IMAGE = "/projects/enterprise-accounting-system.webp";

export function ProjectVisual({
  variant,
  metric,
  signal,
  imageSrc = DEFAULT_IMAGE,
  imageAlt = "",
  compact = false,
}: ProjectVisualProps) {
  const isDesktop = variant === "desktop";

  return (
    <div
      className={cn(
        "group/visual relative isolate overflow-hidden border border-white/[0.09] bg-[#09090a]",
        compact ? "min-h-44 rounded-[6px]" : "h-full min-h-[360px] rounded-[6px] lg:min-h-[28rem]",
      )}
      aria-label={`${signal}: ${metric}`}
    >
      <Image
        src={imageSrc}
        alt={imageAlt}
        fill
        priority={!compact}
        sizes={compact ? "(max-width: 768px) 100vw, 360px" : "(max-width: 1024px) 100vw, 46vw"}
        className={cn(
          "object-cover transition-transform duration-1000 ease-out group-hover/visual:scale-[1.035]",
          focalPositions[variant],
        )}
      />

      <div
        className={cn(
          "pointer-events-none absolute inset-0",
          isDesktop
            ? "bg-[linear-gradient(180deg,rgba(5,5,6,0.08)_0%,rgba(5,5,6,0.06)_48%,rgba(5,5,6,0.94)_100%)]"
            : "bg-[linear-gradient(180deg,rgba(5,5,6,0.12)_0%,rgba(5,5,6,0.02)_42%,rgba(5,5,6,0.9)_100%)]",
        )}
      />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_70%_36%,transparent_0%,rgba(5,5,6,0.04)_52%,rgba(5,5,6,0.48)_100%)]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/55 to-transparent opacity-70" />

      <span className="pointer-events-none absolute left-4 top-4 size-5 border-l border-t border-accent/55 sm:left-5 sm:top-5" />
      <span className="pointer-events-none absolute right-4 top-4 size-5 border-r border-t border-accent/30 sm:right-5 sm:top-5" />

      <div
        className={cn(
          "absolute inset-x-0 bottom-0 z-10",
          compact ? "p-4" : "p-5 sm:p-6",
        )}
      >
        <div className="mb-4 flex items-center gap-3" aria-hidden="true">
          <span className="h-px w-8 bg-accent/75" />
          <span className="size-1.5 rotate-45 border border-accent/70" />
          <span className="h-px flex-1 bg-gradient-to-r from-accent/25 to-transparent" />
        </div>

        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent/85">{signal}</p>
        <div className="mt-2 flex items-end justify-between gap-5">
          <p className={cn("font-semibold tracking-[-0.045em] text-zinc-50", compact ? "text-3xl" : "text-5xl sm:text-6xl")}>
            {metric}
          </p>
          {!compact ? (
            <div className="mb-2 flex items-end gap-1" aria-hidden="true">
              {[8, 13, 10, 18, 24].map((height, index) => (
                <span
                  key={`${height}-${index}`}
                  className="w-px bg-accent/50 transition-all duration-500 group-hover/visual:bg-accent/85"
                  style={{ height }}
                />
              ))}
            </div>
          ) : null}
        </div>
      </div>

      <div className="pointer-events-none absolute inset-0 opacity-0 ring-1 ring-inset ring-accent/25 transition-opacity duration-500 group-hover/visual:opacity-100" />
    </div>
  );
}
