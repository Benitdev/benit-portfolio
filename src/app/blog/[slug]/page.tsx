import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarDays, Clock } from "lucide-react";
import { InlineTOC } from "fumadocs-ui/components/inline-toc";
import defaultMdxComponents from "fumadocs-ui/mdx";
import { blog } from "@/lib/source";
import { formatPostDate, getRelatedPosts } from "@/lib/blog";
import { PostCard } from "@/components/blog/PostCard";
import { BlogToc } from "@/components/blog/BlogToc";

type BlogPostPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return blog.getPages().map((page) => ({ slug: page.slugs[0] }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = blog.getPage([slug]);

  if (!page) {
    return { title: "Post Not Found" };
  }

  const { data } = page;
  return {
    title: `${data.title} | Engineering Notes`,
    description: data.description,
    openGraph: {
      title: data.title,
      description: data.description,
      type: "article",
      publishedTime: data.publishedAt,
      tags: data.tags,
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const page = blog.getPage([slug]);

  if (!page) notFound();

  const { data } = page;
  const Mdx = data.body;
  const related = getRelatedPosts(slug, data.tags);

  return (
    <div className="mx-auto w-full max-w-6xl px-5 py-12 sm:px-8 lg:py-16">
      <Link
        href="/blog"
        className="inline-flex items-center gap-2 text-sm text-fd-muted-foreground transition-colors hover:text-fd-foreground"
      >
        <ArrowLeft className="size-4" />
        Back to engineering notes
      </Link>

      <div className="mt-10 lg:grid lg:grid-cols-[minmax(0,1fr)_15rem] lg:gap-10">
        <article className="mx-auto min-w-0 max-w-3xl lg:mx-0">
          <header>
            {data.tags.length ? (
              <div className="mb-4 flex flex-wrap gap-2">
                {data.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md bg-fd-primary/10 px-2 py-0.5 text-xs font-medium text-fd-primary"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            ) : null}
            <h1 className="text-balance text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
              {data.title}
            </h1>
            {data.description ? (
              <p className="mt-4 text-lg text-fd-muted-foreground">{data.description}</p>
            ) : null}
            <div className="mt-6 flex flex-wrap items-center gap-5 text-sm text-fd-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <CalendarDays className="size-4" />
                {formatPostDate(data.publishedAt)}
              </span>
              {data.readingTime ? (
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="size-4" />
                  {data.readingTime}
                </span>
              ) : null}
              {data.author ? <span>By {data.author}</span> : null}
            </div>
          </header>

          {data.coverImage ? (
            <div className="relative mt-8 aspect-video overflow-hidden rounded-xl border border-fd-border">
              <Image
                src={data.coverImage}
                alt=""
                fill
                priority
                sizes="(min-width: 768px) 768px, 100vw"
                className="object-cover"
              />
            </div>
          ) : null}

          <InlineTOC items={data.toc} className="mt-8 lg:hidden" />

          <div className="prose mt-8">
            <Mdx components={defaultMdxComponents} />
          </div>

          {related.length ? (
            <section className="mt-16 border-t border-fd-border pt-10">
              <h2 className="text-2xl font-semibold">Continue reading</h2>
              <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {related.map((post) => (
                  <PostCard key={post.slug} post={post} />
                ))}
              </div>
            </section>
          ) : null}
        </article>

        <aside className="hidden lg:block">
          <div className="sticky top-16">
            <BlogToc items={data.toc} />
          </div>
        </aside>
      </div>
    </div>
  );
}
