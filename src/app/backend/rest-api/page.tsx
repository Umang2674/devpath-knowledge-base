import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArticleLayout from "@/components/article/ArticleLayout";
import { getArticleBySlug } from "@/lib/articles";

export const metadata: Metadata = {
  title: "RESTful API Design & HTTP Verbs Architecture",
  description:
    "A comprehensive architectural guide to RESTful APIs: proper HTTP methods, status code semantics, statelessness, caching headers, and versioning.",
  alternates: {
    canonical: "/backend/rest-api",
  },
};

export default function RestApiPage() {
  const article = getArticleBySlug("backend", "rest-api");
  if (!article) notFound();

  return <ArticleLayout article={article} />;
}
