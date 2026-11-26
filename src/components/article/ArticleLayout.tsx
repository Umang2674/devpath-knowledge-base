import React from "react";
import Link from "next/link";
import {
  Clock,
  Calendar,
  Layers,
  ChevronLeft,
  ChevronRight,
  Network,
  Share2,
  CheckCircle2,
  Info,
  AlertTriangle,
  Lightbulb,
  FileCode,
  Tag,
} from "lucide-react";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import TableOfContents from "@/components/article/TableOfContents";
import { Article, Guide } from "@/types";
import { getRelatedArticles, ARTICLES } from "@/lib/articles";
import { SEO_PAGE_NODES } from "@/lib/seo-graph-data";

interface ArticleLayoutProps {
  article: Article | Guide;
  isGuide?: boolean;
}

export default function ArticleLayout({ article, isGuide = false }: ArticleLayoutProps) {
  // Breadcrumb items
  const breadcrumbItems = isGuide
    ? [
        { label: "Guides", href: "/guides/beginner-roadmap" },
        { label: article.title, href: article.path, isCurrent: true },
      ]
    : [
        { label: article.categoryName, href: `/${article.category}` },
        { label: article.title, href: article.path, isCurrent: true },
      ];

  // Lookup node metrics from SEO graph data
  const seoNode = SEO_PAGE_NODES.find((n) => n.path === article.path);

  // Lookup related articles
  const relatedArticles = getRelatedArticles(article.relatedSlugs);

  // Prev / Next article objects
  const prevArticle = article.prevSlug
    ? ARTICLES.find((a) => a.slug === article.prevSlug)
    : undefined;
  const nextArticle = article.nextSlug
    ? ARTICLES.find((a) => a.slug === article.nextSlug)
    : undefined;

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Navigational Breadcrumbs */}
        <Breadcrumbs items={breadcrumbItems} />

        {/* Main Grid: Content + Sticky TOC */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Article Main Body (lg:col-span-8 or 9) */}
          <article className="lg:col-span-8 xl:col-span-9 max-w-4xl">
            {/* Header */}
            <header className="border-b border-zinc-800 pb-8">
              {/* Category, Difficulty & Time Badges */}
              <div className="flex flex-wrap items-center gap-2 mb-4">
                <Link
                  href={isGuide ? "/guides/beginner-roadmap" : `/${article.category}`}
                  className="rounded-md border border-zinc-700 bg-zinc-900 px-2.5 py-1 text-xs font-medium text-zinc-200 transition hover:bg-zinc-800 hover:text-white"
                >
                  {article.categoryName}
                </Link>
                <span className="rounded-md border border-zinc-800 bg-zinc-900/60 px-2.5 py-1 text-xs font-mono text-zinc-400">
                  {article.difficulty}
                </span>
                <span className="flex items-center gap-1 text-xs text-zinc-500 font-mono">
                  <Clock className="h-3 w-3" />
                  {article.readingTime}
                </span>
                <span className="flex items-center gap-1 text-xs text-zinc-500 font-mono">
                  <Calendar className="h-3 w-3" />
                  Updated {article.lastUpdated}
                </span>
              </div>

              {/* Title (H1) */}
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-white leading-tight">
                {article.title}
              </h1>

              {/* Lead Intro Paragraph */}
              <p className="mt-4 text-base sm:text-lg text-zinc-300 leading-relaxed">
                {article.intro}
              </p>

              {/* SEO Graph Status Widget */}
              {seoNode && (
                <div className="mt-6 rounded-xl border border-zinc-800 bg-zinc-900/60 p-3.5 sm:p-4 text-xs">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-800/80 pb-2.5 mb-2.5">
                    <div className="flex items-center gap-2">
                      <Network className="h-4 w-4 text-zinc-400" />
                      <span className="font-semibold text-zinc-200 font-mono">
                        Internal-Link Graph Telemetry
                      </span>
                      <span className="rounded bg-zinc-800 px-1.5 py-0.5 text-[10px] text-zinc-400 font-mono">
                        Node: {seoNode.id}
                      </span>
                    </div>
                    <Link
                      href="/seo-dashboard"
                      className="text-zinc-400 hover:text-white transition flex items-center gap-1 font-mono text-[11px]"
                    >
                      View Full Topology &rarr;
                    </Link>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] font-mono">
                    <div className="rounded bg-zinc-950/60 p-2 border border-zinc-800/50">
                      <span className="text-zinc-500 block">In-Degree:</span>
                      <span className="text-zinc-200 font-bold">
                        {seoNode.inDegreeOptimized} links
                      </span>{" "}
                      <span className="text-emerald-400 text-[10px]">
                        (was {seoNode.inDegreeBaseline})
                      </span>
                    </div>
                    <div className="rounded bg-zinc-950/60 p-2 border border-zinc-800/50">
                      <span className="text-zinc-500 block">Out-Degree:</span>
                      <span className="text-zinc-200 font-bold">
                        {seoNode.outDegreeOptimized} links
                      </span>
                    </div>
                    <div className="rounded bg-zinc-950/60 p-2 border border-zinc-800/50">
                      <span className="text-zinc-500 block">Click Depth:</span>
                      <span className="text-zinc-200 font-bold">
                        {seoNode.clickDepthOptimized} clicks
                      </span>{" "}
                      <span className="text-zinc-400 text-[10px]">
                        (baseline {seoNode.clickDepthBaseline === 99 ? "orphan" : seoNode.clickDepthBaseline})
                      </span>
                    </div>
                    <div className="rounded bg-zinc-950/60 p-2 border border-zinc-800/50">
                      <span className="text-zinc-500 block">PageRank Est:</span>
                      <span className="text-zinc-200 font-bold">
                        {seoNode.pageRankOptimized.toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </header>

            {/* Mobile TOC insertion */}
            <div className="mt-8 lg:hidden">
              <TableOfContents headings={article.headings} />
            </div>

            {/* Content Sections */}
            <main className="mt-8 space-y-12">
              {article.sections.map((section) => (
                <section
                  key={section.id}
                  id={section.id}
                  className="scroll-mt-24 space-y-4"
                >
                  <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white border-b border-zinc-800/60 pb-2">
                    {section.title}
                  </h2>

                  {/* Paragraphs */}
                  {section.paragraphs.map((p, idx) => (
                    <p
                      key={idx}
                      className="text-sm sm:text-base text-zinc-300 leading-relaxed"
                    >
                      {p}
                    </p>
                  ))}

                  {/* Callout box */}
                  {section.callout && (
                    <div
                      className={`my-5 rounded-xl border p-4 text-xs sm:text-sm leading-relaxed ${
                        section.callout.type === "important"
                          ? "border-amber-900/50 bg-amber-950/20 text-amber-200"
                          : section.callout.type === "warning"
                          ? "border-red-900/50 bg-red-950/20 text-red-200"
                          : section.callout.type === "tip"
                          ? "border-emerald-900/50 bg-emerald-950/20 text-emerald-200"
                          : "border-zinc-700 bg-zinc-900/50 text-zinc-300"
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        {section.callout.type === "important" && (
                          <AlertTriangle className="h-5 w-5 text-amber-400 shrink-0 mt-0.5" />
                        )}
                        {section.callout.type === "warning" && (
                          <AlertTriangle className="h-5 w-5 text-red-400 shrink-0 mt-0.5" />
                        )}
                        {section.callout.type === "tip" && (
                          <Lightbulb className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
                        )}
                        {section.callout.type === "note" && (
                          <Info className="h-5 w-5 text-zinc-400 shrink-0 mt-0.5" />
                        )}
                        <div>
                          {section.callout.title && (
                            <p className="font-semibold text-white mb-1">
                              {section.callout.title}
                            </p>
                          )}
                          <p>{section.callout.text}</p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Code Snippet */}
                  {section.code && (
                    <div className="my-5 overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900">
                      {section.code.filename && (
                        <div className="flex items-center justify-between border-b border-zinc-800 bg-zinc-950 px-4 py-2 text-xs font-mono text-zinc-400">
                          <span className="flex items-center gap-1.5 text-zinc-300">
                            <FileCode className="h-3.5 w-3.5 text-zinc-500" />
                            {section.code.filename}
                          </span>
                          <span className="uppercase text-[10px] text-zinc-500">
                            {section.code.language}
                          </span>
                        </div>
                      )}
                      <pre className="p-4 text-xs sm:text-sm font-mono text-zinc-200 overflow-x-auto leading-relaxed">
                        <code>{section.code.code}</code>
                      </pre>
                      {section.code.caption && (
                        <div className="border-t border-zinc-800/80 bg-zinc-950/60 px-4 py-2 text-[11px] text-zinc-400">
                          {section.code.caption}
                        </div>
                      )}
                    </div>
                  )}

                  {/* Comparison Table */}
                  {section.table && (
                    <div className="my-5 overflow-x-auto rounded-xl border border-zinc-800">
                      <table className="w-full text-left text-xs sm:text-sm">
                        <thead className="border-b border-zinc-800 bg-zinc-900/80 font-mono text-xs uppercase text-zinc-400">
                          <tr>
                            {section.table.headers.map((h, i) => (
                              <th key={i} className="px-4 py-3 font-semibold">
                                {h}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-zinc-800/60 bg-zinc-900/30">
                          {section.table.rows.map((row, rIdx) => (
                            <tr key={rIdx} className="hover:bg-zinc-800/30">
                              {row.map((cell, cIdx) => (
                                <td
                                  key={cIdx}
                                  className={`px-4 py-3 text-zinc-300 ${
                                    cIdx === 0
                                      ? "font-mono font-medium text-zinc-100"
                                      : ""
                                  }`}
                                >
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </section>
              ))}
            </main>

            {/* Tags list */}
            {article.tags && article.tags.length > 0 && (
              <div className="mt-12 flex flex-wrap items-center gap-2 border-t border-zinc-800 pt-6">
                <span className="text-xs font-mono text-zinc-500 flex items-center gap-1 mr-1">
                  <Tag className="h-3 w-3" /> Tags:
                </span>
                {article.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-zinc-800 bg-zinc-900 px-2.5 py-1 text-xs font-medium text-zinc-300"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}

            {/* Previous & Next Navigation */}
            <nav
              aria-label="Previous and Next Articles"
              className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-zinc-800 pt-8"
            >
              {prevArticle ? (
                <Link
                  href={prevArticle.path}
                  className="group flex flex-col rounded-xl border border-zinc-800 bg-zinc-900/50 p-4 transition hover:border-zinc-700 hover:bg-zinc-900 text-left"
                >
                  <span className="flex items-center gap-1 text-xs font-mono text-zinc-400 group-hover:text-zinc-300">
                    <ChevronLeft className="h-3.5 w-3.5" /> Previous Tutorial
                  </span>
                  <span className="mt-1 font-semibold text-sm text-zinc-200 group-hover:text-white line-clamp-1">
                    {prevArticle.title}
                  </span>
                </Link>
              ) : (
                <div />
              )}

              {nextArticle ? (
                <Link
                  href={nextArticle.path}
                  className="group flex flex-col rounded-xl border border-zinc-800 bg-zinc-900/50 p-4 transition hover:border-zinc-700 hover:bg-zinc-900 text-right sm:items-end"
                >
                  <span className="flex items-center gap-1 text-xs font-mono text-zinc-400 group-hover:text-zinc-300">
                    Next Tutorial <ChevronRight className="h-3.5 w-3.5" />
                  </span>
                  <span className="mt-1 font-semibold text-sm text-zinc-200 group-hover:text-white line-clamp-1">
                    {nextArticle.title}
                  </span>
                </Link>
              ) : (
                <div />
              )}
            </nav>

            {/* Related Articles Section (Strategic Graph Links) */}
            {relatedArticles.length > 0 && (
              <section className="mt-12 rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-base font-bold text-white flex items-center gap-2">
                    <Layers className="h-4 w-4 text-zinc-400" />
                    Related Tutorials & Conceptual Bridges
                  </h3>
                  <span className="text-[11px] font-mono text-zinc-500">
                    Contextual Graph Links
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {relatedArticles.map((rel) => (
                    <Link
                      key={rel.id}
                      href={rel.path}
                      className="group flex flex-col justify-between rounded-xl border border-zinc-800/80 bg-zinc-900 p-4 transition hover:border-zinc-700 hover:bg-zinc-850"
                    >
                      <div>
                        <span className="rounded bg-zinc-800 px-2 py-0.5 text-[10px] font-mono text-zinc-400">
                          {rel.categoryName}
                        </span>
                        <h4 className="mt-2 text-xs font-semibold text-zinc-200 group-hover:text-white line-clamp-2 leading-snug">
                          {rel.title}
                        </h4>
                      </div>
                      <div className="mt-4 flex items-center justify-between text-[11px] text-zinc-500">
                        <span>{rel.readingTime}</span>
                        <span className="text-zinc-400 group-hover:text-white flex items-center gap-1 font-medium">
                          Read &rarr;
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              </section>
            )}
          </article>

          {/* Desktop Sticky Table of Contents Sidebar */}
          <aside className="hidden lg:block lg:col-span-4 xl:col-span-3">
            <TableOfContents headings={article.headings} />
          </aside>
        </div>
      </div>
    </div>
  );
}
