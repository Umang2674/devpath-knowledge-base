import type { Metadata } from "next";
import TopicHubLayout from "@/components/topic/TopicHubLayout";
import { CATEGORIES } from "@/lib/categories";
import { getArticlesByCategory } from "@/lib/articles";

export const metadata: Metadata = {
  title: "CSS Architecture & Modern Layouts",
  description:
    "Master CSS Flexbox, mobile-first responsive design, media queries, and fluid typography for modern responsive web development.",
  alternates: {
    canonical: "/css",
  },
};

export default function CssTopicPage() {
  const category = CATEGORIES.css;
  const articles = getArticlesByCategory("css");

  return <TopicHubLayout category={category} articles={articles} />;
}
