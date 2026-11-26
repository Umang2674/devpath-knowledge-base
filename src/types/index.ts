export type CategoryId = "html" | "css" | "javascript" | "backend" | "guides";

export interface Category {
  id: CategoryId;
  name: string;
  slug: string;
  path: string;
  title: string;
  shortDescription: string;
  longDescription: string;
  iconName: string;
  featuredArticles: string[];
}

export interface HeadingItem {
  id: string;
  title: string;
  level: number;
}

export interface CodeSnippet {
  language: string;
  code: string;
  filename?: string;
  caption?: string;
}

export interface Callout {
  type: "note" | "tip" | "warning" | "important";
  title?: string;
  text: string;
}

export interface ContentSection {
  id: string;
  title: string;
  paragraphs: string[];
  subsections?: {
    id: string;
    title: string;
    paragraphs: string[];
    code?: CodeSnippet;
    callout?: Callout;
    table?: {
      headers: string[];
      rows: string[][];
    };
  }[];
  code?: CodeSnippet;
  callout?: Callout;
  keyTakeaways?: string[];
  table?: {
    headers: string[];
    rows: string[][];
  };
}

export interface Article {
  id: string;
  slug: string;
  path: string;
  category: CategoryId;
  categoryName: string;
  title: string;
  seoTitle: string;
  metaDescription: string;
  readingTime: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  publishedDate: string;
  lastUpdated: string;
  headings: HeadingItem[];
  intro: string;
  sections: ContentSection[];
  relatedSlugs: string[]; // paths or slugs
  prevSlug?: string;
  nextSlug?: string;
  tags: string[];
}

export interface Guide extends Article {
  targetAudience: string;
  prerequisites?: string[];
}

// SEO Analysis Types
export type NodeStatus = "healthy" | "orphan-resolved" | "hub-critical" | "high-priority";

export interface SeoPageNode {
  id: string;
  path: string;
  title: string;
  category: CategoryId | "core";
  // Baseline (unoptimized legacy state)
  inDegreeBaseline: number;
  outDegreeBaseline: number;
  clickDepthBaseline: number;
  pageRankBaseline: number; // 0.00 to 1.00 normalized
  isOrphanBaseline?: boolean;
  // Optimized (current state)
  inDegreeOptimized: number;
  outDegreeOptimized: number;
  clickDepthOptimized: number;
  pageRankOptimized: number;
  isOrphanOptimized?: boolean;
  // Status
  status: NodeStatus;
  statusNote: string;
  x?: number;
  y?: number;
}

export interface SeoLinkEdge {
  id: string;
  source: string; // page path
  target: string; // page path
  sourceTitle: string;
  targetTitle: string;
  anchorText: string;
  anchorQuality: "descriptive-rich" | "contextual-exact" | "generic-repaired" | "navigational";
  placement: "body-inline" | "topic-hub" | "breadcrumb" | "related-grid" | "nav-bar";
  addedInOptimization: boolean;
  rationale: string;
}

export interface SeoDashboardData {
  metrics: {
    baseline: {
      totalPages: number;
      totalInternalLinks: number;
      averageClickDepth: number;
      orphanPages: number;
      maxClickDepth: number;
      avgInDegree: number;
    };
    optimized: {
      totalPages: number;
      totalInternalLinks: number;
      averageClickDepth: number;
      orphanPages: number;
      maxClickDepth: number;
      avgInDegree: number;
    };
  };
  anchorQualityDistribution: {
    baseline: {
      descriptiveRich: number;
      contextualExact: number;
      genericClickHere: number;
      navigational: number;
    };
    optimized: {
      descriptiveRich: number;
      contextualExact: number;
      genericClickHere: number;
      navigational: number;
    };
  };
  changeLog: {
    id: string;
    phase: string;
    date: string;
    description: string;
    impact: string;
    affectedRoutes: string[];
  }[];
  keyFindings: {
    title: string;
    description: string;
    seoImpact: "High" | "Medium" | "Critical";
  }[];
}
