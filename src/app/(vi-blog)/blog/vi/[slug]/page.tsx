import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { blogVi } from "@/lib/source";
import { getBlogPage } from "@/lib/blog";
import { blogCopy } from "@/data/blogCopy";
import { BlogPostPage } from "@/components/blog/BlogPostPage";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return blogVi.getPages().map((page) => ({ slug: page.slugs[0] }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = getBlogPage("vi", slug);
  if (!page) return { title: blogCopy.vi.article.notFound };
  const { data } = page;
  return {
    title: `${data.title} | ${blogCopy.vi.article.titleSuffix}`,
    description: data.description,
    alternates: { canonical: `/blog/vi/${slug}`, languages: { en: `/blog/${slug}`, vi: `/blog/vi/${slug}` } },
    openGraph: { title: data.title, description: data.description, type: "article", publishedTime: data.publishedAt, tags: data.tags, locale: "vi_VN" },
  };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const page = getBlogPage("vi", slug);
  if (!page) notFound();
  return <BlogPostPage page={page} locale="vi" />;
}
