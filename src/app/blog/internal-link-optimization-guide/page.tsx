import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import { BASE_URL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Internal Link Optimization Guide",
  description:
    "Learn how internal links improve crawlability, distribute authority, flatten click depth, and strengthen topical relevance.",
  alternates: { canonical: "/blog/internal-link-optimization-guide" },
};

export default function InternalLinkOptimizationGuidePage() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Internal Link Optimization: A Practical SEO Guide",
    description:
      "A practical guide to crawlability, click depth, anchor text, and internal-link equity.",
    datePublished: "2026-11-26",
    dateModified: "2026-11-26",
    author: {
      "@type": "Organization",
      name: "DevPath Knowledge Base",
    },
    publisher: {
      "@type": "Organization",
      name: "DevPath Knowledge Base",
      "@id": `${BASE_URL}/#organization`,
    },
    mainEntityOfPage: `${BASE_URL}/blog/internal-link-optimization-guide`,
  };

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: "Blog", href: "/blog/internal-link-optimization-guide" },
            { label: "Internal Link Optimization", href: "/blog/internal-link-optimization-guide", isCurrent: true },
          ]}
        />
        <article>
          <header className="border-b border-zinc-800 pb-8">
            <div className="flex flex-wrap gap-2 text-xs">
              <span className="rounded-md border border-zinc-700 px-2 py-1 font-mono text-zinc-300">Technical SEO</span>
              <span className="font-mono text-zinc-500">12 min read</span>
            </div>
            <h1 className="mt-4 text-3xl font-extrabold leading-tight text-white sm:text-5xl">
              Internal Link Optimization: A Practical SEO Guide
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-zinc-300">
              Internal links help search engines discover pages, understand topic relationships,
              and distribute crawling priority. Used strategically, they turn a collection of
              pages into a connected, accessible knowledge base.
            </p>
          </header>

          <div className="mt-8 space-y-10 text-base leading-relaxed text-zinc-300">
            <section>
              <h2 className="text-2xl font-bold text-white">What search intent does this address?</h2>
              <p className="mt-3">
                This article serves informational search intent. Readers want to understand why
                internal links matter and which practical changes improve an existing website.
                It provides definitions, implementation steps, and measurable outcomes rather than
                promotional claims.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white">Build a crawlable site structure</h2>
              <p className="mt-3">
                Create clear category hubs and connect important tutorials to those hubs with
                descriptive anchor text. Important pages should normally remain within two or
                three clicks of the homepage. Our{" "}
                <Link href="/guides/technical-seo" className="text-white underline underline-offset-4">
                  technical SEO framework
                </Link>{" "}
                explains click depth and directed graph principles in greater detail.
              </p>
              <p className="mt-3">
                Search engines use links to discover pages and infer relationships. According to
                Google&apos;s{" "}
                <a
                  href="https://developers.google.com/search/docs/fundamentals/seo-starter-guide"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white underline underline-offset-4"
                >
                  SEO starter guide
                </a>
                , useful internal links help visitors and crawlers navigate a site.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white">Use descriptive anchor text</h2>
              <p className="mt-3">
                Replace generic phrases such as &ldquo;read more&rdquo; with text that describes
                the destination. Anchors such as &ldquo;HTML forms tutorial&rdquo; or
                &ldquo;REST API status codes&rdquo; give users and search engines stronger context.
                Avoid repeating one exact phrase everywhere.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white">Eliminate orphan pages</h2>
              <p className="mt-3">
                An orphan page has no internal inbound links. It may still appear in a sitemap,
                but it is harder for crawlers to discover and prioritize. Connect every page from
                at least one relevant hub, related-article section, or navigation area.
              </p>
              <p className="mt-3">
                For an applied example, see the{" "}
                <Link href="/seo-dashboard" className="text-white underline underline-offset-4">
                  SEO link graph dashboard
                </Link>
                . It compares baseline and optimized topology, including click depth and orphan
                resolution.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white">Distribute authority carefully</h2>
              <p className="mt-3">
                Page authority should not be concentrated only in menus or the homepage. Strategic
                editorial links inside relevant paragraphs can transfer context directly to
                related content.{" "}
                <a
                  href="https://seonalabs.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white underline underline-offset-4"
                >
                  professional SEO consulting
                </a>{" "}
                commonly begins with understanding this distinction before implementing structural
                changes.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white">Audit and measure changes</h2>
              <p className="mt-3">
                Record baseline link counts, click depth, crawl status, impressions, and clicks.
                After changes, compare the same metrics over a consistent date range. Internal-link
                improvements support discoverability, but they must be combined with useful content,
                stable rendering, mobile usability, and crawlable HTML.
              </p>
            </section>

            <section className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6">
              <h2 className="text-xl font-bold text-white">Implementation checklist</h2>
              <ul className="mt-4 list-disc space-y-2 pl-5">
                <li>Map the site before moving or adding links.</li>
                <li>Give topic hubs links to their most important tutorials.</li>
                <li>Add contextual cross-topic bridges.</li>
                <li>Use 2–6-word descriptive anchors.</li>
                <li>Verify that all outbound links open correctly.</li>
                <li>Re-run the crawl after publishing changes.</li>
              </ul>
            </section>
          </div>
        </article>
      </div>
    </main>
  );
}
