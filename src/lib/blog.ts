import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import readingTime from "reading-time";
import { formatPostDate } from "@/lib/date";
import { slugifyHeading } from "@/lib/slugify";

const postsDirectory = path.join(process.cwd(), "src/content/blog");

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

export type TocItem = {
  id: string;
  text: string;
  level: 2 | 3;
};

export type BlogPost = BlogPostMeta & {
  content: string;
  toc: TocItem[];
};

function extractTableOfContents(content: string): TocItem[] {
  return content
    .split("\n")
    .map((line) => {
      const match = /^(##|###)\s+(.+)$/.exec(line);
      if (!match) return null;

      const text = match[2].replace(/[#`*_]/g, "").trim();

      return {
        id: slugifyHeading(text),
        text,
        level: match[1].length as 2 | 3,
      };
    })
    .filter((item): item is TocItem => Boolean(item));
}

function normalizePost(fileName: string): BlogPost {
  const fullPath = path.join(postsDirectory, fileName);
  const file = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(file);
  const slug = String(data.slug ?? fileName.replace(/\.mdx$/, ""));

  return {
    title: String(data.title),
    slug,
    description: String(data.description),
    publishedAt: String(data.publishedAt),
    readingTime: String(data.readingTime ?? readingTime(content).text),
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    coverImage: String(data.coverImage ?? ""),
    featured: Boolean(data.featured),
    content,
    toc: extractTableOfContents(content),
  };
}

export function getAllPosts(): BlogPost[] {
  return fs
    .readdirSync(postsDirectory)
    .filter((fileName) => fileName.endsWith(".mdx"))
    .map(normalizePost)
    .sort((a, b) => Number(new Date(b.publishedAt)) - Number(new Date(a.publishedAt)));
}

export function getAllPostMetas(): BlogPostMeta[] {
  return getAllPosts().map((post) => ({
    title: post.title,
    slug: post.slug,
    description: post.description,
    publishedAt: post.publishedAt,
    readingTime: post.readingTime,
    tags: post.tags,
    coverImage: post.coverImage,
    featured: post.featured,
  }));
}

export function getPostBySlug(slug: string): BlogPost | null {
  return getAllPosts().find((post) => post.slug === slug) ?? null;
}

export function getFeaturedPosts(limit = 3): BlogPostMeta[] {
  const posts = getAllPostMetas();
  const featured = posts.filter((post) => post.featured);
  return (featured.length ? featured : posts).slice(0, limit);
}

export function getAllTags() {
  return Array.from(new Set(getAllPostMetas().flatMap((post) => post.tags))).sort();
}

export function getRelatedPosts(post: BlogPost, limit = 3): BlogPostMeta[] {
  return getAllPostMetas()
    .filter((candidate) => candidate.slug !== post.slug)
    .map((candidate) => ({
      post: candidate,
      score: candidate.tags.filter((tag) => post.tags.includes(tag)).length,
    }))
    .sort((a, b) => b.score - a.score || Number(new Date(b.post.publishedAt)) - Number(new Date(a.post.publishedAt)))
    .slice(0, limit)
    .map(({ post: candidate }) => candidate);
}

export { formatPostDate };
