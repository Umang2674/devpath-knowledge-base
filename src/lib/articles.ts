import { Article, Guide } from "@/types";

export const ARTICLES: Article[] = [
  // ==================== HTML ====================
  {
    id: "html-elements-and-attributes",
    slug: "elements-and-attributes",
    path: "/html/elements-and-attributes",
    category: "html",
    categoryName: "HTML",
    title: "HTML Elements and Attributes: The Web's Semantic Building Blocks",
    seoTitle: "HTML Elements & Attributes Tutorial | DevPath Knowledge Base",
    metaDescription:
      "Master the semantic anatomy of HTML elements, self-closing tags, global attributes, and accessibility attributes essential for modern web development and SEO.",
    readingTime: "7 min read",
    difficulty: "Beginner",
    publishedDate: "2026-02-15",
    lastUpdated: "2026-03-10",
    tags: ["HTML", "Semantics", "Accessibility", "Web Basics", "SEO"],
    headings: [
      { id: "anatomy-of-element", title: "Anatomy of an HTML Element", level: 2 },
      { id: "semantic-vs-nonsemantic", title: "Semantic vs Non-Semantic Elements", level: 2 },
      { id: "essential-attributes", title: "Crucial Attributes & Global Attributes", level: 2 },
      { id: "seo-implications", title: "SEO and Accessibility Implications", level: 2 },
      { id: "practical-exercise", title: "Practical Code Example & Anatomy", level: 2 },
    ],
    intro:
      "Every webpage on the internet is represented as a structured Document Object Model (DOM) generated from HTML tags. Understanding the distinction between content elements and their defining attributes is fundamental not just for layout fidelity, but also for search engine crawlability, accessibility, and machine interpretability.",
    sections: [
      {
        id: "anatomy-of-element",
        title: "Anatomy of an HTML Element",
        paragraphs: [
          "An HTML element consists of an opening tag, character content or child elements, and a closing tag. Some elements, known as void or self-closing elements (such as `<img>`, `<input>`, and `<meta>`), do not wrap text content and therefore do not require a separate closing tag.",
          "Tags instruct the browser how to render text, execute scripts, and establish navigational relationships. When a browser parses these tags, it creates nodes in the DOM tree that CSS and JavaScript manipulate.",
        ],
        code: {
          language: "html",
          filename: "element-anatomy.html",
          caption: "Structure of an anchor element with semantic attributes",
          code: `<!-- Opening tag with attributes -->
<a href="/css/flexbox" class="nav-link" rel="related" target="_self">
  Learn Flexbox Layouts <!-- Text Content -->
</a> <!-- Closing Tag -->

<!-- Void element (no closing tag needed) -->
<img src="/images/diagram.svg" alt="DOM hierarchy diagram" width="600" height="400" />`,
        },
        callout: {
          type: "note",
          title: "DOM Node Representation",
          text: "HTML source code is serialized markup; once loaded into memory, the browser constructs a hierarchical tree of nodes accessible via JavaScript APIs.",
        },
      },
      {
        id: "semantic-vs-nonsemantic",
        title: "Semantic vs Non-Semantic Elements",
        paragraphs: [
          "Historically, developers relied heavily on generic container elements like `<div>` and `<span>`. While these tags group styles, they convey zero intrinsic meaning to screen readers or search engine crawlers.",
          "Modern HTML5 introduces semantic elements such as `<header>`, `<nav>`, `<main>`, `<article>`, `<section>`, and `<footer>`. Using semantic markup informs search spiders about the relative weight and purpose of each content region.",
        ],
        callout: {
          type: "important",
          title: "Search Engine Significance",
          text: "Search engine bots prioritize content wrapped inside `<main>` and `<article>` tags while de-emphasizing boilerplate content within `<nav>` and `<footer>` during relevance scoring.",
        },
      },
      {
        id: "essential-attributes",
        title: "Crucial Attributes & Global Attributes",
        paragraphs: [
          "Attributes provide additional configuration or metadata for elements. Global attributes can be placed on virtually any element, including `id`, `class`, `title`, `data-*`, and `aria-*` tags.",
          "Specific elements require mandatory attributes to operate correctly. For example, `<a>` requires an `href` attribute to designate the navigation endpoint, and `<img>` requires `alt` text to provide an accessible textual alternative.",
        ],
        table: {
          headers: ["Attribute", "Applies To", "SEO & UX Purpose"],
          rows: [
            ["href", "<a>, <link>", "Defines internal hyperlink edges for user navigation and crawler graph exploration."],
            ["alt", "<img>", "Offers fallback text for screen readers and indexes visual assets into image search."],
            ["rel", "<a>, <link>", "Defines the relationship between linked documents (e.g., canonical, nofollow, preconnect)."],
            ["aria-label", "Any interactive element", "Provides accessible names when visual text is absent."],
          ],
        },
      },
      {
        id: "seo-implications",
        title: "SEO and Accessibility Implications",
        paragraphs: [
          "In the context of internal-link graph optimization, the `<a>` element is the single most vital component. Search engines traverse web graphs by discovering hyperlinks. When attributes like `href` are missing or rendered dynamically via arbitrary JavaScript click handlers, search spiders may fail to discover child routes.",
          "Descriptive anchor text combined with accurate semantic nesting guarantees that PageRank flows predictably through your information architecture.",
        ],
      },
      {
        id: "practical-exercise",
        title: "Practical Code Example & Anatomy",
        paragraphs: [
          "Review the sample snippet below illustrating a fully accessible, semantic article header featuring proper metadata and relative internal links.",
        ],
        code: {
          language: "html",
          filename: "semantic-card.html",
          caption: "Semantic article card with descriptive anchor link",
          code: `<article class="card">
  <header>
    <span class="badge">CSS Architecture</span>
    <h2>Understanding Responsive Breakpoints</h2>
  </header>
  <p>Learn how fluid grids and media queries adapt web apps to mobile viewports.</p>
  <footer>
    <a href="/css/responsive-design" title="Read complete Responsive Design Guide">
      Explore responsive design principles &rarr;
    </a>
  </footer>
</article>`,
        },
      },
    ],
    relatedSlugs: ["forms", "responsive-design", "functions"],
    prevSlug: undefined,
    nextSlug: "forms",
  },

  {
    id: "html-forms",
    slug: "forms",
    path: "/html/forms",
    category: "html",
    categoryName: "HTML",
    title: "HTML Forms and User Input: Interactive Controls and Validation",
    seoTitle: "HTML Forms & User Input Guide | DevPath Knowledge Base",
    metaDescription:
      "A complete guide to HTML form architecture, input validation, accessible form labeling, REST submission methods, and backend API integration.",
    readingTime: "8 min read",
    difficulty: "Beginner",
    publishedDate: "2026-02-18",
    lastUpdated: "2026-03-12",
    tags: ["HTML", "Forms", "Accessibility", "APIs", "UX"],
    headings: [
      { id: "form-fundamentals", title: "Form Fundamentals and Submission Types", level: 2 },
      { id: "modern-input-controls", title: "Modern Input Types & Controls", level: 2 },
      { id: "accessible-labeling", title: "Accessible Labeling with <label>", level: 2 },
      { id: "client-validation", title: "Built-in Browser Validation", level: 2 },
      { id: "api-integration", title: "Connecting HTML Forms to REST APIs", level: 2 },
    ],
    intro:
      "Forms are the primary interactive conduit between client users and server databases. Whether logging into an account, submitting an e-commerce order, or filtering search results, structured form markup guarantees seamless data collection and rock-solid validation.",
    sections: [
      {
        id: "form-fundamentals",
        title: "Form Fundamentals and Submission Types",
        paragraphs: [
          "The `<form>` element coordinates data transmission using attributes like `action` (the destination URL) and `method` (HTTP verb: `GET` or `POST`).",
          "For read-only operations like site search, forms use `method='GET'`, appending query parameters to the URL string. For destructive or state-changing actions, `POST` encapsulates payload data within the HTTP request body.",
        ],
        code: {
          language: "html",
          filename: "search-form.html",
          caption: "GET method search form compatible with client filtering",
          code: `<form action="/search" method="GET" class="search-form" role="search">
  <label for="kb-search">Search documentation</label>
  <input 
    type="search" 
    id="kb-search" 
    name="q" 
    placeholder="Search articles, guides, topics..." 
    required 
  />
  <button type="submit">Search</button>
</form>`,
        },
      },
      {
        id: "modern-input-controls",
        title: "Modern Input Types & Controls",
        paragraphs: [
          "HTML5 offers rich input types including `email`, `number`, `date`, `tel`, and `url`. Using the right type triggers native mobile keyboards optimized for the expected input, elevating user experience.",
          "Additional controls include `<select>` dropdowns, `<textarea>` multi-line inputs, and `<fieldset>` groups with `<legend>` captions.",
        ],
      },
      {
        id: "accessible-labeling",
        title: "Accessible Labeling with <label>",
        paragraphs: [
          "Never rely exclusively on the `placeholder` attribute for field descriptions. Screen readers may ignore placeholders, and placeholders vanish as soon as a user starts typing.",
          "Always connect a `<label>` to its respective `<input>` via matching `for` and `id` attributes. This also expands the clickable tap target for mobile touchscreens.",
        ],
        callout: {
          type: "warning",
          title: "Accessibility Warning",
          text: "Unlabeled form inputs create accessibility barriers and trigger warnings in Lighthouse and automated SEO audits.",
        },
      },
      {
        id: "client-validation",
        title: "Built-in Browser Validation",
        paragraphs: [
          "Attributes such as `required`, `pattern`, `min`, `max`, and `maxlength` enforce constraints natively before JavaScript even runs.",
          "Native validation provides instant feedback without network latency, preventing invalid requests from reaching downstream server handlers.",
        ],
      },
      {
        id: "api-integration",
        title: "Connecting HTML Forms to REST APIs",
        paragraphs: [
          "In modern frontend applications, forms are intercepted via JavaScript `event.preventDefault()` to submit asynchronous `fetch` requests to JSON REST APIs.",
          "See our backend REST guide to learn how server controllers accept and validate form payloads.",
        ],
        callout: {
          type: "tip",
          title: "Recommended Deep Dive",
          text: "Check out our guide on RESTful APIs to see how form data translates into JSON endpoints.",
        },
      },
    ],
    relatedSlugs: ["elements-and-attributes", "rest-api", "express-js"],
    prevSlug: "elements-and-attributes",
    nextSlug: "flexbox",
  },

  // ==================== CSS ====================
  {
    id: "css-flexbox",
    slug: "flexbox",
    path: "/css/flexbox",
    category: "css",
    categoryName: "CSS",
    title: "Mastering CSS Flexbox: One-Dimensional Layout Architecture",
    seoTitle: "CSS Flexbox Complete Guide | DevPath Knowledge Base",
    metaDescription:
      "Learn CSS Flexbox properties for flex containers and flex items: justify-content, align-items, flex-direction, gap, and responsive flex-wrap strategies.",
    readingTime: "9 min read",
    difficulty: "Intermediate",
    publishedDate: "2026-02-20",
    lastUpdated: "2026-03-14",
    tags: ["CSS", "Flexbox", "Layout", "Frontend", "UI Design"],
    headings: [
      { id: "flex-model-overview", title: "The Flexbox Layout Model", level: 2 },
      { id: "parent-container-properties", title: "Container Properties: Direction, Justify & Align", level: 2 },
      { id: "flex-item-properties", title: "Item Properties: Grow, Shrink & Basis", level: 2 },
      { id: "common-ui-patterns", title: "Essential Real-World UI Patterns", level: 2 },
      { id: "flexbox-vs-grid", title: "When to Choose Flexbox vs CSS Grid", level: 2 },
    ],
    intro:
      "CSS Flexible Box Layout (Flexbox) provides an efficient, predictable way to lay out, align, and distribute space among items in a container, even when their sizes are dynamic or unknown. Designed as a one-dimensional layout model, it handles rows or columns with elegance.",
    sections: [
      {
        id: "flex-model-overview",
        title: "The Flexbox Layout Model",
        paragraphs: [
          "To initiate flexbox, assign `display: flex` or `display: inline-flex` to a parent container. The container establishes two axes: the Main Axis (horizontal by default) and the Cross Axis (perpendicular to the main axis).",
          "All immediate child elements become 'flex items' and respond to alignment commands distributed along these dual axes.",
        ],
        code: {
          language: "css",
          filename: "flex-container.css",
          caption: "Establishing a flex container with modern gap spacing",
          code: `.nav-bar {
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  gap: 1.5rem;
  padding: 1rem 2rem;
}`,
        },
      },
      {
        id: "parent-container-properties",
        title: "Container Properties: Direction, Justify & Align",
        paragraphs: [
          "Understanding container properties unlocks precise control over whitespace distribution:",
        ],
        table: {
          headers: ["Property", "Common Values", "Behavior"],
          rows: [
            ["flex-direction", "row | column | row-reverse", "Defines the main axis direction."],
            ["justify-content", "flex-start | center | space-between | space-around", "Distributes free space along the main axis."],
            ["align-items", "stretch | center | flex-start | flex-end", "Aligns items across the perpendicular cross axis."],
            ["flex-wrap", "nowrap | wrap | wrap-reverse", "Allows items to break into multiple lines when space is constrained."],
          ],
        },
      },
      {
        id: "flex-item-properties",
        title: "Item Properties: Grow, Shrink & Basis",
        paragraphs: [
          "Individual items can expand or contract to fill unused room. The shorthand `flex: 1 1 0%` represents `flex-grow`, `flex-shrink`, and `flex-basis`.",
          "Using `flex-grow: 1` allows primary content areas to absorb remaining viewport width while sidebars remain fixed.",
        ],
        code: {
          language: "css",
          filename: "flex-items.css",
          caption: "Holy Grail layout item sizing with flex shorthand",
          code: `.main-content {
  flex: 1 1 0%; /* Grows to take up remaining viewport space */
}

.sidebar {
  flex: 0 0 280px; /* Fixed width sidebar, does not shrink or grow */
}`,
        },
      },
      {
        id: "common-ui-patterns",
        title: "Essential Real-World UI Patterns",
        paragraphs: [
          "Flexbox effortlessly solves age-old CSS frustrations, such as perfect vertical centering (`justify-content: center; align-items: center;`) and sticky footers that stay pinned to the bottom of sparse pages.",
        ],
        callout: {
          type: "tip",
          title: "Modern Gap Utility",
          text: "Always prefer the `gap` property over legacy margins on child items. It cleanly eliminates the need for `:last-child` negative margin hacks.",
        },
      },
      {
        id: "flexbox-vs-grid",
        title: "When to Choose Flexbox vs CSS Grid",
        paragraphs: [
          "Flexbox is ideal for one-dimensional layouts (a single row of navigation pills or a vertical column of cards). CSS Grid excels at two-dimensional layouts where both rows and columns must align simultaneously.",
          "Pairing Flexbox with responsive design media queries creates resilient interfaces across screen resolutions.",
        ],
      },
    ],
    relatedSlugs: ["responsive-design", "elements-and-attributes", "dom-manipulation"],
    prevSlug: "forms",
    nextSlug: "responsive-design",
  },

  {
    id: "css-responsive-design",
    slug: "responsive-design",
    path: "/css/responsive-design",
    category: "css",
    categoryName: "CSS",
    title: "Responsive Web Design: Media Queries, Fluid Units, and Mobile-First Architecture",
    seoTitle: "Responsive Web Design Tutorial | DevPath Knowledge Base",
    metaDescription:
      "A comprehensive guide to mobile-first responsive web design, CSS media queries, fluid typography with clamp(), and responsive viewport configuration.",
    readingTime: "8 min read",
    difficulty: "Intermediate",
    publishedDate: "2026-02-22",
    lastUpdated: "2026-03-15",
    tags: ["CSS", "Responsive", "Mobile-First", "Tailwind", "SEO"],
    headings: [
      { id: "mobile-first-mindset", title: "The Mobile-First Philosophy", level: 2 },
      { id: "viewport-meta-tag", title: "Configuring the Viewport Meta Tag", level: 2 },
      { id: "media-queries", title: "Modern CSS Media Queries & Breakpoints", level: 2 },
      { id: "fluid-units-clamp", title: "Fluid Sizing with clamp(), min(), and max()", level: 2 },
      { id: "seo-impact-mobile", title: "Mobile-First Indexing & Google SEO", level: 2 },
    ],
    intro:
      "Modern users access websites across smartphones, foldable screens, tablets, ultra-wide desktop monitors, and television displays. Responsive Web Design (RWD) is the design paradigm that ensures your application automatically adapts its layout and typography to any screen size without degrading readability.",
    sections: [
      {
        id: "mobile-first-mindset",
        title: "The Mobile-First Philosophy",
        paragraphs: [
          "Mobile-first design involves writing the baseline CSS rules for small screens first, then progressively enhancing the UI for wider screens using `min-width` media queries.",
          "This approach avoids downloading bloated desktop assets onto resource-constrained mobile hardware and ensures core content is readily accessible on smaller viewports.",
        ],
      },
      {
        id: "viewport-meta-tag",
        title: "Configuring the Viewport Meta Tag",
        paragraphs: [
          "Without the viewport meta tag, mobile browsers assume they are rendering a 980px desktop document and scale down the page, resulting in unreadable microscopic text.",
          "Every modern HTML template must include this essential meta declaration within the `<head>` section.",
        ],
        code: {
          language: "html",
          filename: "viewport-tag.html",
          caption: "Standard responsive viewport meta configuration",
          code: `<meta name="viewport" content="width=device-width, initial-scale=1.0" />`,
        },
      },
      {
        id: "media-queries",
        title: "Modern CSS Media Queries & Breakpoints",
        paragraphs: [
          "Media queries query the client's screen dimensions, color scheme preference (`prefers-color-scheme`), and interaction capabilities (`hover: hover`).",
          "Standard industry breakpoints typically follow standard screen bands:",
        ],
        code: {
          language: "css",
          filename: "responsive-breakpoints.css",
          caption: "Mobile-first CSS media queries with modern range syntax",
          code: `/* Base styles: Mobile phones (< 640px) */
.container {
  padding: 1rem;
}

/* Tablet (>= 640px) */
@media (min-width: 640px) {
  .container {
    padding: 1.5rem;
  }
}

/* Desktop (>= 1024px) */
@media (min-width: 1024px) {
  .container {
    padding: 2rem;
    max-width: 1200px;
    margin: 0 auto;
  }
}`,
        },
      },
      {
        id: "fluid-units-clamp",
        title: "Fluid Sizing with clamp(), min(), and max()",
        paragraphs: [
          "Instead of writing dozens of discrete media queries for text sizes, modern CSS provides mathematical functions like `clamp(MIN, PREFERRED, MAX)`.",
          "Fluid typography smoothly scales as the browser window resizes, maintaining optimal proportion without sudden layout jumps.",
        ],
        code: {
          language: "css",
          filename: "fluid-typography.css",
          caption: "Smooth fluid headings using clamp()",
          code: `h1.hero-title {
  /* Scales between 2rem on mobile and 4rem on desktop */
  font-size: clamp(2rem, 5vw + 1rem, 4rem);
  line-height: 1.15;
}`,
        },
      },
      {
        id: "seo-impact-mobile",
        title: "Mobile-First Indexing & Google SEO",
        paragraphs: [
          "Google's search crawler evaluates pages almost exclusively via its smartphone user agent (Mobile-First Indexing). If your navigation links or article sections are hidden or broken on mobile, they will not be indexed properly.",
          "Ensuring responsive layout fidelity directly benefits your search rank and internal-link graph discovery.",
        ],
        callout: {
          type: "note",
          title: "Technical SEO Note",
          text: "Explore our Technical SEO Guide to see how responsive rendering affects crawl efficiency and Core Web Vitals.",
        },
      },
    ],
    relatedSlugs: ["flexbox", "technical-seo", "elements-and-attributes"],
    prevSlug: "flexbox",
    nextSlug: "functions",
  },

  // ==================== JAVASCRIPT ====================
  {
    id: "js-functions",
    slug: "functions",
    path: "/javascript/functions",
    category: "javascript",
    categoryName: "JavaScript",
    title: "JavaScript Functions: Declarations, Expressions, Closures, and Async Execution",
    seoTitle: "JavaScript Functions In-Depth Guide | DevPath Knowledge Base",
    metaDescription:
      "A deep dive into JavaScript functions: arrow functions, higher-order patterns, closures, lexical scoping, and async/await execution pipelines.",
    readingTime: "10 min read",
    difficulty: "Intermediate",
    publishedDate: "2026-02-25",
    lastUpdated: "2026-03-18",
    tags: ["JavaScript", "ES6", "Async", "Closures", "Programming"],
    headings: [
      { id: "function-declarations-vs-expressions", title: "Declarations vs Arrow Expressions", level: 2 },
      { id: "scope-and-closures", title: "Lexical Scope and Closures Explained", level: 2 },
      { id: "higher-order-functions", title: "Higher-Order Functions & Array Methods", level: 2 },
      { id: "async-await-promises", title: "Asynchronous Execution: Promises & Async/Await", level: 2 },
      { id: "best-practices", title: "Clean Code & Functional Patterns", level: 2 },
    ],
    intro:
      "Functions are the primary modular units of computation in JavaScript. Beyond simple input-to-output mapping, JavaScript functions are first-class citizens: they can be assigned to variables, passed as arguments to other functions, returned dynamically, and bound to execution contexts.",
    sections: [
      {
        id: "function-declarations-vs-expressions",
        title: "Declarations vs Arrow Expressions",
        paragraphs: [
          "Function declarations are hoisted to the top of their containing scope, allowing them to be invoked before they are defined in source order.",
          "Arrow functions, introduced in ES6, provide concise syntax and lexically bind the `this` keyword from their outer lexical context.",
        ],
        code: {
          language: "javascript",
          filename: "functions-comparison.js",
          caption: "Comparing classic declarations with modern arrow functions",
          code: `// Traditional Function Declaration (Hoisted)
function calculateRelevanceScore(inDegree, clickDepth) {
  return (inDegree * 1.5) / (clickDepth + 1);
}

// Modern Arrow Function Expression (Lexical this)
const filterOrphanNodes = (nodes) => nodes.filter(node => node.inDegree === 0);`,
        },
      },
      {
        id: "scope-and-closures",
        title: "Lexical Scope and Closures Explained",
        paragraphs: [
          "A closure is the combination of a function bundled together with references to its surrounding lexical state. Closures give an inner function access to an outer function's scope even after the outer function has returned.",
          "Closures are fundamental for data encapsulation, stateful factory functions, and debounced search inputs.",
        ],
        code: {
          language: "javascript",
          filename: "search-debounce.js",
          caption: "Stateful search debounce mechanism utilizing closure",
          code: `function createDebouncedSearch(callback, delayMs = 300) {
  let timerId = null; // Enclosed state variable
  
  return function (...args) {
    clearTimeout(timerId);
    timerId = setTimeout(() => {
      callback.apply(this, args);
    }, delayMs);
  };
}`,
        },
        callout: {
          type: "tip",
          title: "Real-World Application",
          text: "Notice how our client-side search bar leverages closure debouncing to prevent excessive filtering re-renders on keystroke.",
        },
      },
      {
        id: "higher-order-functions",
        title: "Higher-Order Functions & Array Methods",
        paragraphs: [
          "Higher-order functions either accept other functions as parameters or return them. Methods like `map()`, `filter()`, `reduce()`, and `find()` enable immutable, declarative data transformations.",
          "Functional pipelines produce readable code without manual `for` loops or index mutation bugs.",
        ],
      },
      {
        id: "async-await-promises",
        title: "Asynchronous Execution: Promises & Async/Await",
        paragraphs: [
          "JavaScript runs on a single-threaded event loop. Long-running network queries or file operations are managed asynchronously using Promises.",
          "The `async/await` syntax allows asynchronous operations to be written with the linear readability of synchronous code while maintaining non-blocking performance.",
        ],
        code: {
          language: "javascript",
          filename: "async-fetch.js",
          caption: "Asynchronous API fetching with structured error handling",
          code: `async function fetchTopicData(topicSlug) {
  try {
    const response = await fetch(\`/api/topics/\${topicSlug}\`);
    if (!response.ok) {
      throw new Error(\`HTTP error! status: \${response.status}\`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Failed to load topic:", error);
    return null;
  }
}`,
        },
      },
      {
        id: "best-practices",
        title: "Clean Code & Functional Patterns",
        paragraphs: [
          "Strive for pure functions that produce no side effects and return identical results for identical inputs. Pure functions simplify unit testing, refactoring, and caching.",
          "Pair your function mastery with DOM manipulation techniques to build rich client-side interactivity.",
        ],
      },
    ],
    relatedSlugs: ["dom-manipulation", "express-js", "rest-api"],
    prevSlug: "responsive-design",
    nextSlug: "dom-manipulation",
  },

  {
    id: "js-dom-manipulation",
    slug: "dom-manipulation",
    path: "/javascript/dom-manipulation",
    category: "javascript",
    categoryName: "JavaScript",
    title: "Document Object Model (DOM) Manipulation: Events, Selection, and Dynamic Rendering",
    seoTitle: "DOM Manipulation & Events Guide | DevPath Knowledge Base",
    metaDescription:
      "Learn how to select DOM elements, handle user events, modify CSS classes, render dynamic nodes, and avoid costly layout thrashing.",
    readingTime: "9 min read",
    difficulty: "Intermediate",
    publishedDate: "2026-02-28",
    lastUpdated: "2026-03-20",
    tags: ["JavaScript", "DOM", "Events", "Frontend", "Performance"],
    headings: [
      { id: "understanding-the-dom", title: "Understanding the DOM Hierarchy", level: 2 },
      { id: "query-selectors", title: "Selecting Nodes: querySelector vs getElementById", level: 2 },
      { id: "modifying-nodes", title: "Modifying Content, Attributes, and Classes", level: 2 },
      { id: "event-delegation", title: "Event Bubbling and Event Delegation", level: 2 },
      { id: "rendering-performance", title: "Performance: Avoiding Layout Thrashing", level: 2 },
    ],
    intro:
      "The Document Object Model (DOM) is an object-oriented representation of the webpage, allowing scripts to update content, structure, and styles in real time. Manipulating the DOM efficiently is essential for smooth user experiences, animations, and responsive interactions.",
    sections: [
      {
        id: "understanding-the-dom",
        title: "Understanding the DOM Hierarchy",
        paragraphs: [
          "When an HTML document is parsed by the browser, every tag becomes an element node, attributes become attribute nodes, and text becomes text nodes. These nodes form an inverted tree starting from the `document` root object.",
        ],
      },
      {
        id: "query-selectors",
        title: "Selecting Nodes: querySelector vs getElementById",
        paragraphs: [
          "`document.querySelector()` and `document.querySelectorAll()` accept any valid CSS selector string, offering maximum flexibility.",
          "`document.getElementById()` offers optimized lookup speed when querying known unique element identifiers.",
        ],
        code: {
          language: "javascript",
          filename: "selectors.js",
          caption: "Selecting single and multiple DOM nodes with CSS selectors",
          code: `// Single element match
const primaryNav = document.querySelector("#primary-navigation");

// NodeList of all article cards
const cards = document.querySelectorAll(".article-card");
cards.forEach(card => {
  card.classList.add("interactive-focus");
});`,
        },
      },
      {
        id: "modifying-nodes",
        title: "Modifying Content, Attributes, and Classes",
        paragraphs: [
          "Prefer `textContent` over `innerHTML` when inserting text to protect against Cross-Site Scripting (XSS) vulnerabilities.",
          "Use the `classList` API (`add()`, `remove()`, `toggle()`, `contains()`) to manipulate styling cleanly via CSS classes rather than setting inline styles directly.",
        ],
        code: {
          language: "javascript",
          filename: "class-toggle.js",
          caption: "Toggling active state on mobile navigation drawer",
          code: `const menuButton = document.querySelector("#menu-toggle");
const mobileDrawer = document.querySelector("#mobile-drawer");

menuButton.addEventListener("click", () => {
  const isExpanded = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isExpanded));
  mobileDrawer.classList.toggle("open");
});`,
        },
      },
      {
        id: "event-delegation",
        title: "Event Bubbling and Event Delegation",
        paragraphs: [
          "Events propagate up the DOM tree from child to parent (event bubbling). Event delegation takes advantage of this by attaching a single event listener to a common ancestor instead of hundreds of listeners to individual child items.",
          "This pattern conserves browser memory and automatically supports dynamically added child elements.",
        ],
        callout: {
          type: "important",
          title: "Memory Efficiency",
          text: "Event delegation is crucial in search lists or data tables where items are dynamically filtered and re-rendered frequently.",
        },
      },
      {
        id: "rendering-performance",
        title: "Performance: Avoiding Layout Thrashing",
        paragraphs: [
          "Interleaving DOM reads (such as `offsetWidth`) with DOM writes (such as `style.width = '100px'`) forces the browser to synchronously recalculate layout repeatedly, causing stutter and frame drops.",
          "Batch your DOM updates or use `DocumentFragment` when inserting multiple elements.",
        ],
      },
    ],
    relatedSlugs: ["functions", "flexbox", "elements-and-attributes"],
    prevSlug: "functions",
    nextSlug: "express-js",
  },

  // ==================== BACKEND ====================
  {
    id: "backend-express-js",
    slug: "express-js",
    path: "/backend/express-js",
    category: "backend",
    categoryName: "Backend Development",
    title: "Express.js Architecture: Middleware Pipelines, Routing, and Error Handling",
    seoTitle: "Express.js Backend Framework Guide | DevPath Knowledge Base",
    metaDescription:
      "A complete guide to Express.js server architecture: HTTP routing, modular middleware chains, CORS, JSON parsing, and centralized error handling.",
    readingTime: "11 min read",
    difficulty: "Advanced",
    publishedDate: "2026-03-02",
    lastUpdated: "2026-03-22",
    tags: ["Backend", "Node.js", "Express", "APIs", "JavaScript"],
    headings: [
      { id: "what-is-express", title: "Introduction to Express.js & Node.js", level: 2 },
      { id: "middleware-pipeline", title: "The Middleware Pattern Demystified", level: 2 },
      { id: "modular-routing", title: "Modular Route Handlers with express.Router", level: 2 },
      { id: "centralized-errors", title: "Centralized Error Handling Architecture", level: 2 },
      { id: "full-server-example", title: "Production-Ready Express Starter Example", level: 2 },
    ],
    intro:
      "Express.js is the minimalist, unopinionated web framework for Node.js. It simplifies HTTP server creation by organizing incoming requests into an extensible pipeline of middleware functions and route handlers. It remains the backbone of thousands of high-traffic production APIs.",
    sections: [
      {
        id: "what-is-express",
        title: "Introduction to Express.js & Node.js",
        paragraphs: [
          "While Node.js provides a native `http` module, writing raw servers requires manually parsing query strings, chunking streaming request bodies, and maintaining brittle routing tables.",
          "Express wraps Node's native HTTP objects (`req` and `res`) with convenient utility methods like `res.json()`, `res.status()`, and parameter extraction.",
        ],
      },
      {
        id: "middleware-pipeline",
        title: "The Middleware Pattern Demystified",
        paragraphs: [
          "Middleware functions have access to the request object (`req`), response object (`res`), and the `next` function in the application’s request-response cycle.",
          "Middleware executes sequentially. Calling `next()` hands off control to the subsequent handler; omitting `next()` terminates the pipeline.",
        ],
        code: {
          language: "javascript",
          filename: "middleware-sample.js",
          caption: "Custom logger and authorization middleware",
          code: `// Request logging middleware
const requestLogger = (req, res, next) => {
  const timestamp = new Date().toISOString();
  console.log(\`[\${timestamp}] \${req.method} \${req.originalUrl}\`);
  next(); // Pass control to next handler
};

// Application-level registration
app.use(express.json());
app.use(requestLogger);`,
        },
      },
      {
        id: "modular-routing",
        title: "Modular Route Handlers with express.Router",
        paragraphs: [
          "Rather than registering all routes in a single monolithic file, `express.Router()` allows you to group related endpoints (e.g., `/api/articles`, `/api/seo-graph`, `/api/users`) into discrete, testable route modules.",
        ],
        code: {
          language: "javascript",
          filename: "routes/articles.js",
          caption: "Modular routing controller for knowledge base articles",
          code: `const express = require("express");
const router = express.Router();

// GET /api/articles
router.get("/", (req, res) => {
  res.json({ success: true, count: 8, data: [] });
});

// GET /api/articles/:slug
router.get("/:slug", (req, res) => {
  const { slug } = req.params;
  res.json({ slug, status: "loaded" });
});

module.exports = router;`,
        },
      },
      {
        id: "centralized-errors",
        title: "Centralized Error Handling Architecture",
        paragraphs: [
          "Express identifies error-handling middleware by its explicit four-argument signature: `(err, req, res, next)`. Any error passed to `next(err)` skips normal routes and lands directly in this centralized catcher.",
          "This guarantees that sensitive stack traces are concealed in production while consistent JSON error envelopes are returned to client frontends.",
        ],
        callout: {
          type: "note",
          title: "Safety First",
          text: "Never leak internal database errors or credentials in API responses.",
        },
      },
      {
        id: "full-server-example",
        title: "Production-Ready Express Starter Example",
        paragraphs: [
          "Here is an integrated illustration combining JSON parsing, security headers, modular routes, and error trapping.",
        ],
        code: {
          language: "javascript",
          filename: "server.js",
          caption: "Complete Express server setup",
          code: `const express = require("express");
const app = express();
const PORT = process.env.PORT || 4000;

app.use(express.json());

app.get("/health", (req, res) => {
  res.status(200).json({ status: "healthy", timestamp: Date.now() });
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Internal Server Error" });
});

app.listen(PORT, () => console.log(\`Server listening on port \${PORT}\`));`,
        },
      },
    ],
    relatedSlugs: ["rest-api", "functions", "forms"],
    prevSlug: "dom-manipulation",
    nextSlug: "rest-api",
  },

  {
    id: "backend-rest-api",
    slug: "rest-api",
    path: "/backend/rest-api",
    category: "backend",
    categoryName: "Backend Development",
    title: "RESTful API Design: HTTP Verbs, Resource Naming, Status Codes, and Idempotency",
    seoTitle: "RESTful API Design Architecture | DevPath Knowledge Base",
    metaDescription:
      "A comprehensive architectural guide to RESTful APIs: proper HTTP methods, status code semantics, statelessness, caching headers, and versioning.",
    readingTime: "10 min read",
    difficulty: "Advanced",
    publishedDate: "2026-03-05",
    lastUpdated: "2026-03-24",
    tags: ["Backend", "REST", "HTTP", "Architecture", "APIs"],
    headings: [
      { id: "core-principles-rest", title: "The Six Architectural Constraints of REST", level: 2 },
      { id: "resource-uri-design", title: "Resource-Oriented URI Design", level: 2 },
      { id: "http-verbs-idempotency", title: "HTTP Verbs and Idempotency Rules", level: 2 },
      { id: "status-codes", title: "Mastering HTTP Status Code Families", level: 2 },
      { id: "pagination-filtering", title: "Handling Pagination, Sorting, and Filtering", level: 2 },
    ],
    intro:
      "Representational State Transfer (REST) is an architectural style for distributed hypermedia systems. RESTful APIs utilize standard HTTP protocol features to expose resources, manipulate entity state, and enable seamless interoperability across web and mobile clients.",
    sections: [
      {
        id: "core-principles-rest",
        title: "The Six Architectural Constraints of REST",
        paragraphs: [
          "Coined by Roy Fielding in his 2000 doctoral dissertation, REST mandates six architectural constraints: Client-Server separation, Statelessness, Cacheability, Uniform Interface, Layered System, and Code-on-Demand (optional).",
          "Statelessness ensures that every HTTP request contains all necessary credentials and context needed for the server to process it without relying on stored session affinity.",
        ],
      },
      {
        id: "resource-uri-design",
        title: "Resource-Oriented URI Design",
        paragraphs: [
          "URIs should represent nouns (resources) rather than verbs (actions). Let HTTP verbs specify the intended action instead of cluttering URIs with verbs like `/getArticle` or `/deleteUser`.",
        ],
        table: {
          headers: ["Method", "URI Endpoint", "Intended Operation"],
          rows: [
            ["GET", "/articles", "Retrieve a collection of articles"],
            ["POST", "/articles", "Create a new article resource"],
            ["GET", "/articles/101", "Retrieve single article by ID or slug"],
            ["PUT", "/articles/101", "Completely replace article 101"],
            ["PATCH", "/articles/101", "Partially update specific fields of article 101"],
            ["DELETE", "/articles/101", "Remove article 101"],
          ],
        },
      },
      {
        id: "http-verbs-idempotency",
        title: "HTTP Verbs and Idempotency Rules",
        paragraphs: [
          "An HTTP method is idempotent if making multiple identical requests has the exact same side effect on the server as making a single request.",
          "`GET`, `HEAD`, `PUT`, and `DELETE` are idempotent. `POST` is non-idempotent because submitting it multiple times creates duplicate records.",
        ],
        code: {
          language: "json",
          filename: "api-response.json",
          caption: "Standardized REST JSON envelope pattern",
          code: `{
  "status": "success",
  "data": {
    "id": "art-09",
    "title": "REST API Architecture",
    "slug": "rest-api",
    "viewCount": 1420
  },
  "links": {
    "self": "https://api.devpath.local/v1/articles/rest-api",
    "topicHub": "https://api.devpath.local/v1/topics/backend"
  }
}`,
        },
      },
      {
        id: "status-codes",
        title: "Mastering HTTP Status Code Families",
        paragraphs: [
          "Leverage standard status codes so clients and caching proxies instantly understand response states:",
          "• 200 OK: Standard success.\n• 201 Created: Entity successfully created via POST.\n• 400 Bad Request: Malformed payload or validation error.\n• 401 Unauthorized vs 403 Forbidden: Identity missing vs identity recognized but permission denied.\n• 404 Not Found: Resource does not exist.\n• 500 Internal Error: Unhandled server exception.",
        ],
      },
      {
        id: "pagination-filtering",
        title: "Handling Pagination, Sorting, and Filtering",
        paragraphs: [
          "Large dataset queries should always be paginated to safeguard server memory and speed up response time. Query parameters like `?page=2&limit=20&sort=-createdAt` are the recognized standard.",
        ],
        callout: {
          type: "tip",
          title: "Architecture Continuity",
          text: "Combine REST API principles with Express.js middleware to build scalable, documented endpoints.",
        },
      },
    ],
    relatedSlugs: ["express-js", "forms", "technical-seo"],
    prevSlug: "express-js",
    nextSlug: undefined,
  },
];

