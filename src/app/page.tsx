import React from "react";
import Link from "next/link";
import {
  Code2,
  Palette,
  FileCode,
  Server,
  ArrowRight,
  BookOpen,
  Compass,
  CheckCircle2,
  Network,
  Clock,
  Sparkles,
  Layers,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import HeroSearch from "@/components/home/HeroSearch";
import { CATEGORY_LIST } from "@/lib/categories";
import { ARTICLES, GUIDES } from "@/lib/articles";
import { PROJECT_METADATA } from "@/lib/constants";

export default function HomePage() {
  const iconMap: Record<string, React.ReactNode> = {
    Code2: <Code2 className="h-6 w-6 text-zinc-200" />,
    Palette: <Palette className="h-6 w-6 text-zinc-200" />,
    FileCode: <FileCode className="h-6 w-6 text-zinc-200" />,
    Server: <Server className="h-6 w-6 text-zinc-200" />,
  };

  // Popular tutorials specifically chosen to test depth-1 links
  const popularTutorials = [
    ARTICLES.find((a) => a.slug === "flexbox")!,
    ARTICLES.find((a) => a.slug === "functions")!,
    ARTICLES.find((a) => a.slug === "elements-and-attributes")!,
    ARTICLES.find((a) => a.slug === "express-js")!,
  ].filter(Boolean);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      {/* ==================== HERO SECTION ==================== */}
      <section className="relative overflow-hidden border-b border-zinc-800/80 pt-16 pb-20 sm:pt-24 sm:pb-28">
        {/* Subtle background glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[350px] bg-gradient-to-b from-zinc-800/20 to-transparent blur-3xl pointer-events-none" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          {/* Project Academic Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/90 px-3 py-1 text-xs text-zinc-300 backdrop-blur-md mb-6">
            <span className="flex h-2 w-2 rounded-full bg-emerald-400" />
            <span className="font-mono text-[11px] text-zinc-300">
              College SEO Project: Internal-Link Graph Optimization
            </span>
            <Link
              href="/seo-dashboard"
              className="text-zinc-200 hover:text-white underline underline-offset-2 flex items-center gap-1 font-semibold"
            >
              Live Audit &rarr;
            </Link>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white max-w-4xl mx-auto leading-tight">
            Your Path to Web Development
          </h1>

          {/* Subheading */}
          <p className="mt-5 text-base sm:text-xl text-zinc-400 max-w-2xl mx-auto leading-relaxed">
            A structured developer knowledge base engineered for clarity, accessibility, and high-performance search crawlability. Master HTML, modern CSS, JavaScript, and backend API architecture.
          </p>

          {/* Working Client-Side Search */}
          <HeroSearch />

          {/* Quick Filter Tags / Jumps */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2 text-xs text-zinc-400">
            <span className="font-mono text-[11px] text-zinc-400">Quick jumps:</span>
            <Link
              href="/html"
              className="rounded-full border border-zinc-800 bg-zinc-900/60 px-3 py-1 hover:border-zinc-700 hover:text-white transition"
            >
              HTML
            </Link>
            <Link
              href="/css/flexbox"
              className="rounded-full border border-zinc-800 bg-zinc-900/60 px-3 py-1 hover:border-zinc-700 hover:text-white transition"
            >
              Flexbox Layouts
            </Link>
            <Link
              href="/javascript/functions"
              className="rounded-full border border-zinc-800 bg-zinc-900/60 px-3 py-1 hover:border-zinc-700 hover:text-white transition"
            >
              JS Functions & Closures
            </Link>
            <Link
              href="/backend/express-js"
              className="rounded-full border border-zinc-800 bg-zinc-900/60 px-3 py-1 hover:border-zinc-700 hover:text-white transition"
            >
              Express Middleware
            </Link>
            <Link
              href="/guides/beginner-roadmap"
              className="rounded-full border border-zinc-700 bg-zinc-800 px-3 py-1 text-white hover:bg-zinc-700 transition font-medium"
            >
              2026 Roadmap
            </Link>
          </div>
        </div>
      </section>

      {/* ==================== FOUR TOPIC CARDS ==================== */}
      <section className="py-16 sm:py-20 border-b border-zinc-800/80 bg-zinc-950" aria-label="Topic Categories">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10">
            <div>
              <span className="text-xs font-mono font-semibold uppercase tracking-wider text-zinc-400">
                Core Curriculum Hubs
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mt-1">
                Explore by Domain
              </h2>
            </div>
            <p className="mt-2 sm:mt-0 text-xs text-zinc-400 font-mono">
              Hub nodes act as category routers distributing PageRank equity
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CATEGORY_LIST.map((category) => (
              <Link
                key={category.id}
                href={category.path}
                className="group relative flex flex-col justify-between rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6 transition-all duration-200 hover:-translate-y-1 hover:border-zinc-600 hover:bg-zinc-900 hover:shadow-xl"
              >
                <div>
                  {/* Category Icon */}
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-zinc-700 bg-zinc-800 group-hover:border-zinc-500 group-hover:bg-zinc-750 transition">
                    {iconMap[category.iconName] || <Code2 className="h-6 w-6 text-zinc-200" />}
                  </div>

                  {/* Title & Short Description */}
                  <h3 className="mt-5 text-lg font-bold text-white group-hover:text-zinc-100 flex items-center justify-between">
                    <span>{category.name}</span>
                    <ArrowRight className="h-4 w-4 text-zinc-500 opacity-0 -translate-x-2 transition-all group-hover:opacity-100 group-hover:translate-x-0" />
                  </h3>

                  <p className="mt-2 text-xs text-zinc-400 leading-relaxed">
                    {category.shortDescription}
                  </p>
                </div>

                {/* Card Footer */}
                <div className="mt-6 border-t border-zinc-800/80 pt-4 flex items-center justify-between text-xs text-zinc-400 font-mono">
                  <span>Explore Hub</span>
                  <span className="text-zinc-300 font-semibold group-hover:text-white">
                    2 Detailed Guides &rarr;
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== POPULAR TUTORIALS & ROADMAP ==================== */}
      <section className="py-16 sm:py-20 border-b border-zinc-800/80 bg-zinc-900/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left 8 Cols: Popular Tutorials */}
            <div className="lg:col-span-8">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <span className="text-xs font-mono font-semibold uppercase tracking-wider text-zinc-400">
                    High-Frequency Tutorials
                  </span>
                  <h2 className="text-2xl font-bold tracking-tight text-white mt-1">
                    Popular Guides
                  </h2>
                </div>
                <span className="text-xs font-mono text-zinc-400 hidden sm:inline">
                  Click Depth = 1 Direct Routing
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {popularTutorials.map((tut) => (
                  <Link
                    key={tut.id}
                    href={tut.path}
                    className="group flex flex-col justify-between rounded-xl border border-zinc-800 bg-zinc-900/70 p-5 transition hover:border-zinc-700 hover:bg-zinc-850"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="rounded bg-zinc-800 px-2 py-0.5 text-[10px] font-mono text-zinc-300">
                          {tut.categoryName}
                        </span>
                        <span className="text-[11px] font-mono text-zinc-400 flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {tut.readingTime}
                        </span>
                      </div>
                      <h3 className="mt-3 text-sm sm:text-base font-semibold text-zinc-100 group-hover:text-white line-clamp-2 leading-snug">
                        {tut.title}
                      </h3>
                      <p className="mt-2 text-xs text-zinc-400 line-clamp-2 leading-relaxed">
                        {tut.metaDescription}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-zinc-800/60 flex items-center justify-between text-xs font-medium text-zinc-300 group-hover:text-white">
                      <span>Read tutorial</span>
                      <ArrowRight className="h-3.5 w-3.5 text-zinc-400 group-hover:text-white transition-transform group-hover:translate-x-1" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Right 4 Cols: Roadmap Feature Card */}
            <div className="lg:col-span-4 rounded-2xl border border-zinc-700 bg-zinc-900 p-6 flex flex-col justify-between shadow-lg">
              <div>
                <div className="flex items-center justify-between">
                  <span className="rounded-full border border-zinc-600 bg-zinc-800 px-3 py-1 text-xs font-mono font-medium text-zinc-200">
                    2026 Developer Track
                  </span>
                  <Compass className="h-5 w-5 text-zinc-300" />
                </div>
                <h3 className="mt-4 text-xl font-bold text-white tracking-tight leading-snug">
                  Beginner Learning Roadmap
                </h3>
                <p className="mt-2 text-xs text-zinc-400 leading-relaxed">
                  Confused about where to begin? Follow our step-by-step curriculum progressing from HTML document semantics and CSS layouts up to full-stack Express REST APIs.
                </p>

                {/* Progression steps */}
                <ul className="mt-6 space-y-3 text-xs">
                  <li className="flex items-center gap-2.5 text-zinc-300">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-zinc-800 text-[10px] font-mono font-bold text-white border border-zinc-700">
                      1
                    </span>
                    <span>HTML5 Semantics & Accessibility</span>
                  </li>
                  <li className="flex items-center gap-2.5 text-zinc-300">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-zinc-800 text-[10px] font-mono font-bold text-white border border-zinc-700">
                      2
                    </span>
                    <span>CSS Flexbox & Responsive Layouts</span>
                  </li>
                  <li className="flex items-center gap-2.5 text-zinc-300">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-zinc-800 text-[10px] font-mono font-bold text-white border border-zinc-700">
                      3
                    </span>
                    <span>JavaScript ES6+ & DOM Events</span>
                  </li>
                  <li className="flex items-center gap-2.5 text-zinc-300">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-zinc-800 text-[10px] font-mono font-bold text-white border border-zinc-700">
                      4
                    </span>
                    <span>Node.js, Express & REST APIs</span>
                  </li>
                </ul>
              </div>

              <div className="mt-8">
                <Link
                  href="/guides/beginner-roadmap"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs font-bold text-zinc-950 transition hover:bg-zinc-200 shadow-md"
                >
                  <span>Start Learning Roadmap</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== FEATURED ARTICLES & GUIDES ==================== */}
      <section className="py-16 sm:py-20 border-b border-zinc-800/80 bg-zinc-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10">
            <div>
              <span className="text-xs font-mono font-semibold uppercase tracking-wider text-zinc-400">
                Foundational Knowledge
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mt-1">
                Featured Documentation
              </h2>
            </div>
            <p className="mt-2 sm:mt-0 text-xs text-zinc-400 font-mono">
              All routes are interconnected via contextual internal links
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Guide: Frontend vs Backend */}
            <Link
              href="/guides/frontend-vs-backend"
              className="group flex flex-col justify-between rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6 transition hover:border-zinc-700 hover:bg-zinc-900"
            >
              <div>
                <span className="rounded bg-zinc-800 px-2 py-0.5 text-[10px] font-mono text-zinc-300">
                  System Architecture
                </span>
                <h3 className="mt-3 text-base font-bold text-zinc-100 group-hover:text-white">
                  Frontend vs. Backend Systems
                </h3>
                <p className="mt-2 text-xs text-zinc-400 leading-relaxed">
                  An architectural breakdown of client vs server responsibilities, execution environments, HTTP protocols, and security models.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-zinc-800/80 flex items-center justify-between text-xs text-zinc-400">
                <span>10 min read</span>
                <span className="font-semibold text-zinc-300 group-hover:text-white">
                  Explore guide &rarr;
                </span>
              </div>
            </Link>

            {/* Guide: Technical SEO & Link Graph */}
            <Link
              href="/guides/technical-seo"
              className="group flex flex-col justify-between rounded-2xl border border-zinc-700 bg-zinc-900 p-6 transition hover:border-zinc-500 hover:bg-zinc-850"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="rounded bg-zinc-800 px-2 py-0.5 text-[10px] font-mono text-zinc-200 font-semibold">
                    College Project Thesis
                  </span>
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                </div>
                <h3 className="mt-3 text-base font-bold text-white group-hover:text-zinc-100">
                  Technical SEO & Link Graph Optimization
                </h3>
                <p className="mt-2 text-xs text-zinc-400 leading-relaxed">
                  Academic principles of directed link graphs G = (V, E), PageRank simulation, crawl budget optimization, and orphan resolution.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-zinc-800/80 flex items-center justify-between text-xs text-zinc-400">
                <span>13 min read</span>
                <span className="font-semibold text-white group-hover:underline">
                  Read research guide &rarr;
                </span>
              </div>
            </Link>

            {/* Tool: SEO Analysis Dashboard */}
            <Link
              href="/seo-dashboard"
              className="group flex flex-col justify-between rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6 transition hover:border-zinc-700 hover:bg-zinc-900"
            >
              <div>
                <span className="rounded bg-zinc-800 px-2 py-0.5 text-[10px] font-mono text-zinc-300">
                  Interactive Evaluation Tool
                </span>
                <h3 className="mt-3 text-base font-bold text-zinc-100 group-hover:text-white flex items-center gap-2">
                  <Network className="h-4 w-4 text-zinc-300" />
                  SEO Analysis Dashboard
                </h3>
                <p className="mt-2 text-xs text-zinc-400 leading-relaxed">
                  Interactive directed graph visualizer, PageRank table, baseline vs optimized metrics, and audit change logs.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-zinc-800/80 flex items-center justify-between text-xs text-zinc-400">
                <span className="font-mono text-emerald-400">0 Orphans</span>
                <span className="font-semibold text-zinc-300 group-hover:text-white">
                  Launch dashboard &rarr;
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* ==================== PROJECT FOOTNOTE / BANNER ==================== */}
      <section className="py-12 bg-zinc-900/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="max-w-2xl">
              <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-400">
                Academic Project Context
              </span>
              <h3 className="text-xl font-bold text-white mt-1">
                “Internal-Link Graph Optimization for a Knowledge Base”
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-zinc-400 leading-relaxed">
                Engineered for university SEO evaluation. This platform demonstrates how intentional link graph architecture prevents crawl traps, flattens click hierarchy, and enhances search visibility without external backlinks.
              </p>
            </div>
            <Link
              href="/seo-dashboard"
              className="shrink-0 rounded-xl bg-white px-5 py-3 text-xs font-bold text-zinc-950 transition hover:bg-zinc-200 shadow-md flex items-center gap-2"
            >
              <Network className="h-4 w-4" />
              <span>Inspect Link Graph Audit</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
