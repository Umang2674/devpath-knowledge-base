import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArticleLayout from "@/components/article/ArticleLayout";
import { getArticleBySlug } from "@/lib/articles";

export const metadata: Metadata = {
  title: "HTML Forms and User Input Tutorial",
  description:
    "A complete guide to HTML form architecture, input validation, accessible form labeling, REST submission methods, and backend API integration.",
  alternates: {
    canonical: "/html/forms",
  },
};

export default function HtmlFormsPage() {
  const article = getArticleBySlug("html", "forms");
  if (!article) notFound();

  return <ArticleLayout article={article} />;
}
