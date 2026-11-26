"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  Search,
  Filter,
  ArrowUpDown,
  ExternalLink,
  CheckCircle2,
  AlertTriangle,
  Layers,
  ArrowUpRight,
} from "lucide-react";
import { SEO_PAGE_NODES } from "@/lib/seo-graph-data";
import { SeoPageNode } from "@/types";

export default function PageAuditTable() {
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sortField, setSortField] = useState<keyof SeoPageNode>("pageRankOptimized");
  const [sortAsc, setSortAsc] = useState(false);

  // Filter and sort pages
  const filteredPages = useMemo(() => {
    return SEO_PAGE_NODES.filter((page) => {
      // Category filter
      if (categoryFilter !== "all" && page.category !== categoryFilter) {
        return false;
      }

      // Status filter
      if (statusFilter !== "all" && page.status !== statusFilter) {
        return false;
      }

      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchTitle = page.title.toLowerCase().includes(q);
        const matchPath = page.path.toLowerCase().includes(q);
        const matchNote = page.statusNote.toLowerCase().includes(q);
        return matchTitle || matchPath || matchNote;
      }

      return true;
    }).sort((a, b) => {
      const aVal = a[sortField];
      const bVal = b[sortField];

      if (typeof aVal === "number" && typeof bVal === "number") {
        return sortAsc ? aVal - bVal : bVal - aVal;
      }
      if (typeof aVal === "string" && typeof bVal === "string") {
        return sortAsc ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal);
      }
      return 0;
    });
  }, [searchQuery, categoryFilter, statusFilter, sortField, sortAsc]);

  const toggleSort = (field: keyof SeoPageNode) => {
    if (sortField === field) {
      setSortAsc(!sortAsc);
    } else {
      setSortField(field);
      setSortAsc(false);
    }
  };

  const getStatusBadge = (status: SeoPageNode["status"]) => {
    switch (status) {
      case "orphan-resolved":
        return (
          <span className="inline-flex items-center gap-1 rounded-full border border-emerald-800 bg-emerald-950/40 px-2 py-0.5 text-[10px] font-mono font-medium text-emerald-300">
            <CheckCircle2 className="h-3 w-3" />
            Orphan Resolved
          </span>
        );
      case "hub-critical":
        return (
          <span className="inline-flex items-center gap-1 rounded-full border border-zinc-700 bg-zinc-800 px-2 py-0.5 text-[10px] font-mono font-medium text-zinc-200">
            Hub Critical
          </span>
        );
      case "high-priority":
        return (
          <span className="inline-flex items-center gap-1 rounded-full border border-zinc-700 bg-zinc-800 px-2 py-0.5 text-[10px] font-mono font-medium text-white">
            High Priority
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 rounded-full border border-zinc-800 bg-zinc-900 px-2 py-0.5 text-[10px] font-mono text-zinc-400">
            Healthy
          </span>
        );
    }
  };

  return (
    <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5 sm:p-6">
      {/* Table Header & Interactive Filters */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-zinc-800 pb-5">
        <div>
          <h3 className="text-base font-bold text-white tracking-tight">
            Page-Level Internal-Link Graph Audit Table
          </h3>
          <p className="mt-1 text-xs text-zinc-400">
            Granular metrics per route showing in-degree, out-degree, click depth, and PageRank simulation scores.
          </p>
        </div>

        {/* Filter Controls */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Search Input */}
          <div className="relative">
            <Search className="h-3.5 w-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter by page or route..."
              className="rounded-lg border border-zinc-700 bg-zinc-900 pl-8 pr-3 py-1.5 text-xs text-zinc-200 placeholder:text-zinc-500 focus:outline-none focus:ring-1 focus:ring-zinc-400"
            />
          </div>

          {/* Category Dropdown */}
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-1.5 text-xs text-zinc-200 focus:outline-none"
            aria-label="Filter by category"
          >
            <option value="all">All Categories</option>
            <option value="core">Core / Seed</option>
            <option value="html">HTML</option>
            <option value="css">CSS</option>
            <option value="javascript">JavaScript</option>
            <option value="backend">Backend</option>
            <option value="guides">Guides</option>
          </select>

          {/* Status Dropdown */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-1.5 text-xs text-zinc-200 focus:outline-none"
            aria-label="Filter by status"
          >
            <option value="all">All Statuses</option>
            <option value="orphan-resolved">Orphan Resolved</option>
            <option value="hub-critical">Hub Critical</option>
            <option value="high-priority">High Priority</option>
            <option value="healthy">Healthy</option>
          </select>
        </div>
      </div>

      {/* Table Content */}
      <div className="mt-4 overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="border-b border-zinc-800 bg-zinc-950 font-mono text-[11px] uppercase tracking-wider text-zinc-400">
            <tr>
              <th className="px-4 py-3 font-semibold">
                <button
                  onClick={() => toggleSort("title")}
                  className="flex items-center gap-1 hover:text-white"
                >
                  Page & Route <ArrowUpDown className="h-3 w-3" />
                </button>
              </th>
              <th className="px-4 py-3 font-semibold">Category</th>
              <th className="px-4 py-3 font-semibold text-center">
                <button
                  onClick={() => toggleSort("inDegreeOptimized")}
                  className="inline-flex items-center gap-1 hover:text-white"
                >
                  In-Degree (Base &rarr; Opt) <ArrowUpDown className="h-3 w-3" />
                </button>
              </th>
              <th className="px-4 py-3 font-semibold text-center">
                <button
                  onClick={() => toggleSort("outDegreeOptimized")}
                  className="inline-flex items-center gap-1 hover:text-white"
                >
                  Out-Degree <ArrowUpDown className="h-3 w-3" />
                </button>
              </th>
              <th className="px-4 py-3 font-semibold text-center">
                <button
                  onClick={() => toggleSort("clickDepthOptimized")}
                  className="inline-flex items-center gap-1 hover:text-white"
                >
                  Click Depth <ArrowUpDown className="h-3 w-3" />
                </button>
              </th>
              <th className="px-4 py-3 font-semibold text-center">
                <button
                  onClick={() => toggleSort("pageRankOptimized")}
                  className="inline-flex items-center gap-1 hover:text-white"
                >
                  PageRank <ArrowUpDown className="h-3 w-3" />
                </button>
              </th>
              <th className="px-4 py-3 font-semibold text-right">Topology Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800/60 bg-zinc-900/30">
            {filteredPages.length > 0 ? (
              filteredPages.map((page) => (
                <tr key={page.id} className="hover:bg-zinc-800/40 transition">
                  {/* Page & Link */}
                  <td className="px-4 py-3.5">
                    <Link
                      href={page.path}
                      className="group flex items-center gap-1.5 font-medium text-zinc-100 hover:text-white"
                      title={`Navigate to ${page.path}`}
                    >
                      <span>{page.title}</span>
                      <ArrowUpRight className="h-3 w-3 text-zinc-500 opacity-0 group-hover:opacity-100 transition" />
                    </Link>
                    <span className="font-mono text-[10px] text-zinc-500 block">
                      {page.path}
                    </span>
                  </td>

                  {/* Category */}
                  <td className="px-4 py-3.5 font-mono text-zinc-400 uppercase text-[10px]">
                    {page.category}
                  </td>

                  {/* In-Degree */}
                  <td className="px-4 py-3.5 text-center font-mono">
                    <span className="text-zinc-500">{page.inDegreeBaseline}</span>
                    <span className="mx-1 text-zinc-600">&rarr;</span>
                    <span className="font-bold text-white">
                      {page.inDegreeOptimized}
                    </span>
                  </td>

                  {/* Out-Degree */}
                  <td className="px-4 py-3.5 text-center font-mono text-zinc-300">
                    {page.outDegreeOptimized}
                  </td>

                  {/* Click Depth */}
                  <td className="px-4 py-3.5 text-center font-mono">
                    <span
                      className={`inline-block rounded px-1.5 py-0.5 text-[11px] font-bold ${
                        page.clickDepthOptimized <= 1
                          ? "bg-zinc-800 text-white"
                          : "bg-zinc-800/60 text-zinc-300"
                      }`}
                    >
                      {page.clickDepthOptimized}
                    </span>
                    <span className="ml-1 text-[10px] text-zinc-500">
                      (was {page.clickDepthBaseline === 99 ? "∞" : page.clickDepthBaseline})
                    </span>
                  </td>

                  {/* PageRank */}
                  <td className="px-4 py-3.5 text-center font-mono font-bold text-emerald-400">
                    {page.pageRankOptimized.toFixed(2)}
                  </td>

                  {/* Status Badge */}
                  <td className="px-4 py-3.5 text-right">
                    {getStatusBadge(page.status)}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={7} className="px-4 py-10 text-center text-zinc-400">
                  <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full border border-zinc-800 bg-zinc-900 text-zinc-500 mb-2">
                    <Search className="h-5 w-5" />
                  </div>
                  <p className="font-medium text-xs text-zinc-300">
                    No pages match the active filters
                  </p>
                  <button
                    onClick={() => {
                      setSearchQuery("");
                      setCategoryFilter("all");
                      setStatusFilter("all");
                    }}
                    className="mt-3 rounded-md border border-zinc-700 bg-zinc-800 px-3 py-1 text-xs text-zinc-300 hover:text-white"
                  >
                    Clear Filter Criteria
                  </button>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Table Footer */}
      <div className="mt-4 flex items-center justify-between border-t border-zinc-800/80 pt-3 text-[11px] text-zinc-500 font-mono">
        <span>
          Showing {filteredPages.length} of {SEO_PAGE_NODES.length} knowledge base routes
        </span>
        <span>
          PageRank Damping Factor d = 0.85
        </span>
      </div>
    </div>
  );
}
