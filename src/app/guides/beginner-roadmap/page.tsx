import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArticleLayout from "@/components/article/ArticleLayout";
import { getGuideBySlug } from "@/lib/articles";

export const metadata: Metadata = {
  title: "The 2026 Beginner Web Developer Learning Roadmap",
  description:
    "A step-by-step sequential learning roadmap from HTML basics, modern CSS layouts, and JavaScript fundamentals to full-stack backend APIs and web deployment.",
  alternates: {
    canonical: "/guides/beginner-roadmap",
  },
};

export default function BeginnerRoadmapPage() {
  const guide = getGuideBySlug("beginner-roadmap");
  if (!guide) notFound();

  return <ArticleLayout article={guide} isGuide={true} />;
}
