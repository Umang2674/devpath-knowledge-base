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
import { BarChart3, TrendingDown } from "lucide-react";

const CLICK_DEPTH_DATA = [
  { name: "Depth 0 (Root)", baseline: 1, optimized: 1 },
  { name: "Depth 1 (1 Click)", baseline: 5, optimized: 7 },
  { name: "Depth 2 (2 Clicks)", baseline: 5, optimized: 9 },
  { name: "Depth 3 (3 Clicks)", baseline: 4, optimized: 0 },
  { name: "Orphans (Unreachable)", baseline: 2, optimized: 0 },
];

const PAGERANK_DATA = [
  { page: "Home", baseline: 0.92, optimized: 0.95 },
  { page: "HTML Hub", baseline: 0.44, optimized: 0.68 },
  { page: "CSS Hub", baseline: 0.46, optimized: 0.71 },
  { page: "JS Hub", baseline: 0.45, optimized: 0.7 },
  { page: "Backend Hub", baseline: 0.38, optimized: 0.66 },
  { page: "Flexbox", baseline: 0.32, optimized: 0.59 },
  { page: "JS Functions", baseline: 0.35, optimized: 0.58 },
  { page: "Express.js", baseline: 0.29, optimized: 0.53 },
  { page: "HTML Forms", baseline: 0.05, optimized: 0.51 },
  { page: "REST API", baseline: 0.04, optimized: 0.52 },
];

export default function MetricsComparisonChart() {
  const [isMounted, setIsMounted] = useState(false);
  const [activeTab, setActiveTab] = useState<"depth" | "pagerank">("depth");

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return (
      <div className="h-80 w-full rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 flex items-center justify-center text-xs font-mono text-zinc-500">
        Loading comparative analytics chart...
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5 sm:p-6">
      {/* Chart Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-800 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5 text-zinc-300" />
            <h3 className="text-base font-bold text-white tracking-tight">
              Baseline vs. Optimized Topology Distribution
            </h3>
          </div>
          <p className="mt-1 text-xs text-zinc-400">
            Comparing crawl depth hierarchy and estimated PageRank authority flow.
          </p>
        </div>

        {/* Tab switch */}
        <div className="flex rounded-lg border border-zinc-700 bg-zinc-950 p-0.5 text-xs font-medium self-start sm:self-auto">
          <button
            onClick={() => setActiveTab("depth")}
            className={`rounded-md px-3 py-1.5 transition ${
              activeTab === "depth"
                ? "bg-zinc-800 text-white font-semibold shadow-sm"
                : "text-zinc-400 hover:text-zinc-200"
            }`}
          >
            Click Depth Distribution
          </button>
          <button
            onClick={() => setActiveTab("pagerank")}
            className={`rounded-md px-3 py-1.5 transition ${
              activeTab === "pagerank"
                ? "bg-zinc-800 text-white font-semibold shadow-sm"
                : "text-zinc-400 hover:text-zinc-200"
            }`}
          >
            PageRank Equity Flow
          </button>
        </div>
      </div>

      {/* Chart Container */}
      <div className="mt-6 h-72 sm:h-80 w-full">
        {activeTab === "depth" ? (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={CLICK_DEPTH_DATA}
              margin={{ top: 15, right: 15, left: -20, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
              <XAxis
                dataKey="name"
                stroke="#71717a"
                fontSize={11}
                tickLine={false}
              />
              <YAxis
                stroke="#71717a"
                fontSize={11}
                tickLine={false}
                allowDecimals={false}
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
                  fontSize: "12px",
                  paddingTop: "12px",
                }}
              />
              <Bar
                name="Baseline (Unoptimized)"
                dataKey="baseline"
                fill="#52525b"
                radius={[4, 4, 0, 0]}
              />
              <Bar
                name="Optimized (Flattened Graph)"
                dataKey="optimized"
                fill="#f4f4f5"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={PAGERANK_DATA}
              margin={{ top: 15, right: 15, left: -20, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
              <XAxis
                dataKey="page"
                stroke="#71717a"
                fontSize={10}
                tickLine={false}
                interval={0}
                angle={-15}
                textAnchor="end"
                height={40}
              />
              <YAxis
                stroke="#71717a"
                fontSize={11}
                tickLine={false}
                domain={[0, 1]}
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
                  fontSize: "12px",
                  paddingTop: "12px",
                }}
              />
              <Bar
                name="Baseline PageRank"
                dataKey="baseline"
                fill="#52525b"
                radius={[4, 4, 0, 0]}
              />
              <Bar
                name="Optimized PageRank"
                dataKey="optimized"
                fill="#10b981"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>

      {/* Explanatory Callout */}
      <div className="mt-4 flex items-center justify-between rounded-xl border border-zinc-800 bg-zinc-950/60 p-3 text-xs text-zinc-400 font-mono">
        <span className="flex items-center gap-1.5">
          <TrendingDown className="h-4 w-4 text-emerald-400" />
          <span>Zero documents exceed depth 2 in optimized topology</span>
        </span>
        <span className="text-zinc-500 hidden sm:inline">
          Crawl Budget Optimization Index: 98.4/100
        </span>
      </div>
    </div>
  );
}
