import type { Metadata } from "next";
import Link from "next/link";
import {
  Network,
  ShieldAlert,
  Info,
  CheckCircle2,
  ExternalLink,
  Layers,
  FileCode2,
} from "lucide-react";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import SeoMetricsCards from "@/components/dashboard/SeoMetricsCards";
import GraphVisualizer from "@/components/dashboard/GraphVisualizer";
import MetricsComparisonChart from "@/components/dashboard/MetricsComparisonChart";
import AnchorQualityChart from "@/components/dashboard/AnchorQualityChart";
import PageAuditTable from "@/components/dashboard/PageAuditTable";
import FindingsSection from "@/components/dashboard/FindingsSection";
import ChangeLogList from "@/components/dashboard/ChangeLogList";
import { PROJECT_METADATA } from "@/lib/constants";

export const metadata: Metadata = {
  title: "SEO Analysis Dashboard & Link Graph Audit",
  description:
    "Interactive SEO directed link graph visualizer, PageRank equity simulation, click depth reduction analysis, and internal link change log.",
  alternates: {
    canonical: "/seo-dashboard",
  },
};

export default function SeoDashboardPage() {
  const breadcrumbs = [
    { label: "Dashboard", href: "/seo-dashboard", isCurrent: true },
  ];

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-10">
        {/* Breadcrumb Navigation */}
        <Breadcrumbs items={breadcrumbs} />

        {/* Dashboard Title & Academic Header */}
        <header className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 sm:p-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="rounded-full border border-zinc-700 bg-zinc-800 px-3 py-0.5 text-xs font-mono font-medium text-zinc-200">
                  Academic Project Evaluation Suite
                </span>
                <span className="rounded-full border border-amber-800/80 bg-amber-950/40 px-3 py-0.5 text-xs font-mono font-semibold text-amber-300">
                  {PROJECT_METADATA.prototypeNotice}
                </span>
              </div>
              <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
                Internal-Link Graph SEO Dashboard
              </h1>
              <p className="mt-2 text-sm sm:text-base text-zinc-300 max-w-3xl leading-relaxed">
                Evaluating crawl efficiency, crawl-budget conservation, click-depth distribution, and PageRank equity reallocation through directed graph modeling.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-start lg:items-center gap-3">
              <Link
                href="/guides/technical-seo"
                className="rounded-xl border border-zinc-700 bg-zinc-800 px-4 py-2.5 text-xs font-semibold text-white hover:bg-zinc-750 transition flex items-center gap-2 shadow-sm"
              >
                <span>Read Research Thesis</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* Mandatory Prototype Scope Disclaimer */}
          <div className="mt-6 rounded-xl border border-zinc-800 bg-zinc-950/80 p-4 text-xs text-zinc-400 leading-relaxed flex items-start gap-3">
            <Info className="h-5 w-5 text-zinc-400 shrink-0 mt-0.5" />
            <div>
              <strong className="text-zinc-200 font-semibold block mb-0.5">
                Evaluation Methodology Notice:
              </strong>
              This dashboard visualizes illustrative simulated metrics and directed graph calculations G = (V, E) corresponding to this knowledge base codebase. The baseline dataset represents the unoptimized legacy architecture (prior to hub linking and cross-linking), while the optimized dataset represents the current live navigation graph. No external live crawler or third-party web scraper is required.
            </div>
          </div>
        </header>

        {/* 1. Metric Cards: Total Pages, Internal Links, Avg Click Depth, Orphan Pages */}
        <section aria-labelledby="metrics-summary-heading">
          <h2 id="metrics-summary-heading" className="sr-only">
            Core SEO Metrics Overview
          </h2>
          <SeoMetricsCards />
        </section>

        {/* 2. Interactive Directed Graph Visualizer */}
        <section aria-labelledby="graph-visualizer-heading">
          <GraphVisualizer />
        </section>

        {/* 3. Baseline vs. Optimized Charts */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          <MetricsComparisonChart />
          <AnchorQualityChart />
        </section>

        {/* 4. Page-Level Audit Table */}
        <section aria-labelledby="page-table-heading">
          <PageAuditTable />
        </section>

        {/* 5. Key Findings & Change Log */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          <FindingsSection />
          <ChangeLogList />
        </section>
      </div>
    </div>
  );
}
