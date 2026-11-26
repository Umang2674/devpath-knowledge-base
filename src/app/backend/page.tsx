import type { Metadata } from "next";
import TopicHubLayout from "@/components/topic/TopicHubLayout";
import { CATEGORIES } from "@/lib/categories";
import { getArticlesByCategory } from "@/lib/articles";

export const metadata: Metadata = {
  title: "Backend Development & RESTful APIs",
  description:
    "Master server-side architectures, Express.js middleware chains, HTTP routing, status codes, and REST API conventions.",
  alternates: {
    canonical: "/backend",
  },
};

export default function BackendTopicPage() {
  const category = CATEGORIES.backend;
  const articles = getArticlesByCategory("backend");

  return <TopicHubLayout category={category} articles={articles} />;
}
