import type { Metadata } from "next";
import TopicHubLayout from "@/components/topic/TopicHubLayout";
import { CATEGORIES } from "@/lib/categories";
import { getArticlesByCategory } from "@/lib/articles";

export const metadata: Metadata = {
  title: "HTML Documentation & Semantic Elements",
  description:
    "Learn HTML5 semantic tags, accessible forms, global attributes, and document tree architecture for crawlable web structures.",
  alternates: {
    canonical: "/html",
  },
};

export default function HtmlTopicPage() {
  const category = CATEGORIES.html;
  const articles = getArticlesByCategory("html");

  return <TopicHubLayout category={category} articles={articles} />;
}
