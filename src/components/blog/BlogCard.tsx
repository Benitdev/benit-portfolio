"use client";

import { motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Clock } from "lucide-react";
import type { BlogPostMeta } from "@/lib/blog";
import { formatPostDate } from "@/lib/date";
import { GlassCard } from "@/components/ui/GlassCard";

type BlogCardProps = {
  post: BlogPostMeta;
  index?: number;
  featured?: boolean;
};

export function BlogCard({ post, index = 0, featured = false }: BlogCardProps) {
  const reduce = useReducedMotion();

  return (
    <motion.article
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-70px" }}
      transition={{ duration: 0.65, delay: index * 0.07, ease: [0.16, 1, 0.3, 1] }}
      className="h-full"
    >
      <Link href={`/blog/${post.slug}`} className="block h-full">
        <GlassCard className={`group flex h-full flex-col overflow-hidden ${featured ? "" : ""}`}>
          <div className={`relative overflow-hidden ${featured ? "aspect-[2.4/1]" : "aspect-[16/10]"}`}>
            {post.coverImage ? (
              <Image
                src={post.coverImage}
                alt=""
                fill
                sizes={featured ? "(min-width: 1024px) 1180px, 100vw" : "(min-width: 1280px) 390px, (min-width: 768px) 50vw, 100vw"}
                className="object-cover opacity-80 transition duration-700 group-hover:scale-[1.04] group-hover:opacity-100"
              />
            ) : (
              <div className="absolute inset-0 bg-gradient-to-br from-white/[0.04] to-transparent" />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
            <span className="absolute left-4 top-4 rounded-full border border-white/10 bg-black/40 px-2.5 py-1 text-[11px] text-zinc-200 backdrop-blur">
              {post.tags[0] ?? "Notes"}
            </span>
          </div>

          <div className={`flex flex-1 flex-col ${featured ? "p-7" : "p-6"}`}>
            <div className="flex flex-wrap items-center gap-3 text-xs text-zinc-500">
              <span>{formatPostDate(post.publishedAt)}</span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="size-3.5" />
                {post.readingTime}
              </span>
            </div>

            <h3
              className={`mt-3 text-balance font-semibold text-zinc-50 transition group-hover:text-white ${
                featured ? "text-2xl" : "min-h-14 line-clamp-2 text-lg"
              }`}
            >
              {post.title}
            </h3>
            <p
              className={`mt-2 flex-1 text-sm leading-6 text-zinc-400 ${
                featured ? "" : "line-clamp-3"
              }`}
            >
              {post.description}
            </p>

            <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-[13px] font-medium text-accent">
              Read article
              <ArrowUpRight className="size-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>
        </GlassCard>
      </Link>
    </motion.article>
  );
}
