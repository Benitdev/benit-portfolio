"use client";

import { useMemo, useState } from "react";
import { RotateCcw, Search, SlidersHorizontal, X } from "lucide-react";
import { PostCard } from "@/components/blog/PostCard";
import type { BlogPostMeta } from "@/lib/blog";
import type { Locale } from "@/i18n/config";
import type { BlogCopy } from "@/data/blogCopy";

type PostListProps = {
  posts: BlogPostMeta[];
  tags: string[];
  featuredSlug?: string;
  locale: Locale;
  copy: BlogCopy["index"];
};

export function PostList({ posts, tags, featuredSlug, locale, copy }: PostListProps) {
  const [query, setQuery] = useState("");
  const [activeTag, setActiveTag] = useState<string>(copy.all);

  const filtered = useMemo(() => {
    const normalizedQuery = query.toLowerCase().trim();
    const isIdle = !normalizedQuery && activeTag === copy.all;

    return posts.filter((post) => {
      if (isIdle && featuredSlug && post.slug === featuredSlug) return false;
      const matchesTag = activeTag === copy.all || post.tags.includes(activeTag);
      const matchesQuery =
        !normalizedQuery ||
        [post.title, post.description, post.tags.join(" ")]
          .join(" ")
          .toLowerCase()
          .includes(normalizedQuery);
      return matchesTag && matchesQuery;
    });
  }, [activeTag, copy.all, featuredSlug, posts, query]);

  const hasFilters = Boolean(query) || activeTag !== copy.all;
  const allTags = [copy.all, ...tags];

  return (
    <section className="mt-20 lg:mt-28">
      <div className="mb-8 flex flex-col gap-3 border-b border-white/[0.08] pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#e3a857]">{copy.journalIndex}</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-[-0.04em] text-white sm:text-4xl">{copy.archiveTitle}</h2>
        </div>
        <p className="max-w-sm text-sm leading-6 text-zinc-400">
          {copy.archiveCopy}
        </p>
      </div>

      <div className="border border-white/[0.09] bg-white/[0.018] p-4 sm:p-5">
        <div className="grid gap-4 lg:grid-cols-[1fr_auto] lg:items-center">
          <div className="relative">
            <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-[#e3a857]" />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={copy.searchPlaceholder}
              className="h-12 w-full border border-white/[0.1] bg-[#0a0a0b] pl-11 pr-12 text-sm text-white outline-none transition-colors placeholder:text-zinc-500 focus:border-[#e3a857]/60"
            />
            {query ? (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label={copy.clearSearch}
                className="absolute right-2 top-1/2 grid size-8 -translate-y-1/2 place-items-center text-zinc-400 transition-colors hover:bg-white/[0.05] hover:text-white"
              >
                <X className="size-4" />
              </button>
            ) : (
              <span className="pointer-events-none absolute right-4 top-1/2 hidden -translate-y-1/2 font-mono text-[9px] uppercase tracking-[0.16em] text-zinc-700 sm:block">
                {copy.searchHint}
              </span>
            )}
          </div>

          <div className="flex items-center justify-between gap-4 lg:justify-end">
            <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-400">
              <SlidersHorizontal className="size-3.5 text-[#e3a857]" />
              {filtered.length} {copy.results}
            </span>
            {hasFilters ? (
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setActiveTag(copy.all);
                }}
                className="inline-flex items-center gap-2 border-l border-white/[0.1] pl-4 text-xs text-[#e3a857] transition-colors hover:text-[#f0c283]"
              >
                <RotateCcw className="size-3.5" />
                {copy.reset}
              </button>
            ) : null}
          </div>
        </div>

        <div className="mt-4 flex gap-1 overflow-x-auto border-t border-white/[0.07] pt-4">
          {allTags.map((tag) => {
            const active = tag === activeTag;
            return (
              <button
                key={tag}
                type="button"
                onClick={() => setActiveTag(tag)}
                className={
                  active
                    ? "shrink-0 border border-[#e3a857]/60 bg-[#e3a857]/10 px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#f0c283]"
                    : "shrink-0 border border-transparent px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-400 transition-colors hover:border-white/[0.08] hover:text-white"
                }
              >
                {tag}
              </button>
            );
          })}
        </div>
      </div>

      {filtered.length ? (
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {filtered.map((post, index) => (
            <PostCard key={post.slug} post={post} locale={locale} featured={index === 0 && filtered.length > 2} />
          ))}
        </div>
      ) : (
        <div className="mt-8 border border-dashed border-white/[0.12] bg-white/[0.015] p-12 text-center">
          <Search className="mx-auto size-5 text-[#e3a857]" />
          <p className="mt-4 text-zinc-300">{copy.noResults}</p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setActiveTag(copy.all);
            }}
            className="mt-4 text-sm font-medium text-[#e3a857] hover:text-[#f0c283]"
          >
            {copy.resetFilters}
          </button>
        </div>
      )}
    </section>
  );
}
