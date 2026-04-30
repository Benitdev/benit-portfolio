import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import rehypePrettyCode from "rehype-pretty-code";
import { ArrowLeft, CalendarDays, Clock } from "lucide-react";
import Link from "next/link";
import { AuthorCard } from "@/components/blog/AuthorCard";
import { BlogCard } from "@/components/blog/BlogCard";
import { mdxComponents } from "@/components/blog/MDXComponents";
import { ReadingProgress } from "@/components/blog/ReadingProgress";
import { TableOfContents } from "@/components/blog/TableOfContents";
import { GlassCard } from "@/components/ui/GlassCard";
import { formatPostDate, getAllPosts, getPostBySlug, getRelatedPosts } from "@/lib/blog";

type BlogPostPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return {
      title: "Post Not Found",
    };
  }

  return {
    title: `${post.title} | Engineering Notes`,
    description: post.description,
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
      publishedTime: post.publishedAt,
      tags: post.tags,
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) notFound();

  const relatedPosts = getRelatedPosts(post);

  return (
    <main className="relative min-h-screen overflow-hidden bg-slate-950 text-slate-100">
      <ReadingProgress />
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_18%_8%,rgba(34,211,238,0.13),transparent_30%),radial-gradient(circle_at_85%_12%,rgba(217,70,239,0.12),transparent_28%),linear-gradient(180deg,#020617,#030712)]" />
      <div className="pointer-events-none fixed inset-0 grid-overlay opacity-35" />

      <article className="relative mx-auto max-w-7xl px-5 py-10 sm:px-8 lg:px-10">
        <Link href="/blog" className="mb-14 inline-flex items-center gap-2 text-sm text-slate-400 transition hover:text-cyan-100">
          <ArrowLeft className="size-4" />
          Back to engineering notes
        </Link>

        <header className="mx-auto mb-14 max-w-4xl text-center">
          <div className="mb-5 flex flex-wrap justify-center gap-2">
            {post.tags.map((tag) => (
              <span key={tag} className="rounded-sm border border-cyan-300/20 bg-cyan-300/5 px-3 py-1 text-xs uppercase tracking-[0.18em] text-cyan-100">
                {tag}
              </span>
            ))}
          </div>
          <h1 className="text-balance text-4xl font-semibold leading-tight text-white sm:text-6xl">{post.title}</h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-300">{post.description}</p>
          <div className="mt-7 flex flex-wrap justify-center gap-5 text-sm text-slate-400">
            <span className="inline-flex items-center gap-2">
              <CalendarDays className="size-4 text-cyan-300" />
              {formatPostDate(post.publishedAt)}
            </span>
            <span className="inline-flex items-center gap-2">
              <Clock className="size-4 text-fuchsia-300" />
              {post.readingTime}
            </span>
          </div>
        </header>

        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_280px]">
          <GlassCard className="p-5 sm:p-8 lg:p-10">
            <div className="mdx-content">
              <MDXRemote
                source={post.content}
                components={mdxComponents}
                options={{
                  mdxOptions: {
                    rehypePlugins: [
                      [
                        rehypePrettyCode,
                        {
                          theme: "github-dark-dimmed",
                          keepBackground: false,
                        },
                      ],
                    ],
                  },
                }}
              />
            </div>
          </GlassCard>

          <aside className="grid h-fit gap-5 lg:sticky lg:top-8">
            <TableOfContents toc={post.toc} />
            <AuthorCard />
          </aside>
        </div>

        {relatedPosts.length ? (
          <section className="mt-20">
            <div className="mb-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.36em] text-cyan-300">Related</p>
              <h2 className="text-3xl font-semibold text-white">Continue the signal</h2>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {relatedPosts.map((relatedPost, index) => (
                <BlogCard key={relatedPost.slug} post={relatedPost} index={index} />
              ))}
            </div>
          </section>
        ) : null}
      </article>
    </main>
  );
}
