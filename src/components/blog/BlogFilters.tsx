"use client"

import { Search, SlidersHorizontal, X } from "lucide-react"
import { useMemo, useState } from "react"
import type { BlogPostMeta } from "@/lib/blog"
import { BlogCard } from "@/components/blog/BlogCard"
import { cn } from "@/lib/utils"

type BlogFiltersProps = {
  posts: BlogPostMeta[]
  tags: string[]
  featuredSlug?: string
}

export function BlogFilters({ posts, tags, featuredSlug }: BlogFiltersProps) {
  const [query, setQuery] = useState("")
  const [activeTag, setActiveTag] = useState("All")

  const filteredPosts = useMemo(() => {
    const normalizedQuery = query.toLowerCase().trim()
    const isIdle = !normalizedQuery && activeTag === "All"

    return posts.filter((post) => {
      if (isIdle && featuredSlug && post.slug === featuredSlug) return false

      const matchesTag = activeTag === "All" || post.tags.includes(activeTag)
      const matchesQuery =
        !normalizedQuery ||
        [post.title, post.description, post.tags.join(" ")]
          .join(" ")
          .toLowerCase()
          .includes(normalizedQuery)

      return matchesTag && matchesQuery
    })
  }, [activeTag, featuredSlug, posts, query])

  const hasActiveFilter = query.trim() || activeTag !== "All"

  return (
    <div>
      <div className="mb-8 overflow-hidden rounded-lg border border-white/10 bg-white/[0.045] shadow-[0_0_44px_rgba(34,211,238,0.08)] backdrop-blur-xl">
        <div className="flex items-center justify-between gap-4 border-b border-white/10 px-4 py-3 sm:px-5">
          <div className="flex items-center gap-3">
            <span className="grid size-9 place-items-center rounded-md border border-cyan-300/25 bg-cyan-300/10 text-cyan-200">
              <SlidersHorizontal className="size-4" />
            </span>
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.24em] text-cyan-300">Signal Filter</p>
              <p className="text-xs text-slate-500">Search notes by topic, system, or stack</p>
            </div>
          </div>
          <div className="hidden rounded-sm border border-fuchsia-300/20 bg-fuchsia-300/5 px-3 py-1.5 font-mono text-xs uppercase tracking-[0.18em] text-fuchsia-100 sm:block">
            {filteredPosts.length} result{filteredPosts.length === 1 ? "" : "s"}
          </div>
        </div>

        <div className="grid gap-5 p-4 sm:p-5 lg:grid-cols-[minmax(0,1fr)_minmax(360px,620px)] lg:items-start">
          <label className="group relative block min-w-0">
            <span className="pointer-events-none absolute left-4 top-1/2 grid size-8 -translate-y-1/2 place-items-center rounded-full border border-cyan-300/20 bg-cyan-300/10 text-cyan-200 transition group-focus-within:border-cyan-300/50 group-focus-within:shadow-[0_0_22px_rgba(34,211,238,0.22)]">
              <Search className="size-4" />
            </span>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search: WebGL, TypeScript, edge, cloud..."
              className="h-14 w-full min-w-0 rounded-md border border-white/10 bg-black/45 pl-16 pr-12 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-300/70 focus:bg-black/60 focus:shadow-[0_0_34px_rgba(34,211,238,0.14)]"
            />
            {query ? (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 grid size-8 -translate-y-1/2 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-slate-400 transition hover:border-fuchsia-300/40 hover:text-fuchsia-100"
              >
                <X className="size-4" />
              </button>
            ) : null}
          </label>

          <div className="min-w-0 rounded-md border border-white/10 bg-black/25 p-2.5">
            <div className="mb-2 flex items-center justify-between gap-3 px-1.5">
              <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-slate-500">
                Topic Matrix
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-cyan-300/80">
                {activeTag}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
              {["All", ...tags].map((tag) => {
                const isActive = activeTag === tag

                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => setActiveTag(tag)}
                    className={cn(
                      "group/tag relative h-11 min-w-0 overflow-hidden rounded-md border px-3 text-left text-[11px] font-semibold uppercase tracking-[0.12em] transition",
                      isActive
                        ? "border-cyan-300/70 bg-cyan-300/12 text-cyan-50 shadow-[0_0_24px_rgba(34,211,238,0.18)]"
                        : "border-white/10 bg-white/[0.035] text-slate-400 hover:border-fuchsia-300/50 hover:bg-fuchsia-300/10 hover:text-fuchsia-100",
                    )}
                  >
                    <span className="absolute inset-y-2 left-0 w-px bg-gradient-to-b from-transparent via-cyan-300/70 to-transparent opacity-0 transition group-hover/tag:opacity-100" />
                    <span
                      className={cn(
                        "absolute right-2 top-1/2 size-1.5 -translate-y-1/2 rounded-full transition",
                        isActive ? "bg-cyan-200 shadow-[0_0_14px_rgba(34,211,238,0.9)]" : "bg-slate-700 group-hover/tag:bg-fuchsia-200",
                      )}
                    />
                    <span className="relative block truncate pr-4">{tag}</span>
                    {isActive ? (
                      <span className="absolute inset-x-2 bottom-0 h-px bg-gradient-to-r from-transparent via-cyan-200 to-transparent" />
                    ) : null}
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        {hasActiveFilter ? (
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 px-4 py-3 text-xs text-slate-400 sm:px-5">
            <span>
              Filtering by <span className="text-cyan-200">{query.trim() || "any query"}</span> in{" "}
              <span className="text-fuchsia-200">{activeTag}</span>
            </span>
            <button
              type="button"
              onClick={() => {
                setQuery("")
                setActiveTag("All")
              }}
              className="inline-flex items-center gap-2 rounded-sm border border-white/10 bg-white/[0.035] px-3 py-1.5 text-slate-300 transition hover:border-cyan-300/40 hover:text-cyan-100"
            >
              <X className="size-3.5" />
              Reset
            </button>
          </div>
        ) : null}

        <div className="block border-t border-white/10 px-4 py-3 font-mono text-xs uppercase tracking-[0.18em] text-fuchsia-100 sm:hidden">
          {filteredPosts.length} result{filteredPosts.length === 1 ? "" : "s"}
        </div>
      </div>

      {filteredPosts.length ? (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filteredPosts.map((post, index) => (
            <BlogCard key={post.slug} post={post} index={index} />
          ))}
        </div>
      ) : (
        <div className="rounded-lg border border-white/10 bg-white/[0.035] p-8 text-center text-slate-300">
          No notes match that signal.
        </div>
      )}
    </div>
  )
}
