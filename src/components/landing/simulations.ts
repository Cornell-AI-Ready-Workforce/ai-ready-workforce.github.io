// The public practice scenarios on the Tryout page of the simulation platform
// (app.ai-ready-workforce.ai.cornell.edu/tryout). Titles, times, skills and
// descriptions follow apps/app/components/tryout-library/content.ts in the
// platform repository; the pictures are static copies of the scenario art there.

export const tryoutHref = "https://app.ai-ready-workforce.ai.cornell.edu/tryout";
export const sampleAssessmentsHref = "https://github.com/Cornell-AI-Ready-Workforce/sample-assessments";

export type Simulation = {
  key: string;
  type: "Full assessment" | "Skill practice" | "One-on-one" | "Group meeting";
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
    title: "A relational fluency conversation",
    text: "A participant leads a team meeting with three AI characters after two colleagues resign.",
    poster: "/images/cases/customer-complaints-tile.svg",
  },
  {
    title: "Feedback and a second attempt",
    text: "Feedback after the first task, then a new task that shows how quickly the person adapts.",
    poster: "/images/cases/public-notice-tile.svg",
  },
];

// The relational fluency platform (github.com/Cornell-AI-Ready-Workforce/relational-fluency).
// The four conversations on that platform's public Tryout page. Titles, skills and
// descriptions match the page; the pictures are crops of the scenario art there.
export const relationalTryoutHref = "https://rf.ai-ready-workforce.ai.cornell.edu/tryout";
export const relationalFluencyHref = "https://github.com/Cornell-AI-Ready-Workforce/relational-fluency";
export const relationalRaterHref = "https://github.com/Cornell-AI-Ready-Workforce/relational-fluency-rater";

export const relationalScenarios: Simulation[] = [
  {
    key: "after-resignations",
    type: "Group meeting",
    title: "After resignations",
    time: "10 min",
    skills: ["Inspirational leadership"],
    description: "You are the interim lead of a team after two colleagues quit. One challenges you openly, one says he is fine, and one is overloaded.",
    art: "/images/cases/rf-after-resignations-wide.webp",
  },
  {
    key: "taken-credit",
    type: "One-on-one",
    title: "Taken credit",
    time: "10 min",
    skills: ["Conflict management"],
    description: "A peer has again presented your analysis to leadership as his own. A colleague urges you to hit back, and then you run into him by the elevators.",
    art: "/images/cases/rf-taken-credit-tile.webp",
  },
  {
    key: "promised-raise",
    type: "One-on-one",
    title: "Promised raise",
    time: "10 min",
    skills: ["Influence"],
    description: "The raise you were promised never came, and your workload has grown. Your manager answers with one objection after another.",
    art: "/images/cases/rf-promised-raise-tile.webp",
  },
  {
    key: "internal-rollout",
    type: "Group meeting",
    title: "Internal rollout",
    time: "10 min",
    skills: ["Teamwork"],
    description: "In a planning session, one colleague talks over the person with the key insight and relabels another's idea as his own.",
    art: "/images/cases/rf-internal-rollout-tile.webp",
  },
];
