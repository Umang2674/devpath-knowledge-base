import { Category } from "@/types";

export const CATEGORIES: Record<string, Category> = {
  html: {
    id: "html",
    name: "HTML",
    slug: "html",
    path: "/html",
    title: "HyperText Markup Language (HTML)",
    shortDescription:
      "The foundational semantic skeleton of every web document and application.",
    longDescription:
      "HTML forms the structural bedrock of the World Wide Web. Mastering semantic tags, accessible forms, document trees, and metadata empowers web crawlers and assistive technologies to index and interpret your digital experiences effortlessly.",
    iconName: "Code2",
    featuredArticles: ["elements-and-attributes", "forms"],
  },
  css: {
    id: "css",
    name: "CSS",
    slug: "css",
    path: "/css",
    title: "Cascading Style Sheets (CSS)",
    shortDescription:
      "Modern layout architectures, responsive design systems, and visual styling.",
    longDescription:
      "CSS controls presentation, fluid typography, visual aesthetics, and adaptive user interfaces across viewports. From flexible box layout (Flexbox) to CSS Grid and responsive fluid breakpoints, build resilient web experiences that delight users on any display.",
    iconName: "Palette",
    featuredArticles: ["flexbox", "responsive-design"],
  },
  javascript: {
    id: "javascript",
    name: "JavaScript",
    slug: "javascript",
    path: "/javascript",
    title: "JavaScript (JS)",
    shortDescription:
      "Dynamic scripting, event dispatching, DOM manipulation, and modern ES6+ paradigms.",
    longDescription:
      "JavaScript powers client-side interactivity, asynchronous communication, state management, and real-time DOM updates. Gain a deep understanding of closures, pure functions, event loops, and DOM APIs to engineer reactive web applications.",
    iconName: "FileCode",
    featuredArticles: ["functions", "dom-manipulation"],
  },
  backend: {
    id: "backend",
    name: "Backend Development",
    slug: "backend",
    path: "/backend",
    title: "Backend Architecture & APIs",
    shortDescription:
      "Server runtimes, HTTP routing, RESTful architecture, and data orchestration.",
    longDescription:
      "The backend powers data persistence, authentication, business logic, and API communication. Explore server-side environments like Node.js, Express middleware pipelines, REST conventions, and data modeling to build robust full-stack applications.",
    iconName: "Server",
    featuredArticles: ["express-js", "rest-api"],
  },
};

export const CATEGORY_LIST = Object.values(CATEGORIES);
