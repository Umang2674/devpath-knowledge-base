"use client";

import React, { useState, useEffect } from "react";
import { ListFilter, ChevronDown } from "lucide-react";
import { HeadingItem } from "@/types";

interface TableOfContentsProps {
  headings: HeadingItem[];
}

export default function TableOfContents({ headings }: TableOfContentsProps) {
  const [activeId, setActiveId] = useState<string>("");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (headings.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-80px 0% -60% 0%",
        threshold: 0.1,
      }
    );

    headings.forEach((heading) => {
      const el = document.getElementById(heading.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [headings]);

  const scrollToHeading = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 90;
      window.scrollTo({ top, behavior: "smooth" });
      setActiveId(id);
      setMobileOpen(false);
    }
  };

  if (!headings || headings.length === 0) return null;

  return (
    <>
      {/* Mobile Collapsible TOC */}
      <div className="lg:hidden mb-8 rounded-xl border border-zinc-800 bg-zinc-900/60 p-3.5">
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="flex w-full items-center justify-between text-xs font-semibold uppercase tracking-wider text-zinc-300 font-mono"
        >
          <span className="flex items-center gap-2">
            <ListFilter className="h-4 w-4 text-zinc-400" />
            Table of Contents ({headings.length})
          </span>
          <ChevronDown
            className={`h-4 w-4 text-zinc-400 transition-transform ${
              mobileOpen ? "rotate-180" : ""
            }`}
          />
        </button>

        {mobileOpen && (
          <ul className="mt-3 space-y-2 border-t border-zinc-800 pt-3 text-xs">
            {headings.map((h) => {
              const isActive = activeId === h.id;
              return (
                <li key={h.id}>
                  <button
                    onClick={() => scrollToHeading(h.id)}
                    className={`block w-full text-left transition-colors ${
                      h.level === 3 ? "pl-3 text-[11px]" : ""
                    } ${
                      isActive
                        ? "text-white font-semibold"
                        : "text-zinc-400 hover:text-zinc-200"
                    }`}
                  >
                    {h.title}
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      {/* Desktop Sticky Sidebar TOC */}
      <nav
        aria-label="Table of contents"
        className="hidden lg:block sticky top-24 max-h-[calc(100vh-8rem)] overflow-y-auto pl-4 border-l border-zinc-800"
      >
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-400 font-mono mb-4">
          <ListFilter className="h-3.5 w-3.5 text-zinc-500" />
          <span>On this page</span>
        </div>
        <ul className="space-y-2.5 text-xs">
          {headings.map((h) => {
            const isActive = activeId === h.id;
            return (
              <li key={h.id} className={h.level === 3 ? "ml-3" : ""}>
                <button
                  onClick={() => scrollToHeading(h.id)}
                  className={`group flex items-start text-left transition-all ${
                    isActive
                      ? "text-white font-medium"
                      : "text-zinc-400 hover:text-zinc-200"
                  }`}
                >
                  <span
                    className={`mr-2 h-1.5 w-1.5 rounded-full mt-1.5 shrink-0 transition-colors ${
                      isActive
                        ? "bg-white ring-2 ring-zinc-600"
                        : "bg-zinc-700 group-hover:bg-zinc-500"
                    }`}
                  />
                  <span className="line-clamp-2 leading-relaxed">{h.title}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
