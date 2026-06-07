"use client"

import { BlogCard } from "@/components/blog/BlogCard"
import { NeonButton } from "@/components/ui/NeonButton"
import { SectionHeading } from "@/components/ui/SectionHeading"
import { useLanguage } from "@/i18n/LanguageProvider"
import type { BlogPostMeta } from "@/lib/blog"

export function BlogPreview({ posts }: { posts: BlogPostMeta[] }) {
  const { dict } = useLanguage()
  const t = dict.blogPreview

  return (
    <section id="blog-preview" className="section-shell">
      <div className="section-inner">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            className="mb-0"
            title={t.title}
            copy={t.subhead}
          />
          <div className="hidden sm:block">
            <NeonButton href="/blog" variant="secondary">
              {t.cta}
            </NeonButton>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {posts.map((post, index) => (
            <BlogCard key={post.slug} post={post} index={index} />
          ))}
        </div>

        <div className="mt-8 flex justify-center sm:hidden">
          <NeonButton href="/blog" variant="secondary">
            {t.cta}
          </NeonButton>
        </div>
      </div>
    </section>
  )
}
