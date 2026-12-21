// Canonical address and shared metadata. Every page's canonical URL, the
// sitemap, robots.txt and the structured data point at the Cornell domain, so
// search engines treat any other copy of the site as a duplicate of this one.

export const siteOrigin = "https://ai-ready-workforce.ai.cornell.edu";
export const siteName = "Cornell AI-Ready Workforce Initiative";
export const siteDescription =
  "A Cornell University research initiative studying how to measure and develop AI fluency, relational fluency, and adaptive flexibility through simulation-based learning and performance-based formative assessment, with open-source simulations and methods that others can build on.";

export const sitePages = [
  { path: "/", priority: 1 },
  { path: "/resources/", priority: 0.8 },
  { path: "/vision-paper/", priority: 0.8 },
  { path: "/partners/", priority: 0.7 },
];
