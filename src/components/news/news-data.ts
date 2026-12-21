// News items for the landing page, newest first. Add new items at the top.
//
// Each item can show one picture beside it:
// - a photo from the event (kind "photo"), cropped to fill the frame;
// - the event's or host's logo (kind "logo"), shown whole on a white tile;
// - a text tile with a short label (kind "label"), for events where we have
//   no photo and no permission to use the host's logo.
// Images live in public/images/news/. Keep photos about 1200px on the long side.

export type NewsKind = "Keynote" | "Talk" | "Panel" | "Event" | "Convening";

export type NewsMedia =
  | { kind: "photo"; src: string; alt: string }
  | { kind: "logo"; src: string; alt: string }
  | { kind: "label"; label: string };

export type NewsItem = {
  date: string; // ISO date of the (first) day, used for ordering and <time>
  displayDate: string;
  kind: NewsKind;
  title: string;
  text: string;
  place: string;
  media?: NewsMedia;
};

export const newsItems: NewsItem[] = [
  {
    date: "2026-11-30",
    displayDate: "Nov 30, 2026",
    kind: "Keynote",
    title: "René Kizilcec gives the opening keynote at ASCILITE 2026",
    text: "In “Worth Showing Up For,” René made the case for relational capabilities in an AI economy and showed how conversational simulations can make them visible.",
    place: "Brisbane, Australia",
    media: {
      kind: "logo",
      src: "/images/news/ascilite-logo.png",
      alt: "ASCILITE logo",
    },
  },
  {
    date: "2026-11-04",
    displayDate: "Nov 4, 2026",
    kind: "Talk",
    title: "René Kizilcec speaks at the Global HR Forum 2026",
    text: "In “Room to Grow in the AI Economy,” part of the special session “AI Answers Everything: What Should We Teach and Assess?”, René argued for assessing how people work, not only what they know. He shared early results from our experiment: people improved on a second, similar task only when they received feedback on how they worked with AI.",
    place: "Grand Walkerhill, Seoul, South Korea",
    media: {
      kind: "logo",
      src: "/images/news/global-hr-forum-logo.png",
      alt: "Global HR Forum logo",
    },
  },
  {
    date: "2026-10-21",
    displayDate: "Oct 21, 2026",
    kind: "Talk",
    title: "“Show, Don't Tell” at the University of Sydney Business School",
    text: "René presented our approach to behavioral measurement of AI-ready work: simulations that record what people do, scores that cite evidence, and feedback followed by a second attempt.",
    place: "Sydney, Australia",
    // The University of Sydney asks that its logo be used only with approval
    // from its brand team, so this shows a text tile until we have approval.
    media: { kind: "label", label: "University of Sydney Business School" },
  },
  {
    date: "2026-10-15",
    displayDate: "Oct 15, 2026",
    kind: "Panel",
    title: "Rachel Slama speaks at EdTech Week 2026",
    text: "Rachel joined the session “Beyond the Test Score: Can AI Finally Reveal What Students Truly Know?” to discuss how work simulations can show what people can do.",
    place: "EdTech Week 2026",
    media: {
      kind: "logo",
      src: "/images/news/edtech-week-logo.png",
      alt: "EDTECH WEEK logo",
    },
  },
  {
    date: "2026-09-17",
    displayDate: "Sep 17, 2026",
    kind: "Panel",
    title: "Faculty panel at Cornell's AI & the Future of Work Summit",
    text: "JR Keller, Rachel Slama, and Philipp Kircher discussed how to prepare students for an AI-driven workforce with employers visiting campus for Career Fair Days, in a panel moderated by Steven Jackson.",
    place: "Cornell University, Ithaca",
    media: {
      kind: "photo",
      src: "/images/news/ai-future-of-work-summit-2026.jpg",
      alt: "Four panelists on stage in a wood-paneled hall at Cornell's AI & the Future of Work Summit",
    },
  },
  {
    date: "2026-09-16",
    displayDate: "Sep 16, 2026",
    kind: "Event",
    title: "Employer demo and happy hour at Cornell",
    text: "Employers on campus for the Career Fair tried live demos of our AI fluency and relational fluency simulations and talked with the team about co-designing cases.",
    place: "The Statler Hotel, Ithaca",
    media: {
      kind: "photo",
      src: "/images/news/employer-demo-happy-hour-2026.jpg",
      alt: "Employers watch the opening slide of the Cornell AI-Ready Workforce Initiative presentation while team members stand along the wall at the Statler Hotel",
    },
  },
  {
    date: "2026-08-25",
    displayDate: "Aug 25–26, 2026",
    kind: "Convening",
    title: "René Kizilcec presents at the OpenAI Learning Lab",
    text: "René shared the initiative's work with researchers and OpenAI's education team at the two-day Learning Lab gathering.",
    place: "San Francisco, CA",
    // OpenAI's brand guidelines ask for permission before using its logo, so this
    // shows a text tile until we have permission.
    media: { kind: "label", label: "OpenAI Learning Lab" },
  },
  {
    date: "2026-08-18",
    displayDate: "Aug 18–19, 2026",
    kind: "Convening",
    title: "Rachel Slama at the AI-Enabled Assessment Infrastructure Summit",
    text: "Rachel represented the initiative at the Gates Foundation's summit on building shared infrastructure for AI-enabled assessment.",
    place: "Seattle, WA",
    media: {
      kind: "photo",
      src: "/images/news/gates-ai-assessment-summit-2026.jpg",
      alt: "A six-person panel on stools at the Gates Foundation summit on AI-enabled assessment, with the session slide on screen",
    },
  },
  {
    date: "2026-06-15",
    displayDate: "Jun 15, 2026",
    kind: "Event",
    title: "Virtual employer showcase",
    text: "We introduced the initiative to employers and HR leaders, demonstrated early prototypes, and invited organizations to co-design simulations with us.",
    place: "Online",
    media: {
      kind: "logo",
      src: "/images/aiw-logo.png",
      alt: "AI-Ready Workforce logo",
    },
  },
];
