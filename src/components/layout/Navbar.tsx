"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Search,
  Menu,
  X,
  Compass,
  Network,
  ChevronRight,
  BookOpen,
} from "lucide-react";
import SearchModal from "../search/SearchModal";

export default function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu when pathname changes
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  // Keyboard shortcut Cmd+K or Ctrl+K for search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const navLinks = [
    { label: "HTML", href: "/html" },
    { label: "CSS", href: "/css" },
    { label: "JavaScript", href: "/javascript" },
    { label: "Backend", href: "/backend" },
    { label: "Roadmap", href: "/guides/beginner-roadmap" },
    { label: "Blog", href: "/blog/internal-link-optimization-guide" },
    { label: "About", href: "/about" },
  ];

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full border-b transition-colors duration-200 ${
          scrolled
            ? "border-zinc-800 bg-zinc-950/85 backdrop-blur-md"
            : "border-zinc-800/60 bg-zinc-950"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Brand Logo & Title */}
          <div className="flex items-center gap-6">
            <Link
              href="/"
              className="group flex items-center gap-2.5 text-zinc-100 transition-colors"
              title="DevPath Knowledge Base Homepage"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-700 bg-zinc-900 text-zinc-100 shadow-sm transition-transform group-hover:scale-105 group-hover:border-zinc-500">
                <Compass className="h-5 w-5 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="font-semibold tracking-tight text-white text-base">
                  DevPath
                </span>
                <span className="text-[10px] tracking-wider text-zinc-400 uppercase font-mono">
                  Knowledge Base
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <nav className="hidden md:flex items-center gap-1 pl-4" aria-label="Main Navigation">
              {navLinks.map((link) => {
                const isActive =
                  pathname === link.href ||
                  (link.href !== "/" && pathname.startsWith(link.href));
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-zinc-800 text-white font-semibold"
                        : "text-zinc-300 hover:bg-zinc-900 hover:text-white"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Right Controls: Search + SEO Dashboard Button + Mobile Toggle */}
          <div className="flex items-center gap-3">
            {/* Search Trigger Button */}
            <button
              onClick={() => setSearchOpen(true)}
              className="flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900/90 px-3 py-1.5 text-xs text-zinc-400 transition hover:border-zinc-700 hover:bg-zinc-900 hover:text-zinc-200"
              aria-label="Open documentation search"
            >
              <Search className="h-3.5 w-3.5 text-zinc-400" />
              <span className="hidden sm:inline">Search docs...</span>
              <kbd className="hidden sm:inline-block rounded border border-zinc-700 bg-zinc-800 px-1.5 py-0.5 text-[10px] font-mono text-zinc-300">
                Ctrl K
              </kbd>
            </button>

            {/* SEO Analysis Dashboard Highlighted Button */}
            <Link
              href="/seo-dashboard"
              className={`hidden sm:flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold tracking-wide transition ${
                pathname === "/seo-dashboard"
                  ? "border-zinc-300 bg-white text-zinc-950 shadow-sm"
                  : "border-zinc-700 bg-zinc-900 text-zinc-200 hover:border-zinc-500 hover:bg-zinc-800 hover:text-white"
              }`}
              title="Inspect SEO Link Graph Analysis and PageRank Simulation"
            >
              <Network className="h-3.5 w-3.5" />
              <span>SEO Dashboard</span>
              <span className="rounded-full bg-zinc-700 px-1.5 py-0.2 text-[9px] text-zinc-200">
                Audit
              </span>
            </Link>

            {/* Mobile Menu Toggle Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="inline-flex md:hidden items-center justify-center rounded-lg border border-zinc-800 p-2 text-zinc-400 hover:bg-zinc-900 hover:text-white"
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="border-b border-zinc-800 bg-zinc-950 px-4 pt-2 pb-6 md:hidden animate-fadeIn">
            <div className="flex flex-col space-y-1">
              <span className="px-3 py-1 text-xs font-semibold uppercase tracking-wider text-zinc-500 font-mono">
                Topic Hubs
              </span>
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`flex items-center justify-between rounded-lg px-3 py-2 text-sm font-medium ${
                      isActive
                        ? "bg-zinc-800 text-white"
                        : "text-zinc-300 hover:bg-zinc-900 hover:text-white"
                    }`}
                  >
                    <span>{link.label}</span>
                    <ChevronRight className="h-4 w-4 text-zinc-500" />
                  </Link>
                );
              })}

              <div className="my-2 border-t border-zinc-800/80 pt-2">
                <span className="px-3 py-1 text-xs font-semibold uppercase tracking-wider text-zinc-500 font-mono">
                  Learning Guides & SEO
                </span>
                <Link
                  href="/guides/frontend-vs-backend"
                  className="flex items-center justify-between rounded-lg px-3 py-2 text-sm text-zinc-300 hover:bg-zinc-900 hover:text-white"
                >
                  <span className="flex items-center gap-2">
                    <BookOpen className="h-4 w-4 text-zinc-400" />
                    Frontend vs Backend
                  </span>
                  <ChevronRight className="h-4 w-4 text-zinc-500" />
                </Link>
                <Link
                  href="/guides/technical-seo"
                  className="flex items-center justify-between rounded-lg px-3 py-2 text-sm text-zinc-300 hover:bg-zinc-900 hover:text-white"
                >
                  <span className="flex items-center gap-2">
                    <BookOpen className="h-4 w-4 text-zinc-400" />
                    Technical SEO Research Guide
                  </span>
                  <ChevronRight className="h-4 w-4 text-zinc-500" />
                </Link>
                <Link
                  href="/seo-dashboard"
                  className="mt-2 flex items-center justify-between rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2.5 text-sm font-medium text-white hover:bg-zinc-800"
                >
                  <span className="flex items-center gap-2 font-semibold">
                    <Network className="h-4 w-4 text-zinc-300" />
                    SEO Link Graph Dashboard
                  </span>
                  <span className="rounded bg-zinc-800 px-2 py-0.5 text-xs text-zinc-300">
                    Prototype
                  </span>
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Global Client-side Search Modal */}
      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
