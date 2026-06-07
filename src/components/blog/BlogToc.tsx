"use client";

import type { TOCItemType } from "fumadocs-core/toc";
import { TOCItem } from "fumadocs-core/toc";
import { TOCProvider } from "fumadocs-ui/components/toc";
import { ListTree } from "lucide-react";

// Sticky sidebar table of contents with active-section highlighting.
// TOCProvider wires up Fumadocs' AnchorProvider (IntersectionObserver tracking).
// The links are headless `TOCItem`s (they expose `data-active`), styled here so
// the look is fully ours rather than the bare default.
export function BlogToc({ items }: { items: TOCItemType[] }) {
  if (items.length === 0) return null;

  return (
    <TOCProvider toc={items}>
      <nav
        aria-label="Table of contents"
        className="rounded-2xl border border-fd-border bg-gradient-to-b from-fd-card to-fd-card/20 p-4 shadow-sm"
      >
        <p className="mb-3 flex items-center gap-2 px-1 text-xs font-semibold uppercase tracking-[0.14em] text-fd-muted-foreground">
          <span className="flex size-6 items-center justify-center rounded-md bg-fd-primary/10 text-fd-primary">
            <ListTree className="size-3.5" />
          </span>
          On this page
        </p>

        <div className="relative max-h-[calc(100vh-11rem)] overflow-y-auto pr-1">
          <ul className="flex flex-col gap-0.5 border-l border-fd-border/60">
            {items.map((item) => (
              <li key={item.url}>
                <TOCItem
                  href={item.url}
                  className={[
                    "group -ml-px flex border-l-2 border-transparent py-1.5 pr-2 text-sm leading-snug text-fd-muted-foreground",
                    "rounded-r-md transition-all duration-200 ease-out",
                    "hover:border-fd-border hover:bg-fd-accent/40 hover:text-fd-foreground",
                    "data-[active=true]:border-fd-primary data-[active=true]:bg-fd-primary/[0.07] data-[active=true]:font-medium data-[active=true]:text-fd-primary",
                    item.depth >= 3 ? "pl-7" : "pl-4",
                  ].join(" ")}
                >
                  <span className="transition-transform duration-200 group-hover:translate-x-0.5 group-data-[active=true]:translate-x-0.5">
                    {item.title}
                  </span>
                </TOCItem>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </TOCProvider>
  );
}
