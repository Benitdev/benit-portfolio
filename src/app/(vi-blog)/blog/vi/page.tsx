import type { Metadata } from "next";
import { BlogIndexPage } from "@/components/blog/BlogIndexPage";
import { blogCopy } from "@/data/blogCopy";

const copy = blogCopy.vi.index;

export const metadata: Metadata = {
  title: copy.pageTitle,
  description: copy.description,
  alternates: { canonical: "/blog/vi", languages: { en: "/blog", vi: "/blog/vi" } },
};

export default function Page() {
  return <BlogIndexPage locale="vi" />;
}
