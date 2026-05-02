"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, CalendarDays, Clock } from "lucide-react";
import { motion } from "motion/react";
import type { BlogPostMeta } from "@/lib/blog";
import { formatPostDate } from "@/lib/date";
import { GlassCard } from "@/components/ui/GlassCard";

type BlogCardProps = {
  post: BlogPostMeta;
  index?: number;
  featured?: boolean;
};

export function BlogCard({ post, index = 0, featured = false }: BlogCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-70px" }}
      transition={{ duration: 0.58, delay: index * 0.06 }}
      whileHover={{ y: -10, scale: 1.01 }}
      className="h-full"
    >
      <Link href={`/blog/${post.slug}`} className="block h-full">
        <GlassCard className={`group h-full p-5 ${featured ? "lg:p-7" : ""}`} glow={featured ? "magenta" : "cyan"}>
          <div className={`relative mb-5 overflow-hidden rounded-md border border-white/10 bg-black/45 ${featured ? "aspect-[2.2/1]" : "aspect-video"}`}>
            {post.coverImage ? (
              <Image
                src={post.coverImage}
                alt=""
                fill
                sizes={featured ? "(min-width: 1024px) 1180px, 100vw" : "(min-width: 1280px) 390px, (min-width: 768px) 50vw, 100vw"}
                className="object-cover opacity-85 saturate-125 transition duration-700 group-hover:scale-105 group-hover:opacity-100"
              />
            ) : null}
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(34,211,238,0.08)_1px,transparent_1px),linear-gradient(rgba(217,70,239,0.07)_1px,transparent_1px)] bg-[size:24px_24px] mix-blend-screen transition duration-500 group-hover:scale-110" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(34,211,238,0.18),transparent_34%),radial-gradient(circle_at_80%_70%,rgba(217,70,239,0.16),transparent_34%),linear-gradient(180deg,transparent,rgba(2,6,23,0.66))] transition duration-500 group-hover:opacity-90" />
            <div className="absolute -left-1/3 top-0 h-full w-1/3 skew-x-[-18deg] bg-white/12 blur-md transition duration-700 group-hover:left-[130%]" />
            <div className="absolute left-5 top-5 rounded-sm border border-cyan-300/30 bg-cyan-300/10 px-2.5 py-1 font-mono text-xs uppercase tracking-[0.18em] text-cyan-100">
              {post.tags[0] ?? "Notes"}
            </div>
            <div className="absolute bottom-5 right-5 grid size-11 place-items-center rounded-full border border-fuchsia-300/30 bg-black/40 text-fuchsia-100 transition duration-500 group-hover:scale-110 group-hover:rotate-45 group-hover:border-cyan-300/50 group-hover:text-cyan-100">
              <ArrowUpRight className="size-5" />
            </div>
          </div>

          <div className="mb-4 flex flex-wrap gap-3 text-xs text-slate-400">
            <span className="inline-flex items-center gap-1.5">
              <CalendarDays className="size-3.5 text-cyan-300" />
              {formatPostDate(post.publishedAt)}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="size-3.5 text-fuchsia-300" />
              {post.readingTime}
            </span>
          </div>

          <h3 className={`text-balance font-semibold text-white transition group-hover:text-cyan-100 ${featured ? "text-3xl" : "text-xl"}`}>
            {post.title}
          </h3>
          <p className="mt-3 text-sm leading-6 text-slate-300">{post.description}</p>

          <div className="mt-5 flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <span key={tag} className="rounded-sm border border-white/10 bg-white/[0.035] px-2.5 py-1 text-xs text-slate-300 transition duration-300 group-hover:border-cyan-300/25 group-hover:text-cyan-100">
                {tag}
              </span>
            ))}
          </div>
        </GlassCard>
      </Link>
    </motion.article>
  );
}
