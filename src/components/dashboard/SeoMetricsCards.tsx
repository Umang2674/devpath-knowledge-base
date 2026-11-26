import React from "react";
import {
  FileText,
  Network,
  Compass,
  AlertOctagon,
  ArrowDownRight,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";
import { SEO_DASHBOARD_DATA } from "@/lib/seo-graph-data";

export default function SeoMetricsCards() {
  const { baseline, optimized } = SEO_DASHBOARD_DATA.metrics;

  const cards = [
    {
      title: "Total Knowledge Base Pages",
      baselineValue: baseline.totalPages,
      optimizedValue: optimized.totalPages,
      unit: "pages",
      changeText: "Fixed topology corpus",
      isPositive: true,
      icon: FileText,
      description: "Indexed documentation routes in internal graph",
    },
    {
      title: "Total Internal Links",
      baselineValue: baseline.totalInternalLinks,
      optimizedValue: optimized.totalInternalLinks,
      unit: "links",
      changeText: "+183% link equity flow",
      isPositive: true,
      icon: Network,
      description: "Contextual hyperlinks and topic routing edges",
    },
    {
      title: "Average Click Depth",
      baselineValue: baseline.averageClickDepth.toFixed(2),
      optimizedValue: optimized.averageClickDepth.toFixed(2),
      unit: "clicks",
      changeText: "-46.8% crawl path reduction",
      isPositive: true,
      icon: Compass,
      description: "Hops required to reach leaf documents from homepage",
    },
    {
      title: "Unreachable / Orphan Pages",
      baselineValue: baseline.orphanPages,
      optimizedValue: optimized.orphanPages,
      unit: "orphans",
      changeText: "100% resolved (0 remaining)",
      isPositive: true,
      icon: AlertOctagon,
      description: "Pages with in-degree = 0, isolated from web crawlers",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card, idx) => {
        const IconComponent = card.icon;
        return (
          <div
            key={idx}
            className="flex flex-col justify-between rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5 transition hover:border-zinc-700 hover:bg-zinc-900"
          >
            <div>
              <div className="flex items-center justify-between text-zinc-400">
                <span className="text-xs font-medium uppercase tracking-wider font-mono">
                  {card.title}
                </span>
                <span className="rounded-lg border border-zinc-800 bg-zinc-950 p-2 text-zinc-300">
                  <IconComponent className="h-4 w-4" />
                </span>
              </div>

              {/* Main Optimized Value */}
              <div className="mt-4 flex items-baseline gap-2">
                <span className="text-3xl font-extrabold tracking-tight text-white">
                  {card.optimizedValue}
                </span>
                <span className="text-xs font-mono text-zinc-500">{card.unit}</span>
              </div>

              {/* Baseline Comparison Pill */}
              <div className="mt-2 flex items-center gap-1.5 text-xs font-mono text-zinc-400">
                <span className="rounded bg-zinc-800 px-1.5 py-0.5 text-[10px] text-zinc-400">
                  Baseline: {card.baselineValue}
                </span>
                <span className="text-emerald-400 flex items-center font-medium">
                  {card.changeText}
                </span>
              </div>
            </div>

            <p className="mt-4 border-t border-zinc-800/80 pt-3 text-[11px] leading-relaxed text-zinc-400">
              {card.description}
            </p>
          </div>
        );
      })}
    </div>
  );
}
