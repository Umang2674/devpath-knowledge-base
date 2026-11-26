import React from "react";
import Link from "next/link";
import { Compass, Network, ExternalLink, ShieldCheck } from "lucide-react";
import { PROJECT_METADATA } from "@/lib/constants";

export default function Footer() {
  return (
    <footer
      className="border-t border-zinc-800/80 bg-zinc-950 text-zinc-400"
      role="contentinfo"
    >
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Prototype & College Project Disclaimer Banner */}
        <div className="mb-10 rounded-xl border border-zinc-800 bg-zinc-900/60 p-4 sm:p-5">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-zinc-700 bg-zinc-800 text-zinc-200">
                <ShieldCheck className="h-4 w-4" />
              </span>
              <div>
                <p className="text-sm font-semibold text-zinc-200">
                  {PROJECT_METADATA.projectTitle}
                </p>
                <p className="text-xs text-zinc-400">
                  {PROJECT_METADATA.course} • Academic Research Prototype
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center rounded-full border border-zinc-700 bg-zinc-800 px-3 py-1 text-xs font-mono font-medium text-zinc-300">
                {PROJECT_METADATA.prototypeNotice}
              </span>
              <Link
                href="/seo-dashboard"
                className="inline-flex items-center gap-1 text-xs font-medium text-zinc-300 hover:text-white underline underline-offset-4"
              >
                Inspect graph audit &rarr;
              </Link>
            </div>
          </div>
        </div>

        {/* Multi-column Semantic Links Grid */}
        <div className="grid grid-cols-2 gap-8 md:grid-cols-5">
          {/* Brand info column */}
          <div className="col-span-2">
            <Link
              href="/"
              className="flex items-center gap-2.5 text-zinc-100"
              title="DevPath Knowledge Base Home"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-md border border-zinc-700 bg-zinc-900 text-white">
                <Compass className="h-4 w-4" />
              </div>
              <span className="text-base font-bold tracking-tight text-white">
                DevPath
              </span>
            </Link>
            <p className="mt-3 max-w-sm text-xs leading-relaxed text-zinc-400">
              An educational developer documentation knowledge base engineered as a demonstration platform for internal-link graph theory, PageRank equity redistribution, and click-depth flattening.
            </p>
            <div className="mt-4 flex items-center gap-2">
              <Link
                href="/seo-dashboard"
                className="inline-flex items-center gap-1.5 rounded-md border border-zinc-800 bg-zinc-900 px-3 py-1.5 text-xs text-zinc-300 transition hover:border-zinc-700 hover:bg-zinc-800 hover:text-white"
              >
                <Network className="h-3.5 w-3.5 text-zinc-400" />
                <span>SEO Graph Dashboard</span>
              </Link>
            </div>
          </div>

          {/* Topic Hubs */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-300 font-mono">
              Core Topics
            </h3>
            <ul className="mt-4 space-y-2.5 text-xs">
              <li>
                <Link
                  href="/html"
                  className="hover:text-white transition-colors"
                >
                  HTML Foundations
                </Link>
              </li>
              <li>
                <Link
                  href="/css"
                  className="hover:text-white transition-colors"
                >
                  CSS Architecture
                </Link>
              </li>
              <li>
                <Link
                  href="/javascript"
                  className="hover:text-white transition-colors"
                >
                  JavaScript & ES6+
                </Link>
              </li>
              <li>
                <Link
                  href="/backend"
                  className="hover:text-white transition-colors"
                >
                  Backend & REST APIs
                </Link>
              </li>
            </ul>
          </div>

          {/* Popular Tutorials */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-300 font-mono">
              Key Tutorials
            </h3>
            <ul className="mt-4 space-y-2.5 text-xs">
              <li>
                <Link
                  href="/html/elements-and-attributes"
                  className="hover:text-white transition-colors"
                >
                  Elements & Attributes
                </Link>
              </li>
              <li>
                <Link
                  href="/html/forms"
                  className="hover:text-white transition-colors"
                >
                  HTML Forms & Inputs
                </Link>
              </li>
              <li>
                <Link
                  href="/css/flexbox"
                  className="hover:text-white transition-colors"
                >
                  CSS Flexbox Layouts
                </Link>
              </li>
              <li>
                <Link
                  href="/css/responsive-design"
                  className="hover:text-white transition-colors"
                >
                  Responsive Design
                </Link>
              </li>
              <li>
                <Link
                  href="/javascript/functions"
                  className="hover:text-white transition-colors"
                >
                  Functions & Closures
                </Link>
              </li>
              <li>
                <Link
                  href="/backend/express-js"
                  className="hover:text-white transition-colors"
                >
                  Express.js Middleware
                </Link>
              </li>
            </ul>
          </div>

          {/* Learning Guides & SEO */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-300 font-mono">
              Guides & Research
            </h3>
            <ul className="mt-4 space-y-2.5 text-xs">
              <li>
                <Link
                  href="/guides/beginner-roadmap"
                  className="hover:text-white transition-colors"
                >
                  2026 Developer Roadmap
                </Link>
              </li>
              <li>
                <Link
                  href="/guides/frontend-vs-backend"
                  className="hover:text-white transition-colors"
                >
                  Frontend vs Backend
                </Link>
              </li>
              <li>
                <Link
                  href="/guides/technical-seo"
                  className="hover:text-white transition-colors"
                >
                  Technical SEO Framework
                </Link>
              </li>
              <li>
                <Link
                  href="/blog/internal-link-optimization-guide"
                  className="hover:text-white transition-colors"
                >
                  Internal Link SEO Article
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="hover:text-white transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/seo-dashboard"
                  className="text-zinc-200 font-medium hover:text-white transition-colors flex items-center gap-1"
                >
                  <span>Link Graph Audit</span>
                  <ExternalLink className="h-3 w-3" />
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between border-t border-zinc-900 pt-6 text-xs text-zinc-500">
          <p>
            &copy; {new Date().getFullYear()} DevPath Knowledge Base. College SEO Project Prototype.
          </p>
          <p className="mt-2 sm:mt-0 font-mono text-[11px] text-zinc-500">
            Internal-Link Graph G = (V, E) • Directed & Weighted Topology
          </p>
        </div>
      </div>
    </footer>
  );
}
