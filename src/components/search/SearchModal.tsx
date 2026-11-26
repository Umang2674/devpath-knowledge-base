"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import {
  Search,
  X,
  FileText,
  Compass,
  ArrowRight,
  BookOpen,
  Folder,
  Network,
  Sparkles,
} from "lucide-react";
import { performClientSearch, SearchResultItem } from "@/lib/search";

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const CATEGORY_FILTERS = [
  { id: "all", label: "All" },
  { id: "html", label: "HTML" },
  { id: "css", label: "CSS" },
  { id: "javascript", label: "JavaScript" },
  { id: "backend", label: "Backend" },
  { id: "guides", label: "Guides" },
];

export default function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [results, setResults] = useState<SearchResultItem[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  // Focus input on open
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 50);
    } else {
      setQuery("");
      setActiveCategory("all");
      setResults([]);
    }
  }, [isOpen]);

  // Handle escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  // Execute client-side filtering
  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }
    const filtered = performClientSearch(query, activeCategory);
    setResults(filtered);
  }, [query, activeCategory]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-16 sm:p-6 sm:pt-24 bg-black/70 backdrop-blur-sm transition-opacity"
      role="dialog"
      aria-modal="true"
      aria-labelledby="search-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-2xl border border-zinc-700 bg-zinc-900 shadow-2xl transition-all"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Bar */}
        <div className="relative flex items-center border-b border-zinc-800 px-4 py-3 sm:px-5">
          <Search className="h-5 w-5 text-zinc-400 shrink-0" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search tutorials, topics, concepts (e.g. flexbox, express, forms)..."
            className="w-full bg-transparent px-3 text-sm text-zinc-100 placeholder:text-zinc-500 focus:outline-none"
            aria-label="Search query"
          />
          {query ? (
            <button
              onClick={() => setQuery("")}
              className="p-1 text-zinc-400 hover:text-white"
              title="Clear search text"
            >
              <X className="h-4 w-4" />
            </button>
          ) : (
            <kbd className="hidden sm:inline-block rounded border border-zinc-700 bg-zinc-800 px-1.5 py-0.5 text-[10px] font-mono text-zinc-400">
              ESC
            </kbd>
          )}
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto border-b border-zinc-800/80 px-4 py-2 text-xs">
          <span className="text-[11px] font-medium text-zinc-400 uppercase tracking-wider font-mono mr-1">
            Filter:
          </span>
          {CATEGORY_FILTERS.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`rounded-full px-2.5 py-1 text-xs font-medium transition ${
                activeCategory === cat.id
                  ? "bg-white text-zinc-950 font-semibold"
                  : "bg-zinc-800/70 text-zinc-400 hover:bg-zinc-800 hover:text-zinc-200"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Results Container */}
        <div className="max-h-[60vh] overflow-y-auto p-2 sm:p-3">
          {query.trim() === "" ? (
            /* Suggested / Quick Jumps when query is empty */
            <div className="p-4 text-center">
              <p className="text-xs font-medium text-zinc-400">
                Popular suggestions across the knowledge base:
              </p>
              <div className="mt-3 flex flex-wrap justify-center gap-2">
                {[
                  { label: "CSS Flexbox", path: "/css/flexbox" },
                  { label: "Express.js", path: "/backend/express-js" },
                  { label: "JS Functions", path: "/javascript/functions" },
                  { label: "HTML Forms", path: "/html/forms" },
                  { label: "Technical SEO", path: "/guides/technical-seo" },
                  { label: "SEO Graph", path: "/seo-dashboard" },
                ].map((item) => (
                  <Link
                    key={item.path}
                    href={item.path}
                    onClick={onClose}
                    className="rounded-lg border border-zinc-800 bg-zinc-800/50 px-2.5 py-1.5 text-xs text-zinc-300 hover:border-zinc-700 hover:bg-zinc-800 hover:text-white"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          ) : results.length > 0 ? (
            /* Matching Results List */
            <div className="space-y-1">
              <div className="px-3 py-1.5 text-[11px] font-mono uppercase tracking-wider text-zinc-400">
                Found {results.length} result{results.length === 1 ? "" : "s"}
              </div>
              {results.map((result) => {
                const getIcon = () => {
                  switch (result.type) {
                    case "category":
                      return <Folder className="h-4 w-4 text-zinc-400" />;
                    case "guide":
                      return <BookOpen className="h-4 w-4 text-zinc-400" />;
                    case "tool":
                      return <Network className="h-4 w-4 text-zinc-400" />;
                    default:
                      return <FileText className="h-4 w-4 text-zinc-400" />;
                  }
                };

                return (
                  <Link
                    key={result.id}
                    href={result.path}
                    onClick={onClose}
                    className="group flex items-start gap-3 rounded-xl p-3 transition hover:bg-zinc-800/80"
                  >
                    <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-zinc-700 bg-zinc-800 text-zinc-300 group-hover:border-zinc-500 group-hover:text-white">
                      {getIcon()}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-sm text-zinc-100 group-hover:text-white truncate">
                          {result.title}
                        </span>
                        <span className="shrink-0 rounded-full border border-zinc-700 bg-zinc-800 px-2 py-0.5 text-[10px] font-mono text-zinc-300">
                          {result.badge}
                        </span>
                      </div>
                      <p className="mt-1 line-clamp-1 text-xs text-zinc-400">
                        {result.description}
                      </p>
                      <div className="mt-1.5 flex items-center gap-2 text-[10px] text-zinc-400 font-mono">
                        <span>{result.path}</span>
                        <span>•</span>
                        <span>{result.category}</span>
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 text-zinc-400 opacity-0 transition-opacity group-hover:opacity-100 shrink-0 self-center" />
                  </Link>
                );
              })}
            </div>
          ) : (
            /* Clean Empty State */
            <div className="p-8 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-zinc-800 bg-zinc-800/40 text-zinc-500">
                <Search className="h-6 w-6" />
              </div>
              <h3 className="mt-3 text-sm font-semibold text-zinc-200">
                No matching results found
              </h3>
              <p className="mt-1 text-xs text-zinc-400 max-w-sm mx-auto">
                No articles or topics match &ldquo;{query}&rdquo;
                {activeCategory !== "all" ? ` under the ${activeCategory} category` : ""}. Try searching for terms like &ldquo;flexbox&rdquo;, &ldquo;DOM&rdquo;, or &ldquo;Express&rdquo;.
              </p>
              <button
                onClick={() => {
                  setQuery("");
                  setActiveCategory("all");
                }}
                className="mt-4 rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-1.5 text-xs font-medium text-zinc-300 hover:bg-zinc-700 hover:text-white"
              >
                Reset Search Filters
              </button>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="flex items-center justify-between border-t border-zinc-800 bg-zinc-950 px-4 py-2.5 text-[11px] text-zinc-400">
          <div className="flex items-center gap-2">
            <Sparkles className="h-3 w-3 text-zinc-400" />
            <span>Client-side instant filtering</span>
          </div>
          <div className="flex items-center gap-2 font-mono">
            <span>Click any result to navigate</span>
          </div>
        </div>
      </div>
    </div>
  );
}
