import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, CalendarDays, Clock, Radio } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { blogCopy } from "@/data/blogCopy";
import { formatPostDate, getAllPostMetas, getAllTags, type BlogPostMeta } from "@/lib/blog";
import { BlogLanguageSwitcher } from "@/components/blog/BlogLanguageSwitcher";
import { PostList } from "@/components/blog/PostList";

function FeaturedCard({ post, locale }: { post: BlogPostMeta; locale: Locale }) {
  const copy = blogCopy[locale].index;
  const basePath = locale === "vi" ? "/blog/vi" : "/blog";

  return (
    <article className="group relative mt-12 overflow-hidden border-y border-white/[0.1] bg-[#0d0d0e]">
      <Link href={`${basePath}/${post.slug}`} className="grid min-h-[32rem] lg:grid-cols-[1.35fr_0.65fr]">
        {post.coverImage ? (
          <div className="relative min-h-72 overflow-hidden lg:min-h-full">
            <Image
              src={post.coverImage}
              alt=""
              fill
              priority
              sizes="(min-width: 1024px) 65vw, 100vw"
              className="object-cover opacity-75 transition duration-700 ease-out group-hover:scale-[1.025] group-hover:opacity-90"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d0e] via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-[#0d0d0e]" />
            <div className="absolute left-5 top-5 border border-[#e3a857]/35 bg-[#0a0a0b]/80 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#e3a857] backdrop-blur-md">
              {copy.featuredTransmission}
            </div>
          </div>
        ) : null}

        <div className="relative flex flex-col justify-between gap-10 p-7 sm:p-10 lg:p-12">
          <span className="absolute right-8 top-8 font-mono text-[10px] uppercase tracking-[0.2em] text-white/25">
            {copy.featuredIndex}
          </span>
          <div>
            <div className="flex flex-wrap gap-x-4 gap-y-2 pr-24 font-mono text-[10px] uppercase tracking-[0.18em] text-[#e3a857]">
              {post.tags.slice(0, 3).map((tag) => <span key={tag}>/ {tag}</span>)}
            </div>
            <h2 className="mt-7 text-balance text-3xl font-semibold leading-[1.05] tracking-[-0.04em] text-white transition-colors group-hover:text-[#f0c283] sm:text-4xl">
              {post.title}
            </h2>
            <p className="mt-5 max-w-xl text-pretty text-[15px] leading-7 text-zinc-300">{post.description}</p>
          </div>

          <div>
            <div className="flex flex-wrap items-center gap-5 border-t border-white/[0.08] pt-5 text-xs text-zinc-400">
              <span className="inline-flex items-center gap-2">
                <CalendarDays className="size-3.5 text-[#e3a857]" />
                {formatPostDate(post.publishedAt, locale)}
              </span>
              {post.readingTime ? (
                <span className="inline-flex items-center gap-2">
                  <Clock className="size-3.5 text-[#e3a857]" />
                  {post.readingTime}
                </span>
              ) : null}
            </div>
            <span className="mt-7 inline-flex items-center gap-3 text-sm font-medium text-white">
              {copy.openFeatured}
              <span className="grid size-9 place-items-center border border-[#e3a857]/45 bg-[#e3a857] text-[#0a0a0b] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
                <ArrowUpRight className="size-4" />
              </span>
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}

function JournalMetric({ value, label }: { value: string; label: string }) {
  return (
    <div className="border-l border-white/[0.1] pl-4">
      <p className="font-mono text-2xl font-medium text-white">{value}</p>
      <p className="mt-1 text-xs text-zinc-400">{label}</p>
    </div>
  );
}

export function BlogIndexPage({ locale }: { locale: Locale }) {
  const copy = blogCopy[locale].index;
  const posts = getAllPostMetas(locale);
  const tags = getAllTags(locale);
  const [featured] = posts;
  const readingMinutes = posts.map((post) => Number.parseInt(post.readingTime, 10)).filter(Number.isFinite);
  const averageRead = readingMinutes.length
    ? Math.round(readingMinutes.reduce((total, minutes) => total + minutes, 0) / readingMinutes.length)
    : 0;

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#09090a] text-zinc-100">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[46rem] bg-[radial-gradient(ellipse_65%_45%_at_80%_0%,rgba(227,168,87,0.09),transparent_70%)]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[46rem] opacity-30 blog-grid-mask" />

      <div className="relative mx-auto w-full max-w-6xl px-5 pb-24 pt-7 sm:px-8 lg:pb-32 lg:pt-9">
        <nav className="flex items-center justify-between gap-4 border-b border-white/[0.08] pb-5">
          <Link href="/" className="group inline-flex items-center gap-3 text-sm text-zinc-300 transition-colors hover:text-white">
            <span className="grid size-9 place-items-center border border-white/[0.1] transition-colors group-hover:border-[#e3a857]/50 group-hover:text-[#e3a857]">
              <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-0.5" />
            </span>
            <span className="hidden sm:inline">{copy.backLink}</span>
          </Link>
          <div className="flex items-center gap-4">
            <div className="hidden items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-400 md:flex">
              <Radio className="size-3.5 text-[#e3a857]" />
              {copy.status}
            </div>
            <BlogLanguageSwitcher locale={locale} englishHref="/blog" vietnameseHref="/blog/vi" />
          </div>
        </nav>

        <header className="grid gap-10 pb-6 pt-16 lg:grid-cols-[1fr_19rem] lg:items-end lg:pt-24">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#e3a857]">{copy.title} / 2026</p>
            <h1 className="mt-6 max-w-4xl text-balance text-[clamp(3.5rem,9vw,7.8rem)] font-semibold leading-[0.84] tracking-[-0.07em] text-white">
              {copy.headingLead}<span className="block text-[#e3a857]">{copy.headingAccent}</span>
            </h1>
            <p className="mt-8 max-w-2xl text-pretty text-base leading-8 text-zinc-300 sm:text-lg">{copy.subhead}</p>
          </div>

          <aside className="grid grid-cols-3 gap-4 border-t border-white/[0.08] pt-5 lg:grid-cols-1 lg:gap-6 lg:border-l lg:border-t-0 lg:pb-2 lg:pl-8 lg:pt-0">
            <JournalMetric value={String(posts.length).padStart(2, "0")} label={copy.publishedNotes} />
            <JournalMetric value={`${averageRead}m`} label={copy.averageRead} />
            <JournalMetric value={String(tags.length).padStart(2, "0")} label={copy.activeTopics} />
          </aside>
        </header>

        {featured ? <FeaturedCard post={featured} locale={locale} /> : null}
        <PostList posts={posts} tags={tags} featuredSlug={featured?.slug} locale={locale} copy={copy} />
      </div>
    </main>
  );
}
