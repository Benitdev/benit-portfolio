import type { MetadataRoute } from "next";
import { getAllPostMetas } from "@/lib/blog";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export default function sitemap(): MetadataRoute.Sitemap {
  const englishPosts = getAllPostMetas("en");
  const vietnamesePosts = getAllPostMetas("vi");
  const posts = englishPosts.flatMap((post) => {
    const vietnamesePost = vietnamesePosts.find((candidate) => candidate.slug === post.slug);
    const vietnameseUrl = vietnamesePost ? `${siteUrl}/blog/vi/${post.slug}` : null;
    const languages = {
      en: `${siteUrl}/blog/${post.slug}`,
      ...(vietnameseUrl ? { vi: vietnameseUrl } : {}),
    };

    return [
      {
        url: languages.en,
        lastModified: new Date(post.publishedAt),
        alternates: { languages },
      },
      ...(vietnamesePost && vietnameseUrl
        ? [{
            url: vietnameseUrl,
            lastModified: new Date(vietnamesePost.publishedAt),
            alternates: { languages },
          }]
        : []),
    ];
  });

  return [
    { url: siteUrl, changeFrequency: "monthly", priority: 1 },
    {
      url: `${siteUrl}/blog`,
      changeFrequency: "weekly",
      priority: 0.8,
      alternates: { languages: { en: `${siteUrl}/blog`, vi: `${siteUrl}/blog/vi` } },
    },
    {
      url: `${siteUrl}/blog/vi`,
      changeFrequency: "weekly",
      priority: 0.8,
      alternates: { languages: { en: `${siteUrl}/blog`, vi: `${siteUrl}/blog/vi` } },
    },
    ...posts,
  ];
}
