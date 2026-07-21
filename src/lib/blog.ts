import type { Locale } from "@/i18n/config";
import { assertBlogLocaleParity } from "@/lib/blogParity";
import { blog, blogVi, type BlogPage } from "@/lib/source";
import { formatPostDate } from "@/lib/date";

const englishSlugs = blog.getPages().map((page) => page.slugs[0] ?? "");
const vietnameseSlugs = blogVi.getPages().map((page) => page.slugs[0] ?? "");
assertBlogLocaleParity(englishSlugs, vietnameseSlugs);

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

function getSource(locale: Locale) {
  return locale === "vi" ? blogVi : blog;
}

export function getBlogPage(locale: Locale, slug: string) {
  return getSource(locale).getPage([slug]);
}

export function getAllPostMetas(locale: Locale = "en"): BlogPostMeta[] {
  // Drafts stay visible in local dev but are excluded from production listings,
  // the sitemap, and RSS so posts can be written ahead and published on a cadence.
  const includeDrafts = process.env.NODE_ENV === "development";
  return getSource(locale)
    .getPages()
    .filter((page) => includeDrafts || !page.data.draft)
    .map(toMeta)
    .sort((a, b) => Number(new Date(b.publishedAt)) - Number(new Date(a.publishedAt)));
}

export function getFeaturedPosts(limit = 3, locale: Locale = "en"): BlogPostMeta[] {
  const posts = getAllPostMetas(locale);
  const featured = posts.filter((post) => post.featured);
  return (featured.length ? featured : posts).slice(0, limit);
}

export function getAllTags(locale: Locale = "en"): string[] {
  return Array.from(new Set(getAllPostMetas(locale).flatMap((post) => post.tags))).sort();
}

export function getRelatedPosts(slug: string, tags: string[], locale: Locale = "en", limit = 3): BlogPostMeta[] {
  return getAllPostMetas(locale)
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
