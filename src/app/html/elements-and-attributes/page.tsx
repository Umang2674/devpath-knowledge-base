import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArticleLayout from "@/components/article/ArticleLayout";
import { getArticleBySlug } from "@/lib/articles";

export const metadata: Metadata = {
  title: "HTML Elements and Attributes Tutorial",
  description:
    "Master the semantic anatomy of HTML elements, self-closing tags, global attributes, and accessibility attributes essential for modern web development and SEO.",
  alternates: {
    canonical: "/html/elements-and-attributes",
  },
};

export default function ElementsAndAttributesPage() {
  const article = getArticleBySlug("html", "elements-and-attributes");
  if (!article) notFound();

  return <ArticleLayout article={article} />;
}
