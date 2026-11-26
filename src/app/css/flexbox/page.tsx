import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArticleLayout from "@/components/article/ArticleLayout";
import { getArticleBySlug } from "@/lib/articles";

export const metadata: Metadata = {
  title: "Mastering CSS Flexbox Complete Guide",
  description:
    "Learn CSS Flexbox properties for flex containers and flex items: justify-content, align-items, flex-direction, gap, and responsive flex-wrap strategies.",
  alternates: {
    canonical: "/css/flexbox",
  },
};

export default function CssFlexboxPage() {
  const article = getArticleBySlug("css", "flexbox");
  if (!article) notFound();

  return <ArticleLayout article={article} />;
}
