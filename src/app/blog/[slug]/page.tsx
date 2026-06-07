import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import {
  ArrowLeft,
  ArrowUpRight,
  CalendarDays,
  Clock,
  FileText,
  UserRound,
} from "lucide-react"
import defaultMdxComponents from "fumadocs-ui/mdx"
import { blog } from "@/lib/source"
import { formatPostDate, getRelatedPosts } from "@/lib/blog"
import { PostCard } from "@/components/blog/PostCard"
import { BlogToc } from "@/components/blog/BlogToc"

type BlogPostPageProps = {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return blog.getPages().map((page) => ({ slug: page.slugs[0] }))
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params
  const page = blog.getPage([slug])

  if (!page) {
    return { title: "Post Not Found" }
  }

  const { data } = page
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
  }
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params
  const page = blog.getPage([slug])

  if (!page) notFound()

  const { data } = page
  const Mdx = data.body
  const related = getRelatedPosts(slug, data.tags)

  return (
    <main className="relative min-h-screen overflow-x-clip bg-[#09090a] text-zinc-100">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[52rem] bg-[radial-gradient(ellipse_62%_40%_at_78%_0%,rgba(227,168,87,0.09),transparent_72%)]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[48rem] opacity-25 blog-grid-mask" />

      <div className="relative mx-auto w-full max-w-6xl px-5 pb-24 pt-7 sm:px-8 lg:pb-32 lg:pt-9">
        <nav className="flex items-center justify-between border-b border-white/[0.08] pb-5">
          <Link
            href="/blog"
            className="group inline-flex items-center gap-3 text-sm text-zinc-400 transition-colors hover:text-white"
          >
            <span className="grid size-9 place-items-center border border-white/[0.1] transition-colors group-hover:border-[#e3a857]/50 group-hover:text-[#e3a857]">
              <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-0.5" />
            </span>
            Back to engineering notes
          </Link>
          <span className="hidden items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-600 sm:inline-flex">
            <FileText className="size-3.5 text-[#e3a857]" />
            Engineering field note
          </span>
        </nav>

        <header className="mx-auto max-w-5xl pb-10 pt-16 sm:pt-20 lg:pb-14 lg:pt-24">
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-start">
            <div>
              {data.tags.length ? (
                <div className="flex flex-wrap gap-x-4 gap-y-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#e3a857]">
                  {data.tags.map((tag) => (
                    <span key={tag}>/ {tag}</span>
                  ))}
                </div>
              ) : null}
              <h1 className="mt-6 max-w-4xl text-balance text-[clamp(2.8rem,7vw,6.5rem)] font-semibold leading-[0.95] tracking-[-0.065em] text-white">
                {data.title}
              </h1>
              {data.description ? (
                <p className="mt-7 max-w-3xl text-pretty text-base leading-8 text-zinc-400 sm:text-xl sm:leading-9">
                  {data.description}
                </p>
              ) : null}
            </div>

            <span className="hidden font-mono text-[10px] tracking-[0.22em] text-white/20 lg:block">
              NOTE / {slug.toUpperCase().slice(0, 12)}
            </span>
          </div>

          <div className="mt-10 grid border-y border-white/[0.09] sm:grid-cols-3">
            <div className="flex items-center gap-3 py-4 sm:border-r sm:border-white/[0.09] sm:px-5">
              <CalendarDays className="size-4 text-[#e3a857]" />
              <div>
                <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-zinc-600">
                  Published
                </p>
                <p className="mt-1 text-xs text-zinc-300">
                  {formatPostDate(data.publishedAt)}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 border-t border-white/[0.09] py-4 sm:border-r sm:border-t-0 sm:border-white/[0.09] sm:px-5">
              <Clock className="size-4 text-[#e3a857]" />
              <div>
                <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-zinc-600">
                  Reading time
                </p>
                <p className="mt-1 text-xs text-zinc-300">
                  {data.readingTime || "Short read"}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 border-t border-white/[0.09] py-4 sm:border-t-0 sm:px-5">
              <UserRound className="size-4 text-[#e3a857]" />
              <div>
                <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-zinc-600">
                  Written by
                </p>
                <p className="mt-1 text-xs text-zinc-300">
                  {data.author || "Phan Van Thien"}
                </p>
              </div>
            </div>
          </div>
        </header>

        {data.coverImage ? (
          <div className="relative mx-auto aspect-[16/8] max-w-6xl overflow-hidden border-y border-white/[0.1] bg-[#0d0d0f]">
            <Image
              src={data.coverImage}
              alt=""
              fill
              priority
              sizes="(min-width: 1200px) 1152px, 100vw"
              className="object-cover opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#09090a]/55 via-transparent to-transparent" />
            <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4">
              <span className="border border-[#e3a857]/35 bg-[#09090a]/75 px-3 py-2 font-mono text-[9px] uppercase tracking-[0.18em] text-[#e3a857] backdrop-blur-md">
                Visual system overview
              </span>
              <span className="hidden font-mono text-[9px] uppercase tracking-[0.18em] text-white/35 sm:block">
                Phan Van Thien / Engineering Notes
              </span>
            </div>
          </div>
        ) : null}

        <BlogToc
          items={data.toc}
          variant="inline"
          className="mx-auto mt-8 max-w-3xl lg:hidden"
        />

        <div className="mx-auto mt-12 max-w-6xl lg:grid lg:grid-cols-[minmax(0,1fr)_15rem] lg:gap-14">
          <article className="min-w-0">
            <div className="mx-auto max-w-[46rem]">
              <div className="mb-9 flex items-center gap-4 font-mono text-[9px] uppercase tracking-[0.2em] text-zinc-600">
                <span className="size-1.5 bg-[#e3a857] shadow-[0_0_12px_rgba(227,168,87,0.65)]" />
                Begin note
                <span className="h-px flex-1 bg-gradient-to-r from-white/[0.12] to-transparent" />
              </div>

              <div className="engineering-prose prose">
                <Mdx components={defaultMdxComponents} />
              </div>

              <footer className="mt-16 border-y border-[#e3a857]/20 bg-[linear-gradient(135deg,rgba(227,168,87,0.07),transparent_62%)] p-6 sm:p-8">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#e3a857]">
                  Author signal
                </p>
                <div className="mt-5 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-4">
                    <div className="grid size-11 place-items-center border border-[#e3a857]/35 bg-[#e3a857]/10 font-mono text-xs font-semibold text-[#f0c283]">
                      PVT
                    </div>
                    <div>
                      <p className="font-medium text-white">
                        {data.author || "Phan Van Thien"}
                      </p>
                      <p className="mt-1 text-sm text-zinc-500">
                        Software engineer writing from production work.
                      </p>
                    </div>
                  </div>
                  <Link
                    href="/#contact"
                    className="group inline-flex items-center gap-2 text-sm text-[#e3a857] transition-colors hover:text-[#f0c283]"
                  >
                    Discuss this note
                    <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </div>
              </footer>
            </div>

            {related.length ? (
              <section className="mt-20 border-t border-white/[0.09] pt-10">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#e3a857]">
                      Continue the thread
                    </p>
                    <h2 className="mt-2 text-3xl font-semibold tracking-[-0.04em] text-white">
                      Related field notes
                    </h2>
                  </div>
                  <Link
                    href="/blog"
                    className="text-sm text-zinc-500 transition-colors hover:text-[#e3a857]"
                  >
                    Browse all notes
                  </Link>
                </div>
                <div className="mt-7 grid gap-5 sm:grid-cols-2">
                  {related.map((post) => (
                    <PostCard key={post.slug} post={post} />
                  ))}
                </div>
              </section>
            ) : null}
          </article>

          <aside className="hidden lg:block">
            <div className="sticky top-10">
              <BlogToc items={data.toc} />
            </div>
          </aside>
        </div>
      </div>
    </main>
  )
}
