import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/layout/Breadcrumbs";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "About DevPath Knowledge Base, an educational web development platform created for an academic technical SEO project.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100">
      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "About Us", href: "/about", isCurrent: true }]} />
        <article>
          <header className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6 sm:p-10">
            <span className="font-mono text-xs uppercase tracking-wider text-zinc-400">
              About DevPath
            </span>
            <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              Building a clearer path through web development
            </h1>
            <p className="mt-5 max-w-3xl text-base leading-relaxed text-zinc-300">
              DevPath Knowledge Base is an educational resource and academic prototype
              focused on semantic web development, technical SEO, and accessible
              internal-link architecture.
            </p>
          </header>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <section className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6">
              <h2 className="text-xl font-bold text-white">Our purpose</h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                We explain foundational HTML, CSS, JavaScript, backend development,
                and REST API concepts through practical tutorials. Each page is
                designed to be understandable, searchable, and easy to navigate.
              </p>
            </section>
            <section className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6">
              <h2 className="text-xl font-bold text-white">Academic scope</h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                This project demonstrates internal-link graph optimization without
                third-party databases or crawlers. Graph metrics and audit findings
                are explicitly presented as illustrative sample data.
              </p>
            </section>
          </div>

          <section className="mt-10 rounded-2xl border border-zinc-800 bg-zinc-950 p-6">
            <h2 className="text-xl font-bold text-white">Explore the project</h2>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link href="/guides/technical-seo" className="rounded-lg border border-zinc-700 px-4 py-2 text-sm font-medium text-zinc-200 hover:bg-zinc-900">
                Read the technical SEO guide
              </Link>
              <Link href="/seo-dashboard" className="rounded-lg border border-zinc-700 px-4 py-2 text-sm font-medium text-zinc-200 hover:bg-zinc-900">
                View the link graph dashboard
              </Link>
              <Link href="/" className="rounded-lg bg-white px-4 py-2 text-sm font-bold text-zinc-950 hover:bg-zinc-200">
                Browse all topics
              </Link>
            </div>
          </section>
        </article>
      </div>
    </main>
  );
}
