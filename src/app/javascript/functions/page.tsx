import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArticleLayout from "@/components/article/ArticleLayout";
import { getArticleBySlug } from "@/lib/articles";

export const metadata: Metadata = {
  title: "JavaScript Functions, Closures, and Async Execution",
  description:
    "A deep dive into JavaScript functions: arrow functions, higher-order patterns, closures, lexical scoping, and async/await execution pipelines.",
  alternates: {
    canonical: "/javascript/functions",
  },
};

export default function JsFunctionsPage() {
  const article = getArticleBySlug("javascript", "functions");
  if (!article) notFound();

  return <ArticleLayout article={article} />;
}
