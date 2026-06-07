import { blog, type BlogPage } from "@/lib/source";
import { formatPostDate } from "@/lib/date";

export type BlogPostMeta = {
  title: string;
  slug: string;
  description: string;
  publishedAt: string;
  readingTime: string;
  tags: string[];
  coverImage: string;
  featured?: boolean;
};

function toMeta(page: BlogPage): BlogPostMeta {
  const data = page.data;
  return {
    title: data.title,
    slug: page.slugs[0] ?? "",
    description: data.description ?? "",
    publishedAt: data.publishedAt,
    readingTime: data.readingTime ?? "",
    tags: data.tags,
    coverImage: data.coverImage ?? "",
    featured: data.featured,
  };
}

export function getAllPostMetas(): BlogPostMeta[] {
  return blog
    .getPages()
    .map(toMeta)
    .sort((a, b) => Number(new Date(b.publishedAt)) - Number(new Date(a.publishedAt)));
}

export function getFeaturedPosts(limit = 3): BlogPostMeta[] {
  const posts = getAllPostMetas();
  const featured = posts.filter((post) => post.featured);
  return (featured.length ? featured : posts).slice(0, limit);
}

export function getAllTags(): string[] {
  return Array.from(new Set(getAllPostMetas().flatMap((post) => post.tags))).sort();
}

export function getRelatedPosts(slug: string, tags: string[], limit = 3): BlogPostMeta[] {
  return getAllPostMetas()
    .filter((candidate) => candidate.slug !== slug)
    .map((candidate) => ({
      post: candidate,
      score: candidate.tags.filter((tag) => tags.includes(tag)).length,
    }))
    .sort(
      (a, b) =>
        b.score - a.score ||
        Number(new Date(b.post.publishedAt)) - Number(new Date(a.post.publishedAt)),
    )
    .slice(0, limit)
    .map(({ post }) => post);
}

export { formatPostDate };
