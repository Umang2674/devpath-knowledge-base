import React from "react";
import Link from "next/link";
import { Lightbulb, CheckCircle2, ShieldCheck, ArrowRight } from "lucide-react";
import { SEO_DASHBOARD_DATA } from "@/lib/seo-graph-data";

export default function FindingsSection() {
  const { keyFindings } = SEO_DASHBOARD_DATA;

  return (
    <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5 sm:p-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-800 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <Lightbulb className="h-5 w-5 text-zinc-300" />
            <h3 className="text-base font-bold text-white tracking-tight">
              Academic Research Findings & Thesis Summary
            </h3>
          </div>
          <p className="mt-1 text-xs text-zinc-400">
            Empirical conclusions from directed graph restructuring on crawl accessibility.
          </p>
        </div>

        <Link
          href="/guides/technical-seo"
          className="inline-flex items-center gap-1 text-xs font-medium text-zinc-300 hover:text-white underline underline-offset-4 self-start sm:self-auto"
        >
          Read Technical SEO Thesis &rarr;
        </Link>
      </div>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
        {keyFindings.map((finding, idx) => (
          <div
            key={idx}
            className="flex flex-col justify-between rounded-xl border border-zinc-800 bg-zinc-950 p-4"
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-mono font-semibold uppercase ${
                    finding.seoImpact === "Critical"
                      ? "border border-red-800/80 bg-red-950/40 text-red-300"
                      : finding.seoImpact === "High"
                      ? "border border-amber-800/80 bg-amber-950/40 text-amber-300"
                      : "border border-zinc-700 bg-zinc-800 text-zinc-300"
                  }`}
                >
                  {finding.seoImpact} Impact
                </span>
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
              </div>
              <h4 className="text-sm font-bold text-zinc-100 leading-snug">
                {finding.title}
              </h4>
              <p className="mt-2 text-xs text-zinc-400 leading-relaxed">
                {finding.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
