import React from "react";
import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";

export interface BreadcrumbItem {
  label: string;
  href: string;
  isCurrent?: boolean;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
}

export default function Breadcrumbs({ items }: BreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="flex flex-wrap items-center gap-1.5 text-xs text-zinc-400">
        <li>
          <Link
            href="/"
            className="flex items-center gap-1 text-zinc-400 transition-colors hover:text-white"
            title="Navigate to DevPath Knowledge Base Home"
          >
            <Home className="h-3.5 w-3.5" />
            <span className="sr-only">Home</span>
          </Link>
        </li>

        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={item.href} className="flex items-center gap-1.5">
              <ChevronRight className="h-3 w-3 text-zinc-600 shrink-0" aria-hidden="true" />
              {isLast ? (
                <span
                  className="font-medium text-zinc-200 line-clamp-1 max-w-[280px] sm:max-w-md"
                  aria-current="page"
                >
                  {item.label}
                </span>
              ) : (
                <Link
                  href={item.href}
                  className="text-zinc-400 transition-colors hover:text-white whitespace-nowrap"
                  title={`Navigate to ${item.label}`}
                >
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
