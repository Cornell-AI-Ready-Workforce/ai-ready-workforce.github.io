// Public artifacts from the initiative. The landing page shows the featured
// items; the Resources page shows all of them. Only list work that is public.

import { withSiteBasePath } from "@/lib/site-path";

export type ResourceKind = "Vision paper" | "Open-source software" | "Open assessments" | "AI skill" | "Research software";

export type Resource = {
  id: string;
  kind: ResourceKind;
  title: string;
  date: string;
  text: string;
  href: string;
  linkLabel: string;
  external?: boolean;
  featured?: boolean;
  meta?: string;
};

export const resources: Resource[] = [
  {
    id: "vision-paper",
    kind: "Vision paper",
    title: "Room to Grow in the AI Economy",
    date: "September 2026",
    text: "Why résumés, degrees, and job titles no longer show who can do the work, and how practice-based work simulations can make three human capacities visible: AI fluency, relational fluency, and adaptive flexibility. Written for the Laude Institute's Moonshots // ONE program.",
    href: withSiteBasePath("/vision-paper/"),
    linkLabel: "Read the vision paper",
    featured: true,
    meta: "Kizilcec, Belot, Jackson, Joachims, Keller, Kircher, Krause & Slama",
  },
  {
    id: "platform",
    kind: "Open-source software",
    title: "AI-Ready Workforce simulation platform",
    date: "December 2026",
    text: "The platform behind our simulations. A person works on a realistic task with source documents, editable outputs, and an AI assistant. The platform records the conversation, edits, and submitted work, and an AI scorer rates each AI fluency dimension, citing evidence from what the person did. Feedback and a second task follow.",
    href: "https://github.com/Cornell-AI-Ready-Workforce/AI-Ready-Workforce",
    linkLabel: "View on GitHub",
    external: true,
    featured: true,
    meta: "MIT license",
  },
  {
    id: "sample-assessments",
    kind: "Open assessments",
    title: "Sample assessments",
    date: "December 2026",
    text: "Four ready-to-run scenarios for the platform: the Recovery Day assessment and three 15-minute skill-practice tasks. Each comes with the participant's source files, a reviewer key, and the scoring rubric. All organizations, people, and data in them are fictional.",
    href: "https://github.com/Cornell-AI-Ready-Workforce/sample-assessments",
    linkLabel: "View on GitHub",
    external: true,
    featured: true,
    meta: "MIT license",
  },
  {
    id: "ai-fluency-review",
    kind: "AI skill",
    title: "AI Fluency Review",
    date: "September 2026",
    text: "A skill that has your own AI assistant review how you have worked with it over the past month and write you a private coaching report: your strongest habit, where you have room to grow, and one thing to try next, with examples in your own words. Run it again a month later to see what changed.",
    href: "https://github.com/Cornell-AI-Ready-Workforce/ai-fluency-review-skill",
    linkLabel: "Try the skill",
    external: true,
    featured: true,
    meta: "MIT license",
  },
  {
    id: "relational-fluency",
    kind: "Research software",
    title: "Relational Fluency study platform",
    date: "December 2026",
    text: "A voice app for our relational fluency study. Participants hold four short conversations with AI characters in workplace situations: a colleague who took credit for their work, a stalled raise, a team after resignations, and a cross-team rollout. Each scenario targets one competency in the relationship management cluster.",
    href: "https://github.com/Cornell-AI-Ready-Workforce/relational-fluency",
    linkLabel: "View on GitHub",
    external: true,
  },
  {
    id: "relational-fluency-rater",
    kind: "Research software",
    title: "Relational Fluency Rater",
    date: "December 2026",
    text: "The companion app in which trained raters score the relational fluency conversations blind, with the recording and transcript side by side, and give an example from the conversation for every score they assign.",
    href: "https://github.com/Cornell-AI-Ready-Workforce/relational-fluency-rater",
    linkLabel: "View on GitHub",
    external: true,
  },
];

export const featuredResources = resources.filter((resource) => resource.featured);
