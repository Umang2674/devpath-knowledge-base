"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { Search, X, ArrowRight, FileText, Folder, BookOpen, Network } from "lucide-react";
import { performClientSearch, SearchResultItem } from "@/lib/search";

export default function HeroSearch() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResultItem[]>([]);
  const [isFocused, setIsFocused] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }
    const matches = performClientSearch(query);
    setResults(matches);
  }, [query]);

  // Click outside to close dropdown
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsFocused(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={containerRef} className="relative w-full max-w-2xl mx-auto mt-8">
      {/* Search Input Box */}
      <div
        className={`relative flex items-center rounded-2xl border bg-zinc-900/90 p-2 shadow-2xl transition-all duration-200 ${
          isFocused
            ? "border-zinc-500 ring-2 ring-zinc-700 bg-zinc-900"
            : "border-zinc-800 hover:border-zinc-700"
        }`}
      >
        <Search className="h-5 w-5 text-zinc-400 ml-3 shrink-0" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setIsFocused(true)}
          placeholder="Search tutorials, HTML tags, CSS Flexbox, JavaScript, Express..."
          className="w-full bg-transparent px-3 py-2 text-sm sm:text-base text-zinc-100 placeholder:text-zinc-500 focus:outline-none"
          aria-label="Search the DevPath documentation knowledge base"
        />
        {query ? (
          <button
            onClick={() => setQuery("")}
            className="p-2 text-zinc-400 hover:text-white"
            title="Clear search"
          >
            <X className="h-4 w-4" />
          </button>
        ) : (
          <div className="hidden sm:flex items-center gap-1 mr-2">
            <kbd className="rounded border border-zinc-700 bg-zinc-800 px-2 py-0.5 text-xs font-mono text-zinc-400">
              Ctrl K
            </kbd>
          </div>
        )}
      </div>

      {/* Live Dropdown Results */}
      {isFocused && query.trim() !== "" && (
        <div className="absolute left-0 right-0 top-full mt-2 z-30 max-h-96 overflow-y-auto rounded-2xl border border-zinc-800 bg-zinc-900/95 p-2 shadow-2xl backdrop-blur-md">
          {results.length > 0 ? (
            <div className="space-y-1">
              <div className="px-3 py-1.5 text-[10px] font-mono uppercase tracking-wider text-zinc-500">
                Found {results.length} result{results.length === 1 ? "" : "s"}
              </div>
              {results.slice(0, 6).map((item) => (
                <Link
                  key={item.id}
                  href={item.path}
                  onClick={() => setIsFocused(false)}
                  className="group flex items-start gap-3 rounded-xl p-3 transition hover:bg-zinc-800"
                >
                  <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-zinc-700 bg-zinc-800 text-zinc-300 group-hover:border-zinc-500 group-hover:text-white">
                    {item.type === "category" ? (
                      <Folder className="h-3.5 w-3.5" />
                    ) : item.type === "guide" ? (
                      <BookOpen className="h-3.5 w-3.5" />
                    ) : item.type === "tool" ? (
                      <Network className="h-3.5 w-3.5" />
                    ) : (
                      <FileText className="h-3.5 w-3.5" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-xs sm:text-sm text-zinc-100 group-hover:text-white truncate">
                        {item.title}
                      </span>
                      <span className="shrink-0 rounded bg-zinc-800 px-1.5 py-0.2 text-[9px] font-mono text-zinc-400">
                        {item.badge}
                      </span>
                    </div>
                    <p className="mt-0.5 line-clamp-1 text-[11px] text-zinc-400">
                      {item.description}
                    </p>
                  </div>
                  <ArrowRight className="h-4 w-4 text-zinc-500 opacity-0 group-hover:opacity-100 transition self-center shrink-0" />
                </Link>
              ))}
              {results.length > 6 && (
                <div className="p-2 text-center text-xs text-zinc-500 font-mono">
                  + {results.length - 6} more matching results
                </div>
              )}
            </div>
          ) : (
            <div className="p-6 text-center text-zinc-400">
              <p className="text-xs font-medium text-zinc-300">
                No matching results found for &ldquo;{query}&rdquo;
              </p>
              <p className="mt-1 text-[11px] text-zinc-500">
                Try searching for &ldquo;flexbox&rdquo;, &ldquo;express&rdquo;, or &ldquo;functions&rdquo;
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
