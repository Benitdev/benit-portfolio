import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, CalendarDays, Clock } from "lucide-react";
import { formatPostDate, type BlogPostMeta } from "@/lib/blog";
import type { Locale } from "@/i18n/config";

// Presentational card with no hooks, so it renders in both server and client trees.
export function PostCard({
  post,
  featured = false,
  locale = "en",
}: {
  post: BlogPostMeta;
  featured?: boolean;
  locale?: Locale;
}) {
  const basePath = locale === "vi" ? "/blog/vi" : "/blog";

  return (
    <Link
      href={`${basePath}/${post.slug}`}
      className={`group relative grid min-h-full overflow-hidden border border-white/[0.09] bg-[#0d0d0f] transition duration-300 hover:-translate-y-1 hover:border-[#e3a857]/35 hover:shadow-[0_24px_80px_-35px_rgba(227,168,87,0.35)] ${
        featured ? "md:col-span-2 md:grid-cols-[0.9fr_1.1fr]" : ""
      }`}
    >
      {post.coverImage ? (
        <div className={`relative overflow-hidden ${featured ? "min-h-72 md:min-h-[25rem]" : "aspect-[16/10]"}`}>
          <Image
            src={post.coverImage}
            alt=""
            fill
            sizes={featured ? "(min-width: 768px) 45vw, 100vw" : "(min-width: 768px) 50vw, 100vw"}
            className="object-cover opacity-70 transition duration-700 group-hover:scale-[1.035] group-hover:opacity-90"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d0f] via-transparent to-transparent" />
          <span className="absolute left-4 top-4 border border-white/[0.12] bg-black/60 px-2.5 py-1.5 font-mono text-[9px] uppercase tracking-[0.16em] text-[#e3a857] backdrop-blur-md">
            {post.tags[0]}
          </span>
        </div>
      ) : null}

      <div className={`relative flex flex-1 flex-col ${featured ? "justify-center p-7 sm:p-10" : "p-6"}`}>
        <span className="absolute right-5 top-5 grid size-8 place-items-center border border-white/[0.08] text-zinc-400 transition-all duration-300 group-hover:border-[#e3a857]/50 group-hover:bg-[#e3a857] group-hover:text-[#0a0a0b]">
          <ArrowUpRight className="size-3.5" />
        </span>
        {post.tags.length ? (
          <div className="mb-5 flex flex-wrap gap-3 pr-10 font-mono text-[9px] uppercase tracking-[0.16em] text-[#e3a857]">
            {post.tags.slice(1, 3).map((tag) => <span key={tag}>/ {tag}</span>)}
          </div>
        ) : null}

        <h3 className={`${featured ? "max-w-xl text-3xl sm:text-4xl" : "max-w-md text-xl"} text-balance font-semibold leading-[1.12] tracking-[-0.035em] text-white transition-colors group-hover:text-[#f0c283]`}>
          {post.title}
        </h3>
        <p className={`${featured ? "max-w-xl text-[15px] leading-7" : "line-clamp-3 text-sm leading-6"} mt-4 flex-1 text-zinc-400`}>
          {post.description}
        </p>

        <div className="mt-7 flex items-center gap-4 border-t border-white/[0.07] pt-4 text-[11px] text-zinc-500">
          <span className="inline-flex items-center gap-1.5">
            <CalendarDays className="size-3.5 text-[#e3a857]" />
            {formatPostDate(post.publishedAt, locale)}
          </span>
          {post.readingTime ? (
            <span className="inline-flex items-center gap-1.5">
              <Clock className="size-3.5 text-[#e3a857]" />
              {post.readingTime}
            </span>
          ) : null}
        </div>
      </div>
    </Link>
  );
}
