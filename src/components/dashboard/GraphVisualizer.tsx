"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  Network,
  Info,
  Maximize2,
  CheckCircle2,
  AlertTriangle,
  ExternalLink,
  Layers,
  ArrowUpRight,
} from "lucide-react";
import { SEO_PAGE_NODES, SEO_LINK_EDGES } from "@/lib/seo-graph-data";
import { SeoPageNode, SeoLinkEdge } from "@/types";

export default function GraphVisualizer() {
  const [selectedNodeId, setSelectedNodeId] = useState<string>("home");
  const [mode, setMode] = useState<"optimized" | "baseline">("optimized");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");

  // Filtered nodes
  const filteredNodes = useMemo(() => {
    return SEO_PAGE_NODES.filter((n) => {
      if (categoryFilter !== "all" && n.category !== categoryFilter) {
        return false;
      }
      return true;
    });
  }, [categoryFilter]);

  // Selected node object
  const selectedNode = useMemo(() => {
    return SEO_PAGE_NODES.find((n) => n.id === selectedNodeId) || SEO_PAGE_NODES[0];
  }, [selectedNodeId]);

  // Edges filtered by mode
  const displayedEdges = useMemo(() => {
    return SEO_LINK_EDGES.filter((edge) => {
      if (mode === "baseline" && edge.addedInOptimization) {
        return false; // Skip edges that were added during optimization
      }
      return true;
    });
  }, [mode]);

  // Connected edges for the selected node
  const activeIncomingEdges = useMemo(() => {
    return displayedEdges.filter((e) => e.target === selectedNode.path);
  }, [displayedEdges, selectedNode]);

  const activeOutgoingEdges = useMemo(() => {
    return displayedEdges.filter((e) => e.source === selectedNode.path);
  }, [displayedEdges, selectedNode]);

  // Node color helper
  const getNodeFill = (node: SeoPageNode) => {
    const isOrphan = mode === "baseline" ? node.isOrphanBaseline : false;
    if (isOrphan) return "#ef4444"; // Red for orphan

    switch (node.category) {
      case "core":
        return "#ffffff";
      case "html":
        return "#e4e4e7"; // light zinc
      case "css":
        return "#a1a1aa"; // mid zinc
      case "javascript":
        return "#d4d4d8"; // silver zinc
      case "backend":
        return "#71717a"; // darker zinc
      case "guides":
        return "#e4e4e7";
      default:
        return "#a1a1aa";
    }
  };

  return (
    <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-4 sm:p-6">
      {/* Visualizer Header with Mode Toggles */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-zinc-800 pb-5">
        <div>
          <div className="flex items-center gap-2">
            <Network className="h-5 w-5 text-white" />
            <h3 className="text-lg font-bold text-white tracking-tight">
              Interactive Directed Link Graph: G = (V, E)
            </h3>
            <span className="rounded-full border border-zinc-700 bg-zinc-800 px-2.5 py-0.5 text-[10px] font-mono text-zinc-300">
              Interactive Simulation
            </span>
          </div>
          <p className="mt-1 text-xs text-zinc-400">
            Click any page node to inspect its incoming links, outgoing edges, click depth, and PageRank flow.
          </p>
        </div>

        {/* Controls: Mode Switch & Category Filter */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Mode Switch: Baseline vs Optimized */}
          <div className="flex rounded-lg border border-zinc-700 bg-zinc-950 p-0.5 text-xs font-medium">
            <button
              onClick={() => setMode("baseline")}
              className={`rounded-md px-3 py-1.5 transition ${
                mode === "baseline"
                  ? "bg-zinc-800 text-white shadow-sm font-semibold"
                  : "text-zinc-400 hover:text-zinc-200"
              }`}
            >
              Baseline (Unoptimized)
            </button>
            <button
              onClick={() => setMode("optimized")}
              className={`rounded-md px-3 py-1.5 transition ${
                mode === "optimized"
                  ? "bg-white text-zinc-950 shadow-sm font-semibold"
                  : "text-zinc-400 hover:text-zinc-200"
              }`}
            >
              Optimized (Current)
            </button>
          </div>

          {/* Category Filter */}
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-1.5 text-xs text-zinc-200 focus:outline-none focus:ring-1 focus:ring-zinc-500"
            aria-label="Filter graph by topic category"
          >
            <option value="all">All Categories ({SEO_PAGE_NODES.length})</option>
            <option value="html">HTML Nodes</option>
            <option value="css">CSS Nodes</option>
            <option value="javascript">JavaScript Nodes</option>
            <option value="backend">Backend Nodes</option>
            <option value="guides">Guide Nodes</option>
          </select>
        </div>
      </div>

      {/* Main Visualizer Area: Graph SVG + Selected Node Details Card */}
      <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* SVG Graph Canvas (lg:col-span-8) */}
        <div className="lg:col-span-8 overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950/80 p-2 relative shadow-inner">
          {/* Status Overlay badge */}
          <div className="absolute top-4 left-4 z-10 flex items-center gap-2 rounded-md border border-zinc-800 bg-zinc-900/90 px-2.5 py-1 text-[11px] font-mono text-zinc-300">
            <span
              className={`h-2 w-2 rounded-full ${
                mode === "optimized" ? "bg-emerald-400" : "bg-amber-400"
              }`}
            />
            <span>
              {mode === "optimized"
                ? "68 Active Edges • 0 Orphans • Max Depth: 2"
                : "24 Active Edges • 2 Isolated Orphans • Max Depth: 5"}
            </span>
          </div>

          {/* Legend */}
          <div className="absolute bottom-4 right-4 z-10 hidden sm:flex items-center gap-3 rounded-md border border-zinc-800 bg-zinc-900/90 px-2.5 py-1 text-[10px] font-mono text-zinc-400">
            <span className="flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-white" /> Hub
            </span>
            <span className="flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-zinc-400" /> Tutorial
            </span>
            <span className="flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-red-400" /> Orphan
            </span>
          </div>

          <svg
            viewBox="0 0 800 520"
            className="w-full h-auto min-h-[380px] sm:min-h-[460px] select-none"
            aria-label="Interactive link graph diagram"
          >
            {/* Defs for arrow markers */}
            <defs>
              <marker
                id="arrow-regular"
                viewBox="0 0 10 10"
                refX="18"
                refY="5"
                markerWidth="5"
                markerHeight="5"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 9 5 L 0 9 z" fill="#3f3f46" />
              </marker>
              <marker
                id="arrow-active-out"
                viewBox="0 0 10 10"
                refX="20"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 9 5 L 0 9 z" fill="#ffffff" />
              </marker>
              <marker
                id="arrow-active-in"
                viewBox="0 0 10 10"
                refX="20"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 9 5 L 0 9 z" fill="#10b981" />
              </marker>
            </defs>

            {/* Background grid lines */}
            <g stroke="#18181b" strokeWidth="1" strokeDasharray="4 4">
              <line x1="0" y1="130" x2="800" y2="130" />
              <line x1="0" y1="260" x2="800" y2="260" />
              <line x1="0" y1="390" x2="800" y2="390" />
              <line x1="200" y1="0" x2="200" y2="520" />
              <line x1="400" y1="0" x2="400" y2="520" />
              <line x1="600" y1="0" x2="600" y2="520" />
            </g>

            {/* Depth Level Markers on Left */}
            <text x="10" y="75" fill="#52525b" fontSize="10" fontFamily="monospace">
              Depth 0 (Root)
            </text>
            <text x="10" y="195" fill="#52525b" fontSize="10" fontFamily="monospace">
              Depth 1 (Hubs)
            </text>
            <text x="10" y="325" fill="#52525b" fontSize="10" fontFamily="monospace">
              Depth 2 (Articles)
            </text>
            <text x="10" y="435" fill="#52525b" fontSize="10" fontFamily="monospace">
              Depth 2/Leaf
            </text>

            {/* Edges */}
            <g className="edges">
              {displayedEdges.map((edge) => {
                const sourceNode = SEO_PAGE_NODES.find((n) => n.path === edge.source);
                const targetNode = SEO_PAGE_NODES.find((n) => n.path === edge.target);

                if (!sourceNode || !targetNode) return null;

                const isConnectedToSelectedOut = sourceNode.id === selectedNode.id;
                const isConnectedToSelectedIn = targetNode.id === selectedNode.id;
                const isSelectedEdge = isConnectedToSelectedOut || isConnectedToSelectedIn;

                return (
                  <line
                    key={edge.id}
                    x1={sourceNode.x}
                    y1={sourceNode.y}
                    x2={targetNode.x}
                    y2={targetNode.y}
                    stroke={
                      isConnectedToSelectedOut
                        ? "#ffffff"
                        : isConnectedToSelectedIn
                        ? "#10b981"
                        : "#27272a"
                    }
                    strokeWidth={isSelectedEdge ? 2 : 1}
                    strokeOpacity={isSelectedEdge ? 1 : 0.4}
                    strokeDasharray={edge.addedInOptimization && mode === "optimized" ? "3 3" : undefined}
                    markerEnd={
                      isConnectedToSelectedOut
                        ? "url(#arrow-active-out)"
                        : isConnectedToSelectedIn
                        ? "url(#arrow-active-in)"
                        : "url(#arrow-regular)"
                    }
                  />
                );
              })}
            </g>

            {/* Nodes */}
            <g className="nodes">
              {filteredNodes.map((node) => {
                const isSelected = node.id === selectedNode.id;
                const isOrphan = mode === "baseline" ? node.isOrphanBaseline : false;
                const inDeg = mode === "optimized" ? node.inDegreeOptimized : node.inDegreeBaseline;
                const clickDepth = mode === "optimized" ? node.clickDepthOptimized : node.clickDepthBaseline;
                const radius = node.id === "home" ? 18 : Math.max(10, Math.min(16, 8 + inDeg * 1.2));

                return (
                  <g
                    key={node.id}
                    onClick={() => setSelectedNodeId(node.id)}
                    className="cursor-pointer transition-transform hover:scale-110"
                    transform={`translate(${node.x}, ${node.y})`}
                  >
                    {/* Pulsing ring for selected node or orphan in baseline */}
                    {(isSelected || isOrphan) && (
                      <circle
                        r={radius + 6}
                        fill="none"
                        stroke={isOrphan ? "#ef4444" : "#ffffff"}
                        strokeWidth="1.5"
                        strokeDasharray="4 2"
                        className="animate-pulse"
                      />
                    )}

                    {/* Base Node Circle */}
                    <circle
                      r={radius}
                      fill={isOrphan ? "#7f1d1d" : getNodeFill(node)}
                      stroke={isSelected ? "#ffffff" : isOrphan ? "#ef4444" : "#18181b"}
                      strokeWidth={isSelected ? 3 : 1.5}
                    />

                    {/* Node text label */}
                    <text
                      y={radius + 12}
                      textAnchor="middle"
                      fill={isSelected ? "#ffffff" : "#a1a1aa"}
                      fontSize={isSelected ? "11" : "9"}
                      fontWeight={isSelected ? "bold" : "normal"}
                      fontFamily="system-ui, sans-serif"
                    >
                      {node.title.split(" ")[0]}
                    </text>

                    {/* Depth or in-degree pill */}
                    <text
                      y={3}
                      textAnchor="middle"
                      fill={isOrphan ? "#ffffff" : "#09090b"}
                      fontSize="9"
                      fontWeight="bold"
                      fontFamily="monospace"
                    >
                      {isOrphan ? "0" : inDeg}
                    </text>
                  </g>
                );
              })}
            </g>
          </svg>
        </div>

        {/* Selected Node Details Card (lg:col-span-4) */}
        <div className="lg:col-span-4 rounded-xl border border-zinc-800 bg-zinc-950 p-5 space-y-4">
          <div className="flex items-start justify-between border-b border-zinc-800 pb-3">
            <div>
              <span className="rounded bg-zinc-800 px-2 py-0.5 text-[10px] font-mono text-zinc-300 uppercase">
                {selectedNode.category}
              </span>
              <h4 className="mt-1.5 text-base font-bold text-white leading-tight">
                {selectedNode.title}
              </h4>
              <p className="mt-0.5 text-xs font-mono text-zinc-400">
                {selectedNode.path}
              </p>
            </div>
            <Link
              href={selectedNode.path}
              className="flex items-center gap-1 rounded-md border border-zinc-700 bg-zinc-900 p-1.5 text-zinc-300 hover:text-white"
              title="Navigate to actual page"
            >
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Metric Comparison Table for this page */}
          <div className="grid grid-cols-2 gap-2 text-xs font-mono">
            <div className="rounded-lg border border-zinc-800 bg-zinc-900/60 p-2.5">
              <span className="text-[10px] text-zinc-400 uppercase block">In-Degree (Backlinks)</span>
              <div className="mt-1 flex items-baseline gap-2">
                <span className="text-lg font-bold text-white">
                  {mode === "optimized" ? selectedNode.inDegreeOptimized : selectedNode.inDegreeBaseline}
                </span>
                <span className="text-[10px] text-zinc-400">
                  {mode === "optimized" ? `(was ${selectedNode.inDegreeBaseline})` : "baseline"}
                </span>
              </div>
            </div>

            <div className="rounded-lg border border-zinc-800 bg-zinc-900/60 p-2.5">
              <span className="text-[10px] text-zinc-400 uppercase block">Click Depth</span>
              <div className="mt-1 flex items-baseline gap-2">
                <span className="text-lg font-bold text-white">
                  {mode === "optimized"
                    ? selectedNode.clickDepthOptimized
                    : selectedNode.clickDepthBaseline === 99
                    ? "Orphan"
                    : selectedNode.clickDepthBaseline}
                </span>
                <span className="text-[10px] text-zinc-400">
                  clicks from /
                </span>
              </div>
            </div>

            <div className="rounded-lg border border-zinc-800 bg-zinc-900/60 p-2.5">
              <span className="text-[10px] text-zinc-400 uppercase block">Out-Degree</span>
              <div className="mt-1 flex items-baseline gap-2">
                <span className="text-lg font-bold text-white">
                  {mode === "optimized" ? selectedNode.outDegreeOptimized : selectedNode.outDegreeBaseline}
                </span>
                <span className="text-[10px] text-zinc-400">outbound links</span>
              </div>
            </div>

            <div className="rounded-lg border border-zinc-800 bg-zinc-900/60 p-2.5">
              <span className="text-[10px] text-zinc-400 uppercase block">PageRank Est.</span>
              <div className="mt-1 flex items-baseline gap-2">
                <span className="text-lg font-bold text-emerald-400">
                  {mode === "optimized"
                    ? selectedNode.pageRankOptimized.toFixed(2)
                    : selectedNode.pageRankBaseline.toFixed(2)}
                </span>
                <span className="text-[10px] text-zinc-400">/ 1.00</span>
              </div>
            </div>
          </div>

          {/* Node Status Note */}
          <div className="rounded-lg border border-zinc-800 bg-zinc-900/40 p-3 text-xs leading-relaxed text-zinc-300">
            <span className="font-semibold text-zinc-200 block mb-1">
              Optimization Rationale:
            </span>
            {selectedNode.statusNote}
          </div>

          {/* Inbound Links List */}
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400 font-mono block mb-2">
              Incoming Links ({activeIncomingEdges.length})
            </span>
            <div className="max-h-36 overflow-y-auto space-y-1.5 pr-1">
              {activeIncomingEdges.length === 0 ? (
                <div className="rounded-md border border-red-900/40 bg-red-950/20 p-2 text-xs text-red-300">
                  ⚠️ No incoming links in this state (Orphan Page). Search engines cannot discover this node.
                </div>
              ) : (
                activeIncomingEdges.map((edge) => (
                  <div
                    key={edge.id}
                    className="flex flex-col rounded-md border border-zinc-800/80 bg-zinc-900/70 p-2 text-[11px]"
                  >
                    <div className="flex items-center justify-between text-zinc-300 font-medium">
                      <span>From: {edge.sourceTitle}</span>
                      <span className="font-mono text-[9px] text-zinc-400">
                        {edge.placement}
                      </span>
                    </div>
                    <span className="mt-0.5 text-zinc-400 italic font-mono text-[10px]">
                      Anchor: &ldquo;{edge.anchorText}&rdquo;
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Outbound Links List */}
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400 font-mono block mb-2">
              Outbound Links ({activeOutgoingEdges.length})
            </span>
            <div className="max-h-36 overflow-y-auto space-y-1.5 pr-1">
              {activeOutgoingEdges.map((edge) => (
                <div
                  key={edge.id}
                  className="flex flex-col rounded-md border border-zinc-800/80 bg-zinc-900/70 p-2 text-[11px]"
                >
                  <div className="flex items-center justify-between text-zinc-300 font-medium">
                    <span>To: {edge.targetTitle}</span>
                    <span className="font-mono text-[9px] text-zinc-400">
                      {edge.anchorQuality}
                    </span>
                  </div>
                  <span className="mt-0.5 text-zinc-400 italic font-mono text-[10px]">
                    Anchor: &ldquo;{edge.anchorText}&rdquo;
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
