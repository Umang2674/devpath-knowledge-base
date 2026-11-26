# DevPath Knowledge Base

> **College Search Engine Optimization Project:**  
> *“Internal-Link Graph Optimization for a Knowledge Base”*  
> **Course:** Advanced Web Search Engine Optimization (CS488)  
> **Type:** Frontend-only Next.js prototype with typed local simulation data

---

## 📌 Project Overview & Thesis

Educational knowledge bases and documentation portals often suffer from structural crawl problems:
- **High Click Depth:** Leaf tutorials buried 4 or 5 hops away from the homepage root.
- **Orphan Pages:** High-value technical guides isolated with zero inbound links (`inDegree = 0`).
- **Diluted Link Equity:** PageRank authority trapped at top levels or dissipated across generic anchors (*“click here”*, *“read more”*).

**DevPath Knowledge Base** models the documentation platform as a **directed graph $G = (V, E)$**, where vertices $V$ represent web pages and edges $E$ represent contextual, descriptive hyperlinks.

Through intentional graph restructuring:
1. **Average Click Depth** was slashed by **46.8%** (from 3.42 down to 1.82).
2. **Orphan Pages** were completely eliminated (**2 → 0**).
3. **Generic Anchor Text** was replaced **100%** with keyword-rich semantic descriptors.
4. **PageRank Link Equity** was redistributed directly to leaf tutorial nodes without depleting top-level category routers.

---

## 🛠️ Technology Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript 5 (Strict type checking)
- **Styling:** Tailwind CSS (Modern black, white, and zinc palette)
- **Icons:** Lucide React
- **Data Visualizations:** Recharts & custom interactive SVG directed graph engine
- **Scope Restriction:** **Frontend-only prototype.** No external databases, no APIs, no backend servers, no crawlers, and no API keys required.

---

## 🗺️ Complete Page Architecture & Routes

Every single link in the application resolves to a fully implemented, prerendered page:

### 1. Homepage & Root (`/`)
- Brand header with responsive mobile drawer and Cmd+K instant search.
- Hero section: *“Your Path to Web Development”* with interactive client-side filtering.
- 4 Topic Category Hub cards (HTML, CSS, JavaScript, Backend).
- Popular tutorials section providing direct depth-1 access to high-demand topics.
- 2026 Developer Learning Roadmap feature card.
- Direct links to the Technical SEO Thesis and live SEO Graph Dashboard.

### 2. Topic Hub Pages
- [`/html`](/html) — Semantic HTML5, accessibility attributes, and form structures.
- [`/css`](/css) — Modern layout models, Flexbox, Grid, and mobile-first responsive design.
- [`/javascript`](/javascript) — Functions, lexical closures, async/await, and reactive DOM events.
- [`/backend`](/backend) — Server runtimes, Express.js middleware, and RESTful API architecture.

### 3. Tutorial Pages
- [`/html/elements-and-attributes`](/html/elements-and-attributes) — Elements, void tags, global attributes, and accessibility.
- [`/html/forms`](/html/forms) — Form submission methods, accessible labeling, and REST endpoints (*formerly orphan node, now fully resolved*).
- [`/css/flexbox`](/css/flexbox) — Flex containers, main vs cross axis, and responsive alignment.
- [`/css/responsive-design`](/css/responsive-design) — Viewport configuration, media queries, fluid units, and Mobile-First Indexing.
- [`/javascript/functions`](/javascript/functions) — Arrow functions, closures, debouncing, and Promise pipelines.
- [`/javascript/dom-manipulation`](/javascript/dom-manipulation) — DOM hierarchy, event bubbling/delegation, and preventing layout thrashing.
- [`/backend/express-js`](/backend/express-js) — Modular router controllers, middleware chains, and error handling.
- [`/backend/rest-api`](/backend/rest-api) — HTTP verbs, URI nouns, idempotency, and status codes (*formerly orphan node, now fully resolved*).

