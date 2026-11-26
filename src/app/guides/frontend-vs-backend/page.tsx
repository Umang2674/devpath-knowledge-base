import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArticleLayout from "@/components/article/ArticleLayout";
import { getGuideBySlug } from "@/lib/articles";

export const metadata: Metadata = {
  title: "Frontend vs Backend: Architecture, Boundaries & Data Flow",
  description:
    "A comprehensive comparison between frontend client architecture and backend server systems: responsibilities, tech stacks, protocols, and data exchange.",
  alternates: {
    canonical: "/guides/frontend-vs-backend",
  },
};

export default function FrontendVsBackendPage() {
  const guide = getGuideBySlug("frontend-vs-backend");
  if (!guide) notFound();

  return <ArticleLayout article={guide} isGuide={true} />;
}
