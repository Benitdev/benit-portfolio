import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { BlogCard } from "@/components/blog/BlogCard";
import { BlogFilters } from "@/components/blog/BlogFilters";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { blogPageCopy } from "@/data/copy";
import { getAllPostMetas, getAllTags } from "@/lib/blog";

export const metadata: Metadata = {
  title: blogPageCopy.pageTitle,
  description: blogPageCopy.description,
};

export default function BlogPage() {
  const posts = getAllPostMetas();
  const tags = getAllTags();
  const [featuredPost] = posts;

  return (
    <main className="relative min-h-screen overflow-hidden bg-zinc-950 px-5 py-10 text-zinc-100 sm:px-8 lg:px-10">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(227,168,87,0.1),transparent_30%),linear-gradient(180deg,#0a0a0b,#0e0e10)]" />

      <div className="relative mx-auto max-w-7xl">
        <Link href="/#home" className="mb-14 inline-flex items-center gap-2 text-sm text-zinc-400 transition hover:text-accent">
          <ArrowLeft className="size-4" />
          {blogPageCopy.backLink}
        </Link>

        <SectionHeading eyebrow={blogPageCopy.title} title={blogPageCopy.heading} copy={blogPageCopy.subhead} />

        {featuredPost ? (
          <div className="mb-12">
            <BlogCard post={featuredPost} featured />
          </div>
        ) : null}

        <BlogFilters posts={posts} tags={tags} featuredSlug={featuredPost?.slug} />
      </div>
    </main>
  );
}
