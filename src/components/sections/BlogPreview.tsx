import { BlogCard } from "@/components/blog/BlogCard"
import { NeonButton } from "@/components/ui/NeonButton"
import { SectionHeading } from "@/components/ui/SectionHeading"
import { blogCopy } from "@/data/copy"
import { getFeaturedPosts } from "@/lib/blog"

export function BlogPreview() {
  const posts = getFeaturedPosts(3)

  return (
    <section id="blog-preview" className="section-shell">
      <div className="section-inner">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            className="mb-0"
            title={blogCopy.title}
            copy={blogCopy.subhead}
          />
          <div className="hidden sm:block">
            <NeonButton href="/blog" variant="secondary">
              {blogCopy.cta}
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
            {blogCopy.cta}
          </NeonButton>
        </div>
      </div>
    </section>
  )
}
