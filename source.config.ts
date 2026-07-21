import { defineCollections, defineConfig, frontmatterSchema } from "fumadocs-mdx/config";
import { z } from "zod";

const blogSchema = frontmatterSchema.extend({
  publishedAt: z.string(),
  readingTime: z.string().optional(),
  tags: z.array(z.string()).default([]),
  coverImage: z.string().optional(),
  featured: z.boolean().default(false),
  author: z.string().optional(),
  draft: z.boolean().default(false),
});

export const blogPosts = defineCollections({
  type: "doc",
  dir: "src/content/blog",
  schema: blogSchema,
});

export const blogPostsVi = defineCollections({
  type: "doc",
  dir: "src/content/blog-vi",
  schema: blogSchema,
});

export default defineConfig();
