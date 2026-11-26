import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArticleLayout from "@/components/article/ArticleLayout";
import { getArticleBySlug } from "@/lib/articles";

export const metadata: Metadata = {
  title: "Express.js Architecture & Middleware Pipelines",
  description:
    "A complete guide to Express.js server architecture: HTTP routing, modular middleware chains, CORS, JSON parsing, and centralized error handling.",
  alternates: {
    canonical: "/backend/express-js",
  },
};

export default function ExpressJsPage() {
  const article = getArticleBySlug("backend", "express-js");
  if (!article) notFound();

  return <ArticleLayout article={article} />;
}
