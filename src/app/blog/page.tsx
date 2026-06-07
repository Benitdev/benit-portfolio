import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowUpRight, CalendarDays, Clock } from "lucide-react";
import { PostList } from "@/components/blog/PostList";
import { blogPageCopy } from "@/data/copy";
import { formatPostDate, getAllPostMetas, getAllTags, type BlogPostMeta } from "@/lib/blog";

export const metadata: Metadata = {
  title: blogPageCopy.pageTitle,
  description: blogPageCopy.description,
};

function FeaturedCard({ post }: { post: BlogPostMeta }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group grid overflow-hidden rounded-2xl border border-fd-border bg-fd-card transition-colors hover:border-fd-primary/40 md:grid-cols-2"
    >
      {post.coverImage ? (
        <div className="relative aspect-[16/10] overflow-hidden md:aspect-auto">
          <Image
            src={post.coverImage}
            alt=""
            fill
            priority
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover transition duration-500 group-hover:scale-105"
          />
        </div>
      ) : null}

      <div className="flex flex-col justify-center gap-4 p-7 sm:p-9">
        <div className="flex flex-wrap gap-2">
          {post.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="rounded-md bg-fd-primary/10 px-2 py-0.5 text-xs font-medium text-fd-primary"
            >
              {tag}
            </span>
          ))}
        </div>
        <h2 className="text-balance text-2xl font-semibold leading-tight transition-colors group-hover:text-fd-primary sm:text-3xl">
          {post.title}
        </h2>
        <p className="text-fd-muted-foreground">{post.description}</p>
        <div className="flex flex-wrap items-center gap-5 text-sm text-fd-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <CalendarDays className="size-4" />
            {formatPostDate(post.publishedAt)}
          </span>
          {post.readingTime ? (
            <span className="inline-flex items-center gap-1.5">
              <Clock className="size-4" />
              {post.readingTime}
            </span>
          ) : null}
        </div>
        <span className="inline-flex items-center gap-1.5 text-sm font-medium text-fd-primary">
          Read article
          <ArrowUpRight className="size-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </Link>
  );
}

export default function BlogPage() {
  const posts = getAllPostMetas();
  const tags = getAllTags();
  const [featured] = posts;

  return (
    <main className="mx-auto w-full max-w-6xl px-5 py-12 sm:px-8 lg:py-16">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-sm text-fd-muted-foreground transition-colors hover:text-fd-foreground"
      >
        <ArrowLeft className="size-4" />
        {blogPageCopy.backLink}
      </Link>

      <header className="mt-10 mb-12">
        <p className="text-sm font-medium text-fd-primary">{blogPageCopy.title}</p>
        <h1 className="mt-3 text-balance text-4xl font-bold tracking-tight sm:text-5xl">
          {blogPageCopy.heading}
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-fd-muted-foreground">{blogPageCopy.subhead}</p>
      </header>

      {featured ? <FeaturedCard post={featured} /> : null}

      <PostList posts={posts} tags={tags} featuredSlug={featured?.slug} />
    </main>
  );
}
