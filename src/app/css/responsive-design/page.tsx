import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArticleLayout from "@/components/article/ArticleLayout";
import { getArticleBySlug } from "@/lib/articles";

export const metadata: Metadata = {
  title: "Responsive Web Design & Mobile-First Principles",
  description:
    "A comprehensive guide to mobile-first responsive web design, CSS media queries, fluid typography with clamp(), and responsive viewport configuration.",
  alternates: {
    canonical: "/css/responsive-design",
  },
};

export default function ResponsiveDesignPage() {
  const article = getArticleBySlug("css", "responsive-design");
  if (!article) notFound();

  return <ArticleLayout article={article} />;
}
