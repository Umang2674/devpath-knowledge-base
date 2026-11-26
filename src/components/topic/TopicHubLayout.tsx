import React from "react";
import Link from "next/link";
import {
  Code2,
  Palette,
  FileCode,
  Server,
  ArrowRight,
  Clock,
  Layers,
  Network,
  BookOpen,
} from "lucide-react";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import { Category, Article } from "@/types";
import { CATEGORIES } from "@/lib/categories";
import { SEO_PAGE_NODES } from "@/lib/seo-graph-data";

interface TopicHubLayoutProps {
  category: Category;
  articles: Article[];
}

export default function TopicHubLayout({ category, articles }: TopicHubLayoutProps) {
  const iconMap: Record<string, React.ReactNode> = {
    Code2: <Code2 className="h-8 w-8 text-white" />,
    Palette: <Palette className="h-8 w-8 text-white" />,
    FileCode: <FileCode className="h-8 w-8 text-white" />,
    Server: <Server className="h-8 w-8 text-white" />,
  };

  const breadcrumbs = [
    { label: "Topics", href: "/" },
    { label: category.name, href: category.path, isCurrent: true },
  ];

  // Lookup node metrics from SEO graph
  const seoNode = SEO_PAGE_NODES.find((n) => n.path === category.path);

  // Other categories for cross-topic lateral navigation
  const otherCategories = Object.values(CATEGORIES).filter((c) => c.id !== category.id);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Breadcrumb Navigation */}
        <Breadcrumbs items={breadcrumbs} />

        {/* Topic Header Hero */}
        <header className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6 sm:p-10 mb-12">
          <div className="flex flex-col sm:flex-row sm:items-center gap-6">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-zinc-700 bg-zinc-800 shadow-md">
              {iconMap[category.iconName] || <Code2 className="h-8 w-8 text-white" />}
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="rounded bg-zinc-800 px-2 py-0.5 text-xs font-mono text-zinc-300">
                  Topic Hub Node
                </span>
                <span className="text-xs text-zinc-500 font-mono">
                  {articles.length} Comprehensive Tutorials
                </span>
              </div>
              <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
                {category.title}
              </h1>
              <p className="mt-3 text-sm sm:text-base text-zinc-300 max-w-3xl leading-relaxed">
                {category.longDescription}
              </p>
            </div>
          </div>

          {/* Telemetry Bar */}
          {seoNode && (
            <div className="mt-8 border-t border-zinc-800/80 pt-4 flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-zinc-400">
              <div className="flex items-center gap-4">
                <span>In-Degree: <strong className="text-white">{seoNode.inDegreeOptimized}</strong> links</span>
                <span>•</span>
                <span>Out-Degree: <strong className="text-white">{seoNode.outDegreeOptimized}</strong> links</span>
                <span>•</span>
                <span>Click Depth: <strong className="text-white">{seoNode.clickDepthOptimized}</strong> click</span>
                <span>•</span>
                <span>PageRank Est: <strong className="text-emerald-400">{seoNode.pageRankOptimized.toFixed(2)}</strong></span>
              </div>
              <Link
                href="/seo-dashboard"
                className="text-zinc-300 hover:text-white underline underline-offset-2 flex items-center gap-1 font-sans"
              >
                Inspect in Graph Dashboard &rarr;
              </Link>
            </div>
          )}
        </header>

        {/* Articles Grid in this topic */}
        <section aria-labelledby="topic-articles-heading" className="mb-16">
          <div className="flex items-center justify-between mb-6">
            <h2 id="topic-articles-heading" className="text-xl sm:text-2xl font-bold tracking-tight text-white">
              Curriculum Tutorials & Articles
            </h2>
            <span className="text-xs text-zinc-500 font-mono">
              Direct Internal Navigation
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {articles.map((article) => (
              <article
                key={article.id}
                className="group flex flex-col justify-between rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 transition-all duration-200 hover:-translate-y-1 hover:border-zinc-700 hover:bg-zinc-900 shadow-sm"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-md border border-zinc-800 bg-zinc-800/80 px-2 py-0.5 text-[11px] font-mono text-zinc-300">
                      {article.difficulty}
                    </span>
                    <span className="flex items-center gap-1 text-xs text-zinc-500 font-mono">
                      <Clock className="h-3 w-3" />
                      {article.readingTime}
                    </span>
                  </div>

                  <h3 className="mt-4 text-lg font-bold text-white group-hover:text-zinc-100 leading-snug">
                    <Link href={article.path} className="hover:underline">
                      {article.title}
                    </Link>
                  </h3>

                  <p className="mt-2 text-xs sm:text-sm text-zinc-400 leading-relaxed">
                    {article.metaDescription}
                  </p>

                  {/* Section Headings Preview */}
                  <div className="mt-4 rounded-xl border border-zinc-800/60 bg-zinc-950/50 p-3 text-xs">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 block mb-1.5">
                      Included Concepts:
                    </span>
                    <ul className="space-y-1 text-zinc-400">
                      {article.headings.slice(0, 3).map((h) => (
                        <li key={h.id} className="flex items-center gap-1.5 line-clamp-1">
                          <span className="h-1 w-1 rounded-full bg-zinc-600" />
                          <span>{h.title}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-zinc-800/80 flex items-center justify-between text-xs font-semibold text-zinc-300 group-hover:text-white">
                  <span>Start learning guide</span>
                  <Link
                    href={article.path}
                    className="flex items-center gap-1 text-white underline underline-offset-4"
                  >
                    Read Tutorial &rarr;
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Lateral Cross-Topic Links (Prevents Siloing) */}
        <section className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6 sm:p-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <span className="text-xs font-mono font-semibold uppercase tracking-wider text-zinc-500">
                Lateral Graph Bridges
              </span>
              <h3 className="text-lg font-bold text-white mt-0.5">
                Explore Neighboring Topics
              </h3>
            </div>
            <span className="text-xs text-zinc-500 font-mono hidden sm:inline">
              Prevents Knowledge Siloing
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {otherCategories.map((other) => (
              <Link
                key={other.id}
                href={other.path}
                className="group flex flex-col justify-between rounded-xl border border-zinc-800/80 bg-zinc-900 p-4 transition hover:border-zinc-700 hover:bg-zinc-850"
              >
                <div>
                  <h4 className="text-sm font-bold text-zinc-200 group-hover:text-white">
                    {other.name} Hub
                  </h4>
                  <p className="mt-1 text-xs text-zinc-400 line-clamp-2">
                    {other.shortDescription}
                  </p>
                </div>
                <div className="mt-3 flex items-center justify-between text-xs text-zinc-500 group-hover:text-zinc-300 font-mono">
                  <span>Explore &rarr;</span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
