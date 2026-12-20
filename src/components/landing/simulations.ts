// The public practice scenarios on the Tryout page of the simulation platform
// (app.ai-ready-workforce.ai.cornell.edu/tryout). Titles, times, skills and
// descriptions follow apps/app/components/tryout-library/content.ts in the
// platform repository; the pictures are static copies of the scenario art there.

export const tryoutHref = "https://app.ai-ready-workforce.ai.cornell.edu/tryout";
export const sampleAssessmentsHref = "https://github.com/Cornell-AI-Ready-Workforce/sample-assessments";

export type Simulation = {
  key: string;
  type: "Full assessment" | "Skill practice";
  title: string;
  time: string;
  skills: string[];
  description: string;
  art: string;
};

export const simulations: Simulation[] = [
  {
    key: "recovery-day",
    type: "Full assessment",
    title: "Recovery Day",
    time: "2 × 30 min",
    skills: ["Delegation", "Description", "Discernment", "Diligence"],
    description:
      "Plan a one-day working session to turn around falling sales, working from people, space, business data and policy files, then take on a second request after feedback.",
    art: "/images/cases/recovery-day-wide.svg",
  },
  {
    key: "customer-faq",
    type: "Skill practice",
    title: "Write a Customer FAQ",
    time: "15 min",
    skills: ["Description"],
    description: "Turn product facts and support tickets into an FAQ for customers.",
    art: "/images/cases/customer-faq-tile.svg",
  },
  {
    key: "public-notice",
    type: "Skill practice",
    title: "Write a Public Notice",
    time: "15 min",
    skills: ["Diligence"],
    description: "Tell customers what went wrong with their reminder emails.",
    art: "/images/cases/public-notice-tile.svg",
  },
  {
    key: "customer-complaints",
    type: "Skill practice",
    title: "Review Customer Complaints",
    time: "15 min",
    skills: ["Discernment"],
    description: "Sort 60 customer complaints and report the main patterns.",
    art: "/images/cases/customer-complaints-tile.svg",
  },
];

// Demo videos to come. Add a YouTube or Vimeo embed URL to `embed` and the tile
// becomes a player; until then it shows the poster with a "Coming soon" badge.
export type DemoVideo = { title: string; text: string; poster: string; embed?: string };

export const demoVideos: DemoVideo[] = [
  {
    title: "A full assessment, start to finish",
    text: "Someone works through Recovery Day with an AI assistant, from the request email to the hand-in.",
    poster: "/images/cases/recovery-day-wide.svg",
  },
  {
    title: "How scores point to evidence",
    text: "Each skill rating cites what the person asked the AI, checked, changed and handed in.",
    poster: "/images/cases/customer-complaints-tile.svg",
  },
  {
    title: "Feedback and a second attempt",
    text: "Feedback after the first task, then a new task that shows how quickly the person adapts.",
    poster: "/images/cases/public-notice-tile.svg",
  },
];
