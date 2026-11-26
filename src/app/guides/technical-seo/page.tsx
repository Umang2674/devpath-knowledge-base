import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArticleLayout from "@/components/article/ArticleLayout";
import { getGuideBySlug } from "@/lib/articles";

export const metadata: Metadata = {
  title: "Technical SEO & Internal-Link Graph Optimization: Academic Framework",
  description:
    "The academic foundation for our SEO project: PageRank mechanics, crawl budget efficiency, click depth reduction, orphan page resolution, and anchor text quality.",
  alternates: {
    canonical: "/guides/technical-seo",
  },
};

export default function TechnicalSeoGuidePage() {
  const guide = getGuideBySlug("technical-seo");
  if (!guide) notFound();

  return <ArticleLayout article={guide} isGuide={true} />;
}
