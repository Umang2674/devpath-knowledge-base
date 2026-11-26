import type { Metadata } from "next";
import TopicHubLayout from "@/components/topic/TopicHubLayout";
import { CATEGORIES } from "@/lib/categories";
import { getArticlesByCategory } from "@/lib/articles";

export const metadata: Metadata = {
  title: "JavaScript & ES6+ Core Concepts",
  description:
    "Explore JavaScript functions, closures, asynchronous execution, and efficient DOM manipulation without layout thrashing.",
  alternates: {
    canonical: "/javascript",
  },
};

export default function JavascriptTopicPage() {
  const category = CATEGORIES.javascript;
  const articles = getArticlesByCategory("javascript");

  return <TopicHubLayout category={category} articles={articles} />;
}
