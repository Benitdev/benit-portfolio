import { BlogCard } from "@/components/blog/BlogCard";
import { NeonButton } from "@/components/ui/NeonButton";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getFeaturedPosts } from "@/lib/blog";

export function BlogPreview() {
  const posts = getFeaturedPosts(3);

  return (
    <section id="blog-preview" className="relative px-5 py-24 sm:px-8 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Engineering Notes"
          title="Readable architecture from the field"
          copy="Cyberpunk-styled technical essays on performance, rendering, backend contracts, cloud systems, and the engineering choices behind premium software."
        />

        <div className="grid gap-6 md:grid-cols-3">
          {posts.map((post, index) => (
            <BlogCard key={post.slug} post={post} index={index} />
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <NeonButton href="/blog" variant="secondary">
            Read Engineering Notes
          </NeonButton>
        </div>
      </div>
    </section>
  );
}
