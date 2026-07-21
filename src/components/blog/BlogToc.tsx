"use client";

import type { TOCItemType } from "fumadocs-core/toc";
import { TOCItem } from "fumadocs-core/toc";
import { TOCProvider } from "fumadocs-ui/components/toc";
import { BookOpenText, ChevronDown, CornerDownRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { BlogCopy } from "@/data/blogCopy";

type BlogTocProps = {
  items: TOCItemType[];
  variant?: "sidebar" | "inline";
  className?: string;
  copy: BlogCopy["article"];
};

function TocLinks({ items }: { items: TOCItemType[] }) {
  return (
    <ol className="relative flex flex-col">
      <span
        aria-hidden
        className="pointer-events-none absolute bottom-3 left-[7px] top-3 w-px bg-gradient-to-b from-[#e3a857]/70 via-[#e3a857]/20 to-transparent"
      />

      {items.map((item, index) => (
        <li key={item.url} className="relative">
          <TOCItem
            href={item.url}
            className={cn(
              "group relative flex min-h-11 items-start gap-3 rounded-lg py-2.5 pr-2 text-sm leading-5 text-fd-muted-foreground transition-all duration-200",
              "hover:bg-fd-accent/45 hover:text-fd-foreground",
              "data-[active=true]:bg-[#e3a857]/[0.09] data-[active=true]:font-medium data-[active=true]:text-[#f0c283]",
              item.depth >= 3 ? "pl-9" : "pl-7",
            )}
          >
            <span
              aria-hidden
              className={cn(
                "absolute top-[17px] z-10 size-[7px] rounded-full border border-fd-border bg-fd-background transition-all duration-200",
                "group-hover:border-[#e3a857]/60 group-hover:bg-[#e3a857]/25",
                "group-data-[active=true]:scale-125 group-data-[active=true]:border-[#f0c283] group-data-[active=true]:bg-[#e3a857] group-data-[active=true]:shadow-[0_0_16px_rgba(227,168,87,0.6)]",
                item.depth >= 3 ? "left-[18px]" : "left-1",
              )}
            />

            {item.depth >= 3 ? (
              <CornerDownRight
                aria-hidden
                className="mt-0.5 size-3.5 shrink-0 text-fd-muted-foreground/45 transition-colors group-data-[active=true]:text-[#e3a857]/80"
              />
            ) : (
              <span className="mt-px w-5 shrink-0 font-mono text-[10px] tabular-nums text-fd-muted-foreground/45 transition-colors group-data-[active=true]:text-[#e3a857]">
                {String(index + 1).padStart(2, "0")}
              </span>
            )}

            <span className="transition-transform duration-200 group-hover:translate-x-0.5 group-data-[active=true]:translate-x-0.5">
              {item.title}
            </span>
          </TOCItem>
        </li>
      ))}
    </ol>
  );
}

export function BlogToc({ items, variant = "sidebar", className, copy }: BlogTocProps) {
  if (items.length === 0) return null;

  if (variant === "inline") {
    return (
      <TOCProvider toc={items}>
        <details
          className={cn(
            "group overflow-hidden rounded-xl border border-fd-border bg-fd-card/45 shadow-[0_18px_48px_-32px_rgba(0,0,0,0.75)]",
            className,
          )}
        >
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-4 py-3.5 marker:hidden">
            <span className="flex items-center gap-3">
              <span className="grid size-9 place-items-center rounded-lg border border-[#e3a857]/35 bg-[#e3a857]/10 text-[#f0c283] shadow-[0_0_22px_rgba(227,168,87,0.08)]">
                <BookOpenText className="size-4" />
              </span>
              <span>
                <span className="block text-sm font-medium text-fd-foreground">{copy.tocTitle}</span>
                <span className="block text-xs text-fd-muted-foreground">{items.length} {copy.tocSections}</span>
              </span>
            </span>
            <ChevronDown className="size-4 text-fd-muted-foreground transition-transform duration-300 group-open:rotate-180" />
          </summary>
          <div className="border-t border-[#e3a857]/15 bg-fd-background/30 p-3">
            <TocLinks items={items} />
          </div>
        </details>
      </TOCProvider>
    );
  }

  return (
    <TOCProvider toc={items}>
      <nav
        aria-label={copy.tocAria}
        className={cn(
          "relative isolate overflow-hidden rounded-xl border border-[#e3a857]/20 bg-fd-card/55 shadow-[0_24px_70px_-38px_rgba(227,168,87,0.18)] backdrop-blur-xl",
          className,
        )}
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-[radial-gradient(circle_at_20%_0%,rgba(227,168,87,0.2),transparent_72%)]"
        />
        <div aria-hidden className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-[#f0c283]/80 to-transparent" />

        <header className="relative flex items-center justify-between gap-3 border-b border-[#e3a857]/15 px-4 py-4">
          <div className="flex items-center gap-3">
            <span className="grid size-9 place-items-center rounded-lg border border-[#e3a857]/35 bg-[#e3a857]/10 text-[#f0c283] shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_0_22px_rgba(227,168,87,0.1)]">
              <BookOpenText className="size-4" strokeWidth={1.8} />
            </span>
            <div>
              <p className="text-sm font-semibold text-[#f3e5cc]">{copy.tocTitle}</p>
              <p className="mt-0.5 text-[11px] text-fd-muted-foreground">{copy.tocFollow}</p>
            </div>
          </div>
          <span className="rounded-full border border-[#e3a857]/25 bg-[#e3a857]/[0.06] px-2 py-1 font-mono text-[10px] tabular-nums text-[#e3a857]/80">
            {String(items.length).padStart(2, "0")}
          </span>
        </header>

        <div className="relative max-h-[calc(100vh-13rem)] overflow-y-auto px-3 py-3 [scrollbar-width:thin]">
          <TocLinks items={items} />
        </div>

        <footer className="relative flex items-center gap-2 border-t border-[#e3a857]/15 px-4 py-3 text-[10px] uppercase tracking-[0.14em] text-[#e3a857]/60">
          <span className="size-1.5 rounded-full bg-[#e3a857] shadow-[0_0_12px_rgba(227,168,87,0.65)]" />
          {copy.tocSynced}
        </footer>
      </nav>
    </TOCProvider>
  );
}
