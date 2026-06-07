import Link from "next/link";
import Image from "next/image";
import { CalendarDays, Clock } from "lucide-react";
import { formatPostDate, type BlogPostMeta } from "@/lib/blog";

// Presentational card with no hooks, so it renders in both server and client trees.
export function PostCard({ post }: { post: BlogPostMeta }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-xl border border-fd-border bg-fd-card transition-colors hover:border-fd-primary/40"
    >
      {post.coverImage ? (
        <div className="relative aspect-[16/10] overflow-hidden">
          <Image
            src={post.coverImage}
            alt=""
            fill
            sizes="(min-width: 1024px) 360px, (min-width: 768px) 50vw, 100vw"
            className="object-cover transition duration-500 group-hover:scale-105"
          />
        </div>
      ) : null}

      <div className="flex flex-1 flex-col p-5">
        {post.tags.length ? (
          <div className="mb-3 flex flex-wrap gap-2">
            {post.tags.slice(0, 2).map((tag) => (
              <span
                key={tag}
                className="rounded-md bg-fd-primary/10 px-2 py-0.5 text-xs font-medium text-fd-primary"
              >
                {tag}
              </span>
            ))}
          </div>
        ) : null}

        <h3 className="text-lg font-semibold leading-snug transition-colors group-hover:text-fd-primary">
          {post.title}
        </h3>
        <p className="mt-2 line-clamp-3 flex-1 text-sm text-fd-muted-foreground">
          {post.description}
        </p>

        <div className="mt-4 flex items-center gap-4 text-xs text-fd-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <CalendarDays className="size-3.5" />
            {formatPostDate(post.publishedAt)}
          </span>
          {post.readingTime ? (
            <span className="inline-flex items-center gap-1.5">
              <Clock className="size-3.5" />
              {post.readingTime}
            </span>
          ) : null}
        </div>
      </div>
    </Link>
  );
}
