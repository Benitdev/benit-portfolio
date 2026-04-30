import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { BlogCard } from "@/components/blog/BlogCard";
import { BlogFilters } from "@/components/blog/BlogFilters";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getAllPostMetas, getAllTags } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Engineering Notes | Software Engineer Portfolio",
  description: "Cyberpunk engineering notes on frontend systems, backend architecture, performance, cloud, and WebGL interfaces.",
};

export default function BlogPage() {
  const posts = getAllPostMetas();
  const tags = getAllTags();
  const [featuredPost] = posts;

  return (
    <main className="relative min-h-screen overflow-hidden bg-slate-950 px-5 py-10 text-slate-100 sm:px-8 lg:px-10">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(34,211,238,0.12),transparent_30%),radial-gradient(circle_at_80%_0%,rgba(217,70,239,0.12),transparent_28%),linear-gradient(180deg,#020617,#030712)]" />
      <div className="pointer-events-none fixed inset-0 grid-overlay opacity-40" />

      <div className="relative mx-auto max-w-7xl">
        <Link href="/#home" className="mb-14 inline-flex items-center gap-2 text-sm text-slate-400 transition hover:text-cyan-100">
          <ArrowLeft className="size-4" />
          Back to portfolio
        </Link>

        <SectionHeading
          eyebrow="Engineering Notes"
          title="Field reports from high-performance digital systems"
          copy="Deep dives on frontend architecture, WebGL interfaces, backend contracts, edge delivery, and the operational habits behind resilient products."
        />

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
