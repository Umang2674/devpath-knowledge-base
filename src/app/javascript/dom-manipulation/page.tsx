import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArticleLayout from "@/components/article/ArticleLayout";
import { getArticleBySlug } from "@/lib/articles";

export const metadata: Metadata = {
  title: "DOM Manipulation & Event Handling Tutorial",
  description:
    "Learn how to select DOM elements, handle user events, modify CSS classes, render dynamic nodes, and avoid costly layout thrashing.",
  alternates: {
    canonical: "/javascript/dom-manipulation",
  },
};

export default function DomManipulationPage() {
  const article = getArticleBySlug("javascript", "dom-manipulation");
  if (!article) notFound();

  return <ArticleLayout article={article} />;
}
