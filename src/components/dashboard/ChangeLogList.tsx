import React from "react";
import Link from "next/link";
import { GitCommit, Calendar, CheckCircle2, ArrowRight } from "lucide-react";
import { SEO_DASHBOARD_DATA } from "@/lib/seo-graph-data";

export default function ChangeLogList() {
  const { changeLog } = SEO_DASHBOARD_DATA;

  return (
    <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5 sm:p-6">
      <div className="border-b border-zinc-800 pb-4">
        <div className="flex items-center gap-2">
          <GitCommit className="h-5 w-5 text-zinc-300" />
          <h3 className="text-base font-bold text-white tracking-tight">
            Internal-Link Architectural Change Log
          </h3>
        </div>
        <p className="mt-1 text-xs text-zinc-400">
          Chronological record of graph optimization interventions applied to resolve crawl bottlenecks.
        </p>
      </div>

      <div className="mt-6 space-y-6">
        {changeLog.map((log, idx) => (
          <div key={log.id} className="relative pl-6 border-l border-zinc-800 pb-2">
            {/* Timeline bullet */}
            <div className="absolute -left-1.5 top-0.5 h-3 w-3 rounded-full border-2 border-zinc-900 bg-white" />

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-1.5">
              <h4 className="text-sm font-bold text-zinc-100">{log.phase}</h4>
              <span className="flex items-center gap-1 text-[11px] font-mono text-zinc-500">
                <Calendar className="h-3 w-3" />
                {log.date}
              </span>
            </div>

            <p className="text-xs text-zinc-300 leading-relaxed">
              {log.description}
            </p>

            {/* Impact Box */}
            <div className="mt-2.5 rounded-lg border border-zinc-800 bg-zinc-950 p-2.5 text-xs">
              <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-400 font-semibold block mb-0.5">
                Measurable Impact:
              </span>
              <p className="text-zinc-300 text-[11px]">{log.impact}</p>
            </div>

            {/* Affected Routes */}
            <div className="mt-2 flex flex-wrap items-center gap-1.5">
              <span className="text-[10px] font-mono text-zinc-500">
                Routes:
              </span>
              {log.affectedRoutes.map((route, rIdx) => (
                <span
                  key={rIdx}
                  className="rounded bg-zinc-800/80 px-1.5 py-0.5 text-[10px] font-mono text-zinc-300"
                >
                  {route}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
