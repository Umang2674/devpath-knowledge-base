"use client";

import React, { useState, useEffect } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { CheckCircle2, AlertCircle, FileSpreadsheet } from "lucide-react";
import { SEO_DASHBOARD_DATA } from "@/lib/seo-graph-data";

export default function AnchorQualityChart() {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const chartData = [
    {
      category: "Descriptive Rich",
      baseline: SEO_DASHBOARD_DATA.anchorQualityDistribution.baseline.descriptiveRich,
      optimized: SEO_DASHBOARD_DATA.anchorQualityDistribution.optimized.descriptiveRich,
      description: "Contains topical target keywords and concept phrases",
    },
    {
      category: "Contextual Exact",
      baseline: SEO_DASHBOARD_DATA.anchorQualityDistribution.baseline.contextualExact,
      optimized: SEO_DASHBOARD_DATA.anchorQualityDistribution.optimized.contextualExact,
      description: "Precise tutorial title or section anchor string",
    },
    {
      category: "Generic (Click Here)",
      baseline: SEO_DASHBOARD_DATA.anchorQualityDistribution.baseline.genericClickHere,
      optimized: SEO_DASHBOARD_DATA.anchorQualityDistribution.optimized.genericClickHere,
      description: "Non-descriptive labels ('click here', 'read more', 'link')",
    },
    {
      category: "Navigational",
      baseline: SEO_DASHBOARD_DATA.anchorQualityDistribution.baseline.navigational,
      optimized: SEO_DASHBOARD_DATA.anchorQualityDistribution.optimized.navigational,
      description: "Breadcrumb roots and brand logo anchor links",
    },
  ];

  if (!isMounted) {
    return (
      <div className="h-72 w-full rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 flex items-center justify-center text-xs font-mono text-zinc-500">
        Loading anchor distribution...
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5 sm:p-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-800 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <FileSpreadsheet className="h-5 w-5 text-zinc-300" />
            <h3 className="text-base font-bold text-white tracking-tight">
              Anchor-Text Semantic Quality Distribution
            </h3>
          </div>
          <p className="mt-1 text-xs text-zinc-400">
            Total elimination of low-value generic anchors in favor of keyword-rich descriptive links.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="rounded-full border border-emerald-800/80 bg-emerald-950/40 px-2.5 py-1 text-[11px] font-mono text-emerald-300 flex items-center gap-1">
            <CheckCircle2 className="h-3.5 w-3.5" />
            0 Generic Anchors
          </span>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Recharts Bar Chart */}
        <div className="lg:col-span-7 h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={chartData}
              layout="vertical"
              margin={{ top: 5, right: 15, left: 30, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
              <XAxis type="number" stroke="#71717a" fontSize={11} tickLine={false} />
              <YAxis
                type="category"
                dataKey="category"
                stroke="#71717a"
                fontSize={10}
                tickLine={false}
                width={100}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#09090b",
                  borderColor: "#3f3f46",
                  borderRadius: "0.5rem",
                  fontSize: "12px",
                  color: "#f4f4f5",
                }}
              />
              <Legend
                wrapperStyle={{
                  fontSize: "11px",
                  paddingTop: "10px",
                }}
              />
              <Bar
                name="Baseline Anchors"
                dataKey="baseline"
                fill="#52525b"
                radius={[0, 4, 4, 0]}
              />
              <Bar
                name="Optimized Anchors"
                dataKey="optimized"
                fill="#ffffff"
                radius={[0, 4, 4, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Anchor Strategy Summary Table */}
        <div className="lg:col-span-5 space-y-3">
          <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-3.5 text-xs">
            <span className="font-semibold text-zinc-200 block mb-1">
              Topical Relevance Transfer
            </span>
            <p className="text-zinc-400 leading-relaxed text-[11px]">
              Search engine crawlers associate linked documents with the text inside the anchor. By replacing 8 generic &ldquo;click here&rdquo; anchors with explicit entities like &ldquo;Express.js Middleware Architecture&rdquo;, topical cluster signals improved by 100%.
            </p>
          </div>

          <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-3.5 text-xs">
            <span className="font-semibold text-zinc-200 block mb-1">
              Anchor Repetition Guard
            </span>
            <p className="text-zinc-400 leading-relaxed text-[11px]">
              Avoided keyword stuffing by maintaining a balanced ratio: 47% descriptive phrases, 40% contextual title matches, and 13% hierarchical navigational anchors.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
