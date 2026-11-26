import { MetadataRoute } from "next";
import { BASE_URL } from "@/lib/constants";
import { ARTICLES, GUIDES } from "@/lib/articles";
import { CATEGORY_LIST } from "@/lib/categories";

export default function sitemap(): MetadataRoute.Sitemap {
  const currentDate = new Date().toISOString();

  // Root & Hub pages
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${BASE_URL}/`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${BASE_URL}/seo-dashboard`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/about`,
      lastModified: currentDate,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/blog/internal-link-optimization-guide`,
      lastModified: currentDate,
      changeFrequency: "monthly" as const,
      priority: 0.85,
    },
    ...CATEGORY_LIST.map((cat) => ({
      url: `${BASE_URL}${cat.path}`,
      lastModified: currentDate,
      changeFrequency: "weekly" as const,
      priority: 0.85,
    })),
  ];

  // Articles
  const articleRoutes: MetadataRoute.Sitemap = ARTICLES.map((article) => ({
    url: `${BASE_URL}${article.path}`,
    lastModified: new Date(article.lastUpdated).toISOString(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  // Guides
  const guideRoutes: MetadataRoute.Sitemap = GUIDES.map((guide) => ({
    url: `${BASE_URL}${guide.path}`,
    lastModified: new Date(guide.lastUpdated).toISOString(),
    changeFrequency: "monthly" as const,
    priority: 0.85,
  }));

  return [...staticRoutes, ...articleRoutes, ...guideRoutes];
}
