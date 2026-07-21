import { loader } from "fumadocs-core/source";
import { toFumadocsSource } from "fumadocs-mdx/runtime/server";
import { blogPosts, blogPostsVi } from "collections/server";

// Headless content layer for the blog, backed by Fumadocs MDX.
export const blog = loader({
  baseUrl: "/blog",
  source: toFumadocsSource(blogPosts, []),
});

export const blogVi = loader({
  baseUrl: "/blog/vi",
  source: toFumadocsSource(blogPostsVi, []),
});

export type BlogPage = ReturnType<typeof blog.getPages>[number];
