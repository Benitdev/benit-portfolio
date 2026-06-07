"use client";

import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import { PostCard } from "@/components/blog/PostCard";
import type { BlogPostMeta } from "@/lib/blog";

type PostListProps = {
  posts: BlogPostMeta[];
  tags: string[];
  featuredSlug?: string;
};

export function PostList({ posts, tags, featuredSlug }: PostListProps) {
  const [query, setQuery] = useState("");
  const [activeTag, setActiveTag] = useState("All");

  const filtered = useMemo(() => {
    const normalizedQuery = query.toLowerCase().trim();
    const isIdle = !normalizedQuery && activeTag === "All";

    return posts.filter((post) => {
      if (isIdle && featuredSlug && post.slug === featuredSlug) return false;
      const matchesTag = activeTag === "All" || post.tags.includes(activeTag);
      const matchesQuery =
        !normalizedQuery ||
        [post.title, post.description, post.tags.join(" ")]
          .join(" ")
          .toLowerCase()
          .includes(normalizedQuery);
      return matchesTag && matchesQuery;
    });
  }, [activeTag, featuredSlug, posts, query]);

  const hasFilters = Boolean(query) || activeTag !== "All";
  const allTags = ["All", ...tags];

  return (
    <section className="mt-12">
      <div className="flex flex-col gap-5">
        <div className="relative max-w-md">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-fd-muted-foreground" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search notes…"
            className="w-full rounded-lg border border-fd-border bg-fd-card py-2.5 pl-9 pr-9 text-sm text-fd-foreground outline-none transition-colors placeholder:text-fd-muted-foreground focus:border-fd-primary/50"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md p-1 text-fd-muted-foreground hover:bg-fd-accent hover:text-fd-foreground"
            >
              <X className="size-4" />
            </button>
          ) : null}
        </div>

        <div className="flex flex-wrap gap-2">
          {allTags.map((tag) => {
            const active = tag === activeTag;
            return (
              <button
                key={tag}
                type="button"
                onClick={() => setActiveTag(tag)}
                className={
                  active
                    ? "rounded-full bg-fd-primary px-3.5 py-1.5 text-sm font-medium text-fd-primary-foreground"
                    : "rounded-full border border-fd-border px-3.5 py-1.5 text-sm text-fd-muted-foreground transition-colors hover:bg-fd-accent hover:text-fd-foreground"
                }
              >
                {tag}
              </button>
            );
          })}
        </div>

        <div className="flex items-center justify-between text-sm text-fd-muted-foreground">
          <span>
            {filtered.length} {filtered.length === 1 ? "note" : "notes"}
          </span>
          {hasFilters ? (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setActiveTag("All");
              }}
              className="text-fd-primary hover:underline"
            >
              Clear filters
            </button>
          ) : null}
        </div>
      </div>

      {filtered.length ? (
        <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      ) : (
        <div className="mt-12 rounded-xl border border-dashed border-fd-border p-12 text-center">
          <p className="text-fd-muted-foreground">No notes match your filters.</p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setActiveTag("All");
            }}
            className="mt-4 text-sm font-medium text-fd-primary hover:underline"
          >
            Reset filters
          </button>
        </div>
      )}
    </section>
  );
}