// ==================== GUIDES ====================
export const GUIDES: Guide[] = [
  {
    id: "guide-beginner-roadmap",
    slug: "beginner-roadmap",
    path: "/guides/beginner-roadmap",
    category: "guides",
    categoryName: "Learning Guides",
    title: "The 2026 Beginner Web Developer Learning Roadmap",
    seoTitle: "Web Development Roadmap for Beginners | DevPath",
    metaDescription:
      "A step-by-step sequential learning roadmap from HTML basics, modern CSS layouts, and JavaScript fundamentals to full-stack backend APIs and web deployment.",
    readingTime: "12 min read",
    difficulty: "Beginner",
    publishedDate: "2026-01-10",
    lastUpdated: "2026-03-25",
    targetAudience: "Aspiring software engineers, college students, and self-taught developers",
    tags: ["Roadmap", "Career", "Frontend", "Backend", "Fullstack"],
    headings: [
      { id: "roadmap-overview", title: "Roadmap Progression Overview", level: 2 },
      { id: "phase-1-markup-style", title: "Phase 1: Semantic Markup & Modern Styling", level: 2 },
      { id: "phase-2-javascript", title: "Phase 2: Core JavaScript & Reactive DOM", level: 2 },
      { id: "phase-3-backend-apis", title: "Phase 3: Server Architecture & REST APIs", level: 2 },
      { id: "phase-4-seo-performance", title: "Phase 4: Technical SEO & Production Deployment", level: 2 },
      { id: "study-plan", title: "Recommended 16-Week Weekly Study Schedule", level: 2 },
    ],
    intro:
      "Becoming a confident web developer does not require memorizing every library or framework. Instead, real mastery stems from a deliberate sequence: understanding how the browser parses markup, how CSS styles the layout, how JavaScript manipulates runtime state, and how servers persist data.",
    sections: [
      {
        id: "roadmap-overview",
        title: "Roadmap Progression Overview",
        paragraphs: [
          "The most common mistake beginners make is jumping into advanced frameworks like React, Next.js, or Docker before cementing core web fundamentals. When things break, they lack the foundational debugging intuition to diagnose the root cause.",
          "DevPath recommends a progressive four-phase pipeline designed to build lasting mental models.",
        ],
      },
      {
        id: "phase-1-markup-style",
        title: "Phase 1: Semantic Markup & Modern Styling",
        paragraphs: [
          "Start by writing valid, accessible HTML. Focus on document semantics, proper header hierarchies (`h1` through `h6`), and structured forms.",
          "Next, dive into CSS. Avoid pixel-precise coordinate hacking; master Flexbox and CSS Grid layouts alongside mobile-first media queries.",
        ],
        code: {
          language: "text",
          filename: "phase-1-checklist.txt",
          caption: "Core competencies to check off before moving to JavaScript",
          code: `[x] HTML semantic tags (<main>, <article>, <section>, <nav>)
[x] Accessible form markup (<label for="...">, validation attributes)
[x] CSS Box Model (content, padding, border, margin)
[x] Flexbox alignment (justify-content, align-items, flex-wrap)
[x] Mobile-first media queries and responsive units (rem, clamp)`,
        },
      },
      {
        id: "phase-2-javascript",
        title: "Phase 2: Core JavaScript & Reactive DOM",
        paragraphs: [
          "JavaScript transforms static markup into living, interactive software. Focus deeply on closures, scope, array methods (`map`, `filter`, `reduce`), and asynchronous programming (`Promises` and `async/await`).",
          "Practice DOM manipulation by building small interactive widgets without third-party libraries: search filters, modal dialogues, accordion menus, and calculators.",
        ],
      },
      {
        id: "phase-3-backend-apis",
        title: "Phase 3: Server Architecture & REST APIs",
        paragraphs: [
          "Once comfortable with client-side code, learn how backend servers operate. Install Node.js, initialize an Express.js server, and design RESTful endpoints with appropriate HTTP methods and status codes.",
          "Learn how client frontends interact with backend APIs via `fetch()` and CORS.",
        ],
      },
      {
        id: "phase-4-seo-performance",
        title: "Phase 4: Technical SEO & Production Deployment",
        paragraphs: [
          "A great web application is useless if search engines cannot index it or if page load speed drives visitors away. Learn metadata configuration, XML sitemaps, semantic crawlability, and internal-link graph structures.",
        ],
        callout: {
          type: "tip",
          title: "SEO Focus",
          text: "Review our Technical SEO Guide to see how link topology and click depth influence search engine rankings.",
        },
      },
      {
        id: "study-plan",
        title: "Recommended 16-Week Weekly Study Schedule",
        paragraphs: [
          "Consistency triumphs over intensity. Dedicating 8 to 12 focused hours per week will carry you through this curriculum smoothly:",
        ],
        table: {
          headers: ["Weeks", "Topic Focus", "Milestone Project"],
          rows: [
            ["1 - 4", "HTML5 & Responsive CSS", "Accessible Documentation Hub or Product Landing Page"],
            ["5 - 8", "JavaScript ES6+ & DOM", "Interactive Task Tracker with Client-side Search"],
            ["9 - 12", "Node.js & Express REST APIs", "Full-stack Knowledge Base API with CRUD operations"],
            ["13 - 16", "Internal Links, SEO & Deployment", "Production-grade portfolio deployed to CDN with complete SEO audit"],
          ],
        },
      },
    ],
    relatedSlugs: ["frontend-vs-backend", "technical-seo", "elements-and-attributes", "express-js"],
    prevSlug: undefined,
    nextSlug: "frontend-vs-backend",
  },

  {
    id: "guide-frontend-vs-backend",
    slug: "frontend-vs-backend",
    path: "/guides/frontend-vs-backend",
    category: "guides",
    categoryName: "Learning Guides",
    title: "Frontend vs Backend: Architecture, Responsibilities, and Data Flow",
    seoTitle: "Frontend vs Backend Engineering Comparison | DevPath",
    metaDescription:
      "A comprehensive comparison between frontend client architecture and backend server systems: responsibilities, tech stacks, protocols, and data exchange.",
    readingTime: "10 min read",
    difficulty: "Beginner",
    publishedDate: "2026-01-20",
    lastUpdated: "2026-03-26",
    targetAudience: "Developers clarifying system architecture boundaries",
    tags: ["Architecture", "Frontend", "Backend", "Fullstack", "APIs"],
    headings: [
      { id: "defining-the-boundary", title: "Defining the Client-Server Boundary", level: 2 },
      { id: "frontend-responsibilities", title: "Frontend Responsibilities: UX & Rendering", level: 2 },
      { id: "backend-responsibilities", title: "Backend Responsibilities: Business Logic & Persistence", level: 2 },
      { id: "data-exchange-protocol", title: "How They Talk: The HTTP/JSON Bridge", level: 2 },
      { id: "choosing-your-focus", title: "Choosing Your Path: Frontend, Backend, or Fullstack", level: 2 },
    ],
    intro:
      "Every web application operates as a distributed dialogue between two distinct domains: the frontend (client-side) running directly inside user web browsers, and the backend (server-side) executing on centralized servers or cloud runtimes. Understanding their complementary roles is critical for modern software design.",
    sections: [
      {
        id: "defining-the-boundary",
        title: "Defining the Client-Server Boundary",
        paragraphs: [
          "The frontend represents everything the user touches, sees, and interacts with: layouts, animations, form inputs, typography, and responsive views.",
          "The backend represents everything behind the curtain: database queries, business transactions, authentication checks, computational workloads, and file storage.",
        ],
      },
      {
        id: "frontend-responsibilities",
        title: "Frontend Responsibilities: UX & Rendering",
        paragraphs: [
          "Frontend developers focus on client performance, accessibility (a11y), responsive breakpoints, and instantaneous user feedback.",
          "Primary technologies include HTML for semantics, CSS for visual presentation, and JavaScript/TypeScript for dynamic interaction.",
        ],
        table: {
          headers: ["Dimension", "Frontend (Client)", "Backend (Server)"],
          rows: [
            ["Execution Environment", "User's browser (Chrome, Safari, Firefox)", "Server runtime (Node.js, Go, Python, Java)"],
            ["Primary Goal", "Usability, visual hierarchy, responsiveness, accessibility", "Data integrity, security, persistence, scalability"],
            ["Languages", "HTML, CSS, JavaScript, TypeScript", "TypeScript, Python, Go, Rust, Java, SQL"],
            ["Security Model", "Public/Untrusted environment (code is visible)", "Private/Secure environment (secrets & DB keys)"],
          ],
        },
      },
      {
        id: "backend-responsibilities",
        title: "Backend Responsibilities: Business Logic & Persistence",
        paragraphs: [
          "The backend must never trust user input originating from the client. It verifies permissions, executes database transactions, hashes passwords, and coordinates third-party services.",
          "Frameworks like Express.js simplify defining routes, middleware, and database connections.",
        ],
      },
      {
        id: "data-exchange-protocol",
        title: "How They Talk: The HTTP/JSON Bridge",
        paragraphs: [
          "The client and server communicate via HTTP requests and responses. The client dispatches a request (e.g. `GET /api/articles`), and the server replies with a standardized JSON payload and status code.",
        ],
        code: {
          language: "json",
          filename: "http-payload.json",
          caption: "JSON data payload bridging client and server",
          code: `{
  "userId": "usr_99",
  "action": "FETCH_TOPIC",
  "payload": {
    "category": "css",
    "slug": "flexbox"
  }
}`,
        },
      },
      {
        id: "choosing-your-focus",
        title: "Choosing Your Path: Frontend, Backend, or Fullstack",
        paragraphs: [
          "If you love visual craft, animations, micro-interactions, and human-computer design, lean into frontend development.",
          "If you love data modeling, distributed systems, algorithms, and security architecture, backend is your calling.",
          "Full-stack developers bridge both disciplines, orchestrating the entire lifecycle from database row to rendered pixel.",
        ],
      },
    ],
    relatedSlugs: ["beginner-roadmap", "technical-seo", "express-js", "flexbox"],
    prevSlug: "beginner-roadmap",
    nextSlug: "technical-seo",
  },

  {
    id: "guide-technical-seo",
    slug: "technical-seo",
    path: "/guides/technical-seo",
    category: "guides",
    categoryName: "Learning Guides",
    title: "Technical SEO & Internal-Link Graph Optimization: Academic Framework",
    seoTitle: "Technical SEO & Internal Link Graph Optimization | DevPath",
    metaDescription:
      "The academic foundation for our SEO project: PageRank mechanics, crawl budget efficiency, click depth reduction, orphan page resolution, and anchor text quality.",
    readingTime: "13 min read",
    difficulty: "Advanced",
    publishedDate: "2026-02-01",
    lastUpdated: "2026-03-27",
    targetAudience: "SEO researchers, university project evaluators, and web developers",
    tags: ["SEO", "Graph Theory", "PageRank", "Internal Links", "Information Architecture"],
    headings: [
      { id: "project-thesis", title: "Project Thesis & Research Objective", level: 2 },
      { id: "graph-theory-foundations", title: "Graph Theory Foundations of Web Crawling", level: 2 },
      { id: "pagerank-flow", title: "Internal Link Equity & PageRank Flow Mechanics", level: 2 },
      { id: "orphan-nodes-click-depth", title: "Resolving Orphan Nodes and Minimizing Click Depth", level: 2 },
      { id: "anchor-text-strategies", title: "Descriptive Anchor Text vs Generic Anchors", level: 2 },
      { id: "evaluation-dashboard-guide", title: "Interpreting the DevPath SEO Dashboard", level: 2 },
    ],
    intro:
      "This guide details the academic and architectural basis for our college Search Engine Optimization project, titled 'Internal-Link Graph Optimization for a Knowledge Base'. It explains how internal hyperlink structures dictate search engine crawl accessibility, indexation depth, and organic ranking signals.",
    sections: [
      {
        id: "project-thesis",
        title: "Project Thesis & Research Objective",
        paragraphs: [
          "Traditional web publishing often treats internal links as an afterthought, leading to deep click hierarchies (click depth > 4), isolated orphan pages, and diluted link equity.",
          "Our research demonstrates that by modeling a documentation knowledge base as a directed graph G = (V, E)—where vertices V represent web pages and directed edges E represent contextual hyperlinks—we can mathematically optimize PageRank distribution, reduce average crawl depth by over 45%, and eliminate orphan nodes entirely.",
        ],
        callout: {
          type: "important",
          title: "Core Project Benchmark",
          text: "In our baseline dataset, 2 out of 11 pages were completely unreachable (click depth = infinity). After graph optimization, zero orphan pages remain and the maximum click depth dropped from 5 to 2.",
        },
      },
      {
        id: "graph-theory-foundations",
        title: "Graph Theory Foundations of Web Crawling",
        paragraphs: [
          "Web crawlers like Googlebot traverse the internet using graph search algorithms (typically a prioritized breadth-first search). A page can only be crawled and indexed if a directed path exists from a known seed page (such as the homepage or an XML sitemap).",
          "When a page has an in-degree of zero (`inDegree = 0`), it is an orphan node. Search crawlers will never discover it via link traversal alone.",
        ],
        code: {
          language: "text",
          filename: "graph-definitions.txt",
          caption: "Mathematical definition of internal link graph metrics",
          code: `Directed Graph: G = (V, E)
V = { Homepage, Topic Hubs, Articles, Guides }
E = { (u, v) : Page u contains an <a> tag linking to Page v }

In-Degree(v)  = |{ u in V : (u, v) in E }|  (Incoming links to v)
Out-Degree(u) = |{ v in V : (u, v) in E }|  (Outgoing links from u)
ClickDepth(v) = min length of directed path from Seed Node (Homepage) to v`,
        },
      },
      {
        id: "pagerank-flow",
        title: "Internal Link Equity & PageRank Flow Mechanics",
        paragraphs: [
          "PageRank models a random surfer who traverses links with probability d (damping factor, typically 0.85) and teleports to a random page with probability (1 - d).",
          "High-authority pages (such as the homepage) distribute their equity to the pages they link to. Strategic two-way linking between related articles redistributes equity to high-value educational content without diluting top-level hubs.",
        ],
      },
      {
        id: "orphan-nodes-click-depth",
        title: "Resolving Orphan Nodes and Minimizing Click Depth",
        paragraphs: [
          "Click depth is the minimum number of clicks required for a user or spider to reach a given page starting from the homepage.",
          "Research shows that pages with a click depth greater than 3 suffer significant drops in organic crawl frequency. Our optimization strategy introduces two key interventions: (1) Category Topic Hubs acting as central distribution routers, and (2) Contextual 'Related Articles' matrices connecting lateral tutorials across topics.",
        ],
      },
      {
        id: "anchor-text-strategies",
        title: "Descriptive Anchor Text vs Generic Anchors",
        paragraphs: [
          "Anchor text passes topical relevance signals to search algorithms. Anchor labels like 'click here' or 'read more' pass zero semantic value.",
          "DevPath replaces all generic anchors with descriptive, keyword-rich labels like 'Learn CSS Flexbox Layouts' and 'Express.js Middleware Architecture'.",
        ],
        table: {
          headers: ["Anchor Type", "Baseline Example", "Optimized Replacement", "Algorithmic Impact"],
          rows: [
            ["Generic -> Descriptive", "Click here", "Explore our complete Flexbox guide", "Passes topical keyword relevance"],
            ["Bare URL -> Text", "/css/responsive-design", "Master Mobile-First Responsive Design", "Eliminates raw URL noise in crawl tree"],
            ["Action -> Contextual", "More info", "Understanding REST API HTTP Status Codes", "Reinforces conceptual co-occurrence"],
          ],
        },
      },
      {
        id: "evaluation-dashboard-guide",
        title: "Interpreting the DevPath SEO Dashboard",
        paragraphs: [
          "Our interactive SEO Dashboard (`/seo-dashboard`) visualizes this transformation in real time. Inspect the node-edge topology, toggle baseline vs optimized state distributions, and examine the audit change log detailing every architectural modification.",
        ],
        callout: {
          type: "tip",
          title: "Live Dashboard Inspection",
          text: "Head over to the SEO Analysis Dashboard to explore interactive force-directed graph models and PageRank simulation tables.",
        },
      },
    ],
    relatedSlugs: ["beginner-roadmap", "frontend-vs-backend", "elements-and-attributes", "responsive-design"],
    prevSlug: "frontend-vs-backend",
    nextSlug: undefined,
  },
];

// Utility lookups
export const ALL_PAGES = [...ARTICLES, ...GUIDES];

export function getArticleBySlug(category: string, slug: string): Article | undefined {
  return ARTICLES.find((a) => a.category === category && a.slug === slug);
}

export function getGuideBySlug(slug: string): Guide | undefined {
  return GUIDES.find((g) => g.slug === slug);
}

export function getArticlesByCategory(category: string): Article[] {
  return ARTICLES.filter((a) => a.category === category);
}

export function getRelatedArticles(slugs: string[]): Article[] {
  return ARTICLES.filter((a) => slugs.includes(a.slug));
}