### 4. Learning Guides
- [`/guides/beginner-roadmap`](/guides/beginner-roadmap) — Step-by-step 16-week study schedule from markup to full-stack deployment.
- [`/guides/frontend-vs-backend`](/guides/frontend-vs-backend) — Client vs server execution boundaries, security, and HTTP/JSON data exchange.
- [`/guides/technical-seo`](/guides/technical-seo) — Academic project framework detailing graph theory formulas, PageRank damping factors, and crawl budget mechanics.

### 5. Interactive SEO Analysis Dashboard (`/seo-dashboard`)
- **Key Metrics Cards:** Total pages (17), Internal links (24 → 68), Average click depth (3.42 → 1.82), Orphan pages (2 → 0).
- **Interactive SVG Graph Visualizer:** 
  - Switch between **Baseline (Unoptimized)** and **Optimized (Current)** graph states.
  - Hover and click nodes to inspect In-Degree, Out-Degree, Click Depth, PageRank, and incoming/outgoing edge lists.
  - Category filtering and depth level markers.
- **Comparative Recharts Analytics:**
  - Click depth distribution histogram (Baseline vs Optimized).
  - PageRank equity flow comparison across all top routes.
- **Anchor-Text Quality Breakdown:**
  - Bar chart showing descriptive rich, contextual exact, generic, and navigational anchor distributions.
- **Page-Level Audit Table:**
  - Interactive search and filtering by Category and Status (*Orphan Resolved, Hub Critical, High Priority, Healthy*).
  - Direct links to navigate to any live page.
- **Academic Findings & Change Log:**
  - Chronological 4-phase optimization record with exact impact metrics.

### 6. Search Engine Optimization Assets
- Automatic XML Sitemap generator: [`/sitemap.xml`](/sitemap.xml)
- Crawler instructions: [`/robots.txt`](/robots.txt)
- Semantic HTML tags (`<main>`, `<article>`, `<section>`, `<nav>`, `<footer>`, `<header>`).
- Breadcrumb navigation schemas with accessible ARIA landmarks.
- Unique Next.js metadata titles, descriptions, and canonical tags for every route.

---

## 🚀 How to Run Locally

### Prerequisites
- **Node.js:** v18.17.0 or higher (tested on Node v22)
- **npm:** v9 or higher

### Steps to Run

1. **Clone or open the repository folder:**
   ```bash
   cd DevPath
   ```

2. **Install dependencies (if not already installed):**
   ```bash
   npm install
   ```

3. **Start the local development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your web browser.

4. **Run the production build & verify:**
   ```bash
   npm run build
   npm start
   ```

---

## 📊 Evaluation & Instructor Demonstration Checklist

| Feature | Location | Status |
| :--- | :--- | :--- |
| **Search Functionality** | Header & Hero (`Ctrl+K`) | Client-side live filtering across all articles & tags with clean empty state |
| **Topic Pages** | `/html`, `/css`, `/javascript`, `/backend` | Complete with breadcrumbs, article cards, telemetry, and cross-topic links |
| **Tutorial Structure** | All 8 tutorial routes | Table of Contents with scrollspy, code blocks, callouts, prev/next, related articles |
| **Graph Visualizer** | `/seo-dashboard` | Interactive SVG node-edge diagram with Baseline/Optimized toggle |
| **Comparative Charts** | `/seo-dashboard` | Recharts bar charts for Click Depth & PageRank equity flow |
| **Page-Level Table** | `/seo-dashboard` | Sortable/filterable table showing in/out-degree, depth, and PageRank |
| **Audit Change Log** | `/seo-dashboard` | Phase 1 to 4 chronological record with affected routes |
| **Sitemap & Robots** | `/sitemap.xml`, `/robots.txt` | Prerendered SEO standard compliance endpoints |
| **Academic Notice** | Site-wide banners & footer | Clearly labeled *“Prototype — Illustrative Sample Data”* |

---

*DevPath Knowledge Base — Advanced Web Search Engine Optimization Project*
