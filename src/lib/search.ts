import { ARTICLES, GUIDES } from "./articles";
import { CATEGORY_LIST } from "./categories";

export interface SearchResultItem {
  id: string;
  title: string;
  description: string;
  path: string;
  type: "article" | "guide" | "category" | "tool";
  category: string;
  badge: string;
  tags?: string[];
}

export const SEARCH_INDEX: SearchResultItem[] = [
  // Categories
  ...CATEGORY_LIST.map((c) => ({
    id: `cat-${c.id}`,
    title: `${c.name} Documentation Hub`,
    description: c.shortDescription,
    path: c.path,
    type: "category" as const,
    category: c.name,
    badge: "Topic Hub",
    tags: [c.name, "Hub", "Category"],
  })),

  // Articles
  ...ARTICLES.map((a) => ({
    id: a.id,
    title: a.title,
    description: a.metaDescription,
    path: a.path,
    type: "article" as const,
    category: a.categoryName,
    badge: a.difficulty,
    tags: a.tags,
  })),

  // Guides
  ...GUIDES.map((g) => ({
    id: g.id,
    title: g.title,
    description: g.metaDescription,
    path: g.path,
    type: "guide" as const,
    category: "Guides",
    badge: "Guide",
    tags: g.tags,
  })),

  // SEO Tool
  {
    id: "tool-seo-dashboard",
    title: "Internal-Link Graph SEO Dashboard",
    description:
      "Interactive graph visualizer, PageRank table, click-depth analysis, and audit log.",
    path: "/seo-dashboard",
    type: "tool" as const,
    category: "SEO Project",
    badge: "Research Tool",
    tags: ["SEO", "Graph", "PageRank", "Click Depth", "Audit"],
  },
  {
    id: "page-about",
    title: "About DevPath Knowledge Base",
    description:
      "Learn about DevPath's educational purpose, academic project scope, and mission.",
    path: "/about",
    type: "category" as const,
    category: "About",
    badge: "About",
    tags: ["About", "Team", "Research", "Project"],
  },
  {
    id: "article-internal-link-optimization",
    title: "Internal Link Optimization: A Practical SEO Guide",
    description:
      "A practical guide to improving crawlability, click depth, anchor text, and internal-link equity.",
    path: "/blog/internal-link-optimization-guide",
    type: "article" as const,
    category: "Technical SEO",
    badge: "Blog Article",
    tags: ["Internal Links", "SEO", "Click Depth", "PageRank", "Crawlability"],
  },
];

export function performClientSearch(query: string, filterCategory?: string): SearchResultItem[] {
  const cleanQuery = query.trim().toLowerCase();
  if (!cleanQuery) return [];

  return SEARCH_INDEX.filter((item) => {
    // Category filter check if specified
    if (filterCategory && filterCategory !== "all") {
      const itemCat = item.category.toLowerCase();
      if (!itemCat.includes(filterCategory.toLowerCase())) {
        return false;
      }
    }

    const titleMatch = item.title.toLowerCase().includes(cleanQuery);
    const descMatch = item.description.toLowerCase().includes(cleanQuery);
    const tagMatch = item.tags?.some((t) => t.toLowerCase().includes(cleanQuery)) ?? false;
    const pathMatch = item.path.toLowerCase().includes(cleanQuery);

    return titleMatch || descMatch || tagMatch || pathMatch;
  });
}
