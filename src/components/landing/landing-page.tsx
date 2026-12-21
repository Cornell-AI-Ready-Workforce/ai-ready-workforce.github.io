"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  BadgeCheckIcon,
  BriefcaseBusinessIcon,
  ClockIcon,
  FileSearchIcon,
  MailIcon,
  MapPinIcon,
  MicIcon,
  PlayIcon,
  RepeatIcon,
  ScaleIcon,
  SearchCheckIcon,
  UnlockIcon,
} from "lucide-react";

import {
  CtaButton,
  IconFrame,
  Reveal,
  SectionHeader,
  SectionLabel,
  SiteHeader,
  StaggerGroup,
  cardClass,
  containerClass,
  contactHref,
  ghostButtonClass,
  headingSizeClass,
  heroHeadingClass,
  heroVariants,
  primaryButtonClass,
  revealVariants,
  sectionClass,
  smoothEase,
  staggerVariants,
  whiteButtonClass,
  type NavItem,
} from "@/components/site/site-ui";
import { NewsList } from "@/components/news/news-list";
import { ResourceCard } from "@/components/resources/resource-card";
import { featuredResources } from "@/components/resources/resources-data";
import { withSiteBasePath } from "@/lib/site-path";
import { cn } from "@/lib/utils";

import { FocusTiles } from "@/components/site/tile-motif";

import { KnowledgeGraphPreview } from "./knowledge-graph-preview";
import {
  demoVideos,
  relationalFluencyHref,
  relationalRaterHref,
  relationalScenarios,
  sampleAssessmentsHref,
  simulations,
  tryoutHref,
  type DemoVideo,
  type RelationalScenario,
  type Simulation,
} from "./simulations";

type Person = {
  name: string;
  title: string;
  src: string;
  href?: string;
  imageClassName?: string;
};

type LogoAsset = {
  name: string;
  src: string;
  width: number;
  height: number;
  className: string;
  mark?: {
    src: string;
    width: number;
    height: number;
    className: string;
    unoptimized?: boolean;
  };
  tone?: "light";
  unoptimized?: boolean;
};

const navItems: NavItem[] = [
  { label: "Focus", href: "#focus" },
  { label: "Approach", href: "#approach" },
  { label: "Open Resources", href: "#resources" },
  { label: "News", href: "#news" },
  { label: "Team", href: "#team" },
  { label: "Contact", href: "#contact" },
  { label: "Take Part", href: withSiteBasePath("/partners/"), highlight: true },
];

// The hero headline cycles through these topics.
const heroTopics = ["Learning", "Assessment", "Credentials", "Feedback", "Competencies"];

function RotatingWord({ words }: { words: string[] }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => setIndex((current) => (current + 1) % words.length), 2600);
    return () => window.clearInterval(timer);
  }, [words.length]);

  return (
    <span className="relative inline-flex overflow-hidden pb-[0.12em] align-baseline">
      <AnimatePresence initial={false} mode="popLayout">
        <motion.span
          key={words[index]}
          animate={{ y: "0%", opacity: 1 }}
          className="inline-block italic text-[#b31b1b]"
          exit={{ y: "-90%", opacity: 0 }}
          initial={{ y: "90%", opacity: 0 }}
          transition={{ duration: 0.55, ease: smoothEase }}
        >
          {words[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

const focusAreas = [
  {
    tiles: "ai" as const,
    title: "AI Fluency",
    what: "Working well with AI: deciding what to delegate, describing the goal precisely, judging what comes back, and standing behind what goes out.",
    why: "Much of this skill shows outside the chat window, in what people check, revise, and refuse to pass along. In teams, one person's unchecked AI output becomes the next person's input.",
  },
  {
    tiles: "relational" as const,
    title: "Relational Fluency",
    what: "Working well with people: resolving disagreements, keeping a team oriented when plans change, and repairing relationships after mistakes.",
    why: "As AI takes on routine tasks, more of the remaining work happens between people, and that work is the hardest to hand to a machine.",
  },
  {
    tiles: "adaptive" as const,
    title: "Adaptive Flexibility",
    what: "Learning fast: absorbing feedback, carrying lessons to unfamiliar tasks, and staying effective as tools change.",
    why: "Jobs now change within months rather than decades, so how quickly someone improves matters more than how good they are today.",
  },
];

const approachSteps = [
  {
    icon: BriefcaseBusinessIcon,
    title: "Realistic work",
    text: "People take on a workplace case with source files, constraints, a deliverable, and an AI assistant, as they would on the job.",
  },
  {
    icon: FileSearchIcon,
    title: "A record of the process",
    text: "The platform records the conversation with the AI, the edits, and the submitted work, so the evidence shows how the work was done, not only the result.",
  },
  {
    icon: SearchCheckIcon,
    title: "Scores tied to evidence",
    text: "An AI scorer rates each skill and cites the behavior behind every rating, so that trained human reviewers can calibrate and audit the scores.",
  },
  {
    icon: RepeatIcon,
    title: "Feedback, then try again",
    text: "People get specific feedback and a second task. How much they improve across attempts is evidence of adaptive flexibility.",
  },
];

const approachPrinciples = [
  {
    icon: BadgeCheckIcon,
    title: "Empirically validated",
    text: "We are testing whether scores are reliable, fair, and predictive of real performance in studies with learners, workers, and partner organizations, and we revise simulations based on the evidence.",
  },
  {
    icon: UnlockIcon,
    title: "Open by default",
    text: "Simulations, rubrics, and software are released openly so anyone can use, audit, and improve them.",
  },
  {
    icon: ScaleIcon,
    title: "People make the decisions",
    text: "AI helps scale cases and organize evidence. People make, and stand behind, consequential judgments about other people.",
  },
];

const people: Person[] = [
  {
    name: "Rene Kizilcec",
    title: "Associate Professor; Faculty Director, Future of Learning Lab",
    src: "/images/people/rene-kizilcec.jpeg",
    href: "https://bowers.cornell.edu/people/rene-kizilcec",
  },
  {
    name: "Rachel Slama",
    title: "Associate Director, Future of Learning Lab",
    src: "/images/people/rachel-slama-2026.png",
    href: "https://bowers.cornell.edu/offices/information-science-administration",
  },
  {
    name: "Philipp Kircher",
    title: "Irving M. Ives Professor of Industrial and Labor Relations",
    src: "/images/people/philipp-kircher.jpeg",
    href: "https://economics.cornell.edu/philipp-kircher",
  },
  {
    name: "Michèle Belot",
    title: "Frances Perkins Professor of Industrial and Labor Relations and Economics",
    src: "/images/people/michele-belot.jpeg",
    href: "https://www.ilr.cornell.edu/people/michele-belot",
  },
  {
    name: "Thorsten Joachims",
    title: "Jacob Gould Schurman Professor of Computer Science and Information Science",
    src: "/images/people/thorsten-joachims-2025.jpeg",
    href: "https://bowers.cornell.edu/people/thorsten-joachims",
    imageClassName: "object-[50%_12%]",
  },
  {
    name: "JR Keller",
    title: "Associate Professor of Human Resource Studies",
    src: "/images/people/jr-keller.jpeg",
    href: "https://www.ilr.cornell.edu/people/jr-keller",
  },
  {
    name: "Steve Jackson",
    title: "Professor of Information Science and Science & Technology Studies; Vice Provost for Academic Innovation",
    src: "/images/people/steve-jackson.jpeg",
    href: "https://bowers.cornell.edu/people/steve-jackson",
  },
  {
    name: "Paul Krause",
    title: "Vice Provost for External Education; Executive Director, eCornell",
    src: "/images/people/paul-krause-official-2026.jpeg",
    href: "https://provost.cornell.edu/leadership/paul-krause/",
  },
  {
    name: "Bruce Tracey",
    title: "Kenneth and Marjorie Blanchard Professor of Human Resource Management; Area Chair for Management and Organizations",
    src: "/images/people/bruce-tracey.jpg",
  },
  {
    name: "Erica Kyrst",
    title: "Assistant Vice President for Career & Professional Development",
    src: "/images/people/erica-kyrst.jpg",
  },
  {
    name: "Jessamyn Perlus",
    title: "Director of Career Advising, Training and Development",
    src: "/images/people/jessamyn-perlus.jpg",
    imageClassName: "object-[50%_20%]",
  },
  {
    name: "Clayton Cohn",
    title: "Postdoctoral Associate",
    src: "/images/people/clayton-cohn.jpg",
  },
  {
    name: "Bakhtawar Ahtisham",
    title: "PhD Student in Information Science",
    src: "/images/people/bakhtawar-ahtisham.jpg",
  },
  {
    name: "Haocheng Zhang",
    title: "Master's Student in Information Science",
    src: "/images/people/haocheng-zhang-2026.jpg",
    imageClassName: "object-[50%_15%]",
  },
  {
    name: "Jinsook Lee",
    title: "PhD Student in Information Science",
    src: "/images/people/jinsook-lee.jpeg",
    href: "https://bowers.cornell.edu/people/jinsook-lee",
  },
  {
    name: "Snehasish Satpathy",
    title: "Engineer",
    src: "/images/people/snehashish.jpg",
  },
  {
    name: "Andrew Chun",
    title: "Undergraduate Student",
    src: "/images/people/andrew-chun.jpeg",
  },
  {
    name: "Tanvi Mavani",
    title: "Undergraduate Student",
    src: "/images/people/tanvi-mavani.jpg",
  },
  {
    name: "Ben Jordan",
    title: "Undergraduate Student",
    src: "/images/people/ben-jordan.jpg",
    imageClassName: "object-[50%_20%]",
  },
];

const institutionalLogos: LogoAsset[] = [
  {
    name: "Cornell Future of Learning Lab",
    src: "/images/cornell-future-learning-logo.png",
    width: 600,
    height: 154,
    className: "w-[190px]",
    tone: "light",
  },
  {
    name: "Cornell Bowers College of Computing and Information Science",
    src: "/images/cornell-bowers-logo.png",
    width: 440,
    height: 77,
    className: "w-[205px]",
    tone: "light",
  },
  {
    name: "Cornell ILR School",
    src: "/images/cornell-ilr-school-logo.png",
    width: 573,
    height: 164,
    className: "w-[205px]",
    tone: "light",
  },
  {
    name: "Cornell University",
    src: "/images/cornell-university-seal.svg",
    width: 115,
    height: 115,
    className: "size-[64px]",
    tone: "light",
    unoptimized: true,
  },
];

const supporterLogos: LogoAsset[] = [
  {
    name: "Cornell Center for Social Sciences",
    src: "/images/cornell-ccss-logo.png",
    width: 349,
    height: 79,
    className: "w-[210px]",
    tone: "light",
  },
  {
    name: "Laude Institute",
    src: "/images/laude-institute-logo.png",
    width: 128,
    height: 24,
    className: "w-[132px]",
    mark: {
      src: "/images/laude-logo.svg",
      width: 244,
      height: 236,
      className: "size-10",
      unoptimized: true,
    },
    tone: "light",
  },
];

function LogoTile({ logo }: { logo: LogoAsset }) {
  return (
    <div className="inline-flex items-center justify-center gap-3">
      {logo.mark ? (
        <Image
          alt=""
          aria-hidden="true"
          className={cn("h-auto object-contain", logo.tone === "light" && "brightness-0 invert opacity-90", logo.mark.className)}
          height={logo.mark.height}
          src={withSiteBasePath(logo.mark.src)}
          unoptimized={logo.mark.unoptimized}
          width={logo.mark.width}
        />
      ) : null}
      <Image
        alt={`${logo.name} logo`}
        className={cn("h-auto max-h-16 object-contain", logo.tone === "light" && "brightness-0 invert opacity-90", logo.className)}
        height={logo.height}
        src={withSiteBasePath(logo.src)}
        unoptimized={logo.unoptimized}
        width={logo.width}
      />
    </div>
  );
}

function FocusCard({ item }: { item: (typeof focusAreas)[number] }) {
  return (
    <motion.article className={cn(cardClass, "flex flex-col p-8")} variants={revealVariants}>
      <div className="w-14">
        <FocusTiles kind={item.tiles} />
      </div>
      <h3 className="mt-7 font-serif text-[1.85rem] font-normal leading-tight tracking-[-0.01em] text-[#222222]">{item.title}</h3>
      <p className="mt-3 text-base leading-7 text-[#333]">{item.what}</p>
      <p className="mt-5 border-t border-[#e8e8e8] pt-5 text-[15px] leading-7 text-[#666]">
        <span className="font-semibold text-[#b31b1b]">Why it matters. </span>
        {item.why}
      </p>
    </motion.article>
  );
}

function ApproachStep({ item, index }: { item: (typeof approachSteps)[number]; index: number }) {
  const Icon = item.icon;

  return (
    <motion.div className="relative" variants={revealVariants}>
      <div className="flex items-center gap-4">
        <IconFrame icon={Icon} />
        <span className="font-mono text-xs font-medium tracking-wide text-[#9b9b9b]">{String(index + 1).padStart(2, "0")}</span>
      </div>
      <h3 className="mt-5 font-serif text-xl font-normal leading-snug text-[#222222]">{item.title}</h3>
      <p className="mt-2 text-[15px] leading-7 text-[#555]">{item.text}</p>
    </motion.div>
  );
}

function SimulationCard({ simulation, featured = false }: { simulation: Simulation; featured?: boolean }) {
  return (
    <motion.article
      className={cn(
        cardClass,
        "group relative flex overflow-hidden",
        featured ? "flex-col md:col-span-2 lg:col-span-3 lg:grid lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]" : "flex-col",
      )}
      variants={revealVariants}
    >
      <div className={cn("relative overflow-hidden bg-[#eeeeee]", featured ? "aspect-[16/10] lg:order-2 lg:aspect-auto lg:min-h-[340px]" : "aspect-[660/307]")}>
        <Image
          alt=""
          aria-hidden="true"
          className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          fill
          sizes={featured ? "(min-width: 1024px) 680px, 100vw" : "(min-width: 1024px) 400px, 100vw"}
          src={withSiteBasePath(simulation.art)}
          unoptimized
        />
      </div>
      <div className={cn("flex flex-1 flex-col", featured ? "p-7 lg:p-10" : "p-6")}>
        <div className="flex items-center justify-between gap-3">
          <span className="rounded-full border border-[#222222]/25 px-2.5 py-0.5 font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-[#222222]">{simulation.type}</span>
          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#555]">
            <ClockIcon aria-hidden="true" className="size-4" />
            {simulation.time}
          </span>
        </div>
        <h4 className={cn("mt-4 font-serif font-normal leading-tight tracking-[-0.01em] text-[#222222]", featured ? "text-4xl" : "text-2xl")}>
          <a
            className="after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-[#b31b1b]"
            href={tryoutHref}
            rel="noreferrer"
            target="_blank"
          >
            {simulation.title}
          </a>
        </h4>
        <p className={cn("mt-2 flex-1 leading-7 text-[#555]", featured ? "text-lg" : "text-[15px]")}>{simulation.description}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {simulation.skills.map((skill) => (
            <span key={skill} className="rounded-full bg-[#222222]/[0.07] px-2.5 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-[#222222]">
              {skill}
            </span>
          ))}
        </div>
        {featured ? (
          <p className="mt-7 inline-flex items-center gap-1.5 text-sm font-semibold text-[#b31b1b]">
            Try it on the Tryout page
            <ArrowUpRightIcon aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </p>
        ) : null}
      </div>
    </motion.article>
  );
}

function RelationalCard({ scenario }: { scenario: RelationalScenario }) {
  return (
    <motion.article className={cn(cardClass, "flex flex-col p-6")} variants={revealVariants}>
      <p className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-[#b31b1b]">{scenario.construct}</p>
      <h4 className="mt-3 font-serif text-2xl font-normal leading-tight text-[#222222]">{scenario.title}</h4>
      <p className="mt-2 flex-1 text-[15px] leading-7 text-[#555]">{scenario.situation}</p>
      <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#e8e8e8] pt-4">
        <div className="flex -space-x-2" aria-label={`AI characters: ${scenario.characters.join(", ")}`}>
          {scenario.characters.map((name, i) => (
            <span
              key={name}
              className={cn(
                "grid size-8 place-items-center rounded-full text-xs font-semibold ring-2 ring-white",
                i === 0 ? "bg-[#222222] text-white" : i === 1 ? "bg-[#9d9d9d] text-white" : "bg-[#d2d2d2] text-[#222222]",
              )}
              title={name}
            >
              {name[0]}
            </span>
          ))}
        </div>
        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.06em] text-[#666]">
          <MicIcon aria-hidden="true" className="size-3.5" />
          {scenario.setting}
        </span>
      </div>
    </motion.article>
  );
}

function VideoTile({ video }: { video: DemoVideo }) {
  return (
    <motion.figure className="group" variants={revealVariants}>
      <div className="relative aspect-video overflow-hidden rounded-2xl bg-[#222222] ring-1 ring-inset ring-black/5">
        {video.embed ? (
          <iframe
            allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
            className="absolute inset-0 size-full"
            loading="lazy"
            src={video.embed}
            title={video.title}
          />
        ) : (
          <>
            <Image alt="" aria-hidden="true" className="object-cover opacity-70" fill sizes="(min-width: 1024px) 400px, 100vw" src={withSiteBasePath(video.poster)} unoptimized />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.05)_0%,rgba(0,0,0,0.55)_100%)]" />
            <span className="absolute left-4 top-4 rounded-full bg-white/90 px-2.5 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-[#222222]">Coming soon</span>
            <span aria-hidden="true" className="absolute inset-0 grid place-items-center">
              <span className="grid size-14 place-items-center rounded-full bg-white/90 text-[#b31b1b] shadow-lg">
                <PlayIcon className="ml-0.5 size-6 fill-current" />
              </span>
            </span>
          </>
        )}
      </div>
      <figcaption className="mt-4">
        <p className="font-serif text-xl font-normal leading-snug text-[#222222]">{video.title}</p>
        <p className="mt-1 text-[15px] leading-6 text-[#555]">{video.text}</p>
      </figcaption>
    </motion.figure>
  );
}

function SubsectionHeading({ title, text }: { title: string; text?: string }) {
  return (
    <Reveal className="max-w-3xl">
      <h3 className="font-serif text-[1.75rem] font-normal leading-tight tracking-[-0.01em] text-[#222222]">{title}</h3>
      {text ? <p className="mt-2 text-base leading-7 text-[#555]">{text}</p> : null}
    </Reveal>
  );
}

function PersonCard({ person }: { person: Person }) {
  const content = (
    <>
      <div className="relative aspect-square overflow-hidden rounded-2xl bg-[#e5e5e5] ring-1 ring-inset ring-black/5">
        <Image
          alt={`${person.name} headshot`}
          className={cn("object-cover transition-transform duration-500 group-hover:scale-[1.03]", person.imageClassName)}
          fill
          quality={90}
          sizes="(min-width: 1024px) 260px, (min-width: 768px) 30vw, 50vw"
          src={withSiteBasePath(person.src)}
        />
      </div>
      <div className="px-1 pt-4 text-center">
        <h3 className="text-base font-semibold leading-snug text-[#222222] sm:text-lg">{person.name}</h3>
        <p className="mt-1 text-[13px] leading-5 text-[#555] sm:text-sm sm:leading-6">{person.title}</p>
      </div>
    </>
  );

  return (
    <motion.article className="group" variants={revealVariants}>
      {person.href ? (
        <a className="block rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b31b1b]" href={person.href} rel="noreferrer" target="_blank">
          {content}
        </a>
      ) : (
        content
      )}
    </motion.article>
  );
}

export function AIWLandingPage() {
  const [featuredSimulation, ...practiceSimulations] = simulations;

  return (
    <MotionConfig reducedMotion="user" transition={{ ease: smoothEase }}>
      <SiteHeader items={navItems} />
      <main className="min-h-screen overflow-x-hidden bg-white text-[#222222]">
        <section id="about" className="relative overflow-hidden border-b border-[#dedede] bg-white">
          <div className="mx-auto max-w-[1304px] px-5 pb-20 pt-36 lg:px-8 lg:pb-28 lg:pt-48">
            <motion.div animate="visible" initial="hidden" variants={staggerVariants}>
              <motion.h1 className={cn(heroHeadingClass, "max-w-5xl text-[#222222]")} variants={heroVariants}>
                <span className="sr-only">Researching learning, assessment, credentials, feedback, and competencies for work with AI</span>
                <span aria-hidden="true">
                  Researching <br className="sm:hidden" />
                  <RotatingWord words={heroTopics} />
                  <br />
                  for Work with AI
                </span>
              </motion.h1>
              <motion.p className="mt-10 max-w-3xl text-pretty text-lg leading-8 text-[#4a4a4a] sm:text-xl sm:leading-9" variants={heroVariants}>
                The Cornell AI-Ready Workforce Initiative is a research program on how to measure and develop the capacities people need to work with AI: AI fluency, relational fluency, and adaptive flexibility. We study{" "}
                <strong className="font-medium text-[#222222]">simulation-based learning</strong> and{" "}
                <strong className="font-medium text-[#222222]">performance-based formative assessment</strong>, in which people do realistic work, get feedback on what they actually did, and try again, and we test what works in experiments with learners and workers. We release our simulations, methods, and findings as{" "}
                <strong className="font-medium text-[#222222]">open source</strong>, so that researchers, educators, and employers can build on a solid, evidence-based foundation.
              </motion.p>
            </motion.div>
          </div>
        </section>

        <section id="focus" className={cn(sectionClass, "bg-[#f5f5f5]")}>
          <div className={containerClass}>
            <SectionHeader
              label="What we focus on"
              title="Three human capacities that grow in value as AI takes on more work"
              lead="Résumés, degrees, and job titles describe what someone has done. They say little about how a person works once AI is part of the job. We study three capacities that are hard to see on paper and matter more with every advance in AI."
            />
            <StaggerGroup className="mt-12 grid gap-5 md:grid-cols-3">
              {focusAreas.map((item) => (
                <FocusCard key={item.title} item={item} />
              ))}
            </StaggerGroup>
          </div>
        </section>

        <section id="approach" className={cn(sectionClass, "bg-white")}>
          <div className={containerClass}>
            <SectionHeader
              label="Our approach"
              title="Measure skills in action, and use every assessment to help people improve"
              lead="We combine simulation-based learning with performance-based formative assessment. Instead of asking people what they can do, we observe how they do realistic work, give them feedback, and see how they improve."
            />
            <StaggerGroup className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
              {approachSteps.map((item, index) => (
                <ApproachStep key={item.title} index={index} item={item} />
              ))}
            </StaggerGroup>

            <Reveal className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-[#dedede] bg-[#dedede] md:grid-cols-3">
              {approachPrinciples.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="bg-[#f5f5f5] p-7">
                    <div className="flex items-center gap-3">
                      <Icon aria-hidden="true" className="size-5 text-[#b31b1b]" />
                      <h3 className="text-base font-semibold text-[#222222]">{item.title}</h3>
                    </div>
                    <p className="mt-3 text-[15px] leading-7 text-[#555]">{item.text}</p>
                  </div>
                );
              })}
            </Reveal>

            <KnowledgeGraphPreview />
          </div>
        </section>

        <section id="resources" className={cn(sectionClass, "bg-[#f5f5f5]")}>
          <div className={containerClass}>
            <SectionHeader
              label="Open resources"
              title="Public goods for measuring and building AI-ready skills"
              lead="We build our simulations, scoring rubrics, and software as public goods. Everything here is free to use, and the code is open source under the MIT license, so researchers, educators, and employers can run it, audit it, and build on it."
            />

            <div id="simulations" className="mt-14 scroll-mt-24">
              <SubsectionHeading
                title="Try a simulation"
                text="Four public scenarios run on our simulation platform: one full assessment and three short skill-practice tasks. All organizations, people, and data in them are fictional."
              />
              <StaggerGroup className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                <SimulationCard featured simulation={featuredSimulation} />
                {practiceSimulations.map((simulation) => (
                  <SimulationCard key={simulation.key} simulation={simulation} />
                ))}
              </StaggerGroup>
              <Reveal className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
                <CtaButton className={primaryButtonClass} href={tryoutHref}>
                  Open the Tryout page
                  <ArrowUpRightIcon data-icon="inline-end" />
                </CtaButton>
                <a
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#b31b1b] underline-offset-4 hover:underline"
                  href={sampleAssessmentsHref}
                  rel="noreferrer"
                  target="_blank"
                >
                  Get these scenarios, reviewer keys, and rubrics on GitHub (MIT license)
                  <ArrowUpRightIcon aria-hidden="true" className="size-4" />
                </a>
              </Reveal>
            </div>

            <div id="relational-fluency" className="mt-20 scroll-mt-24">
              <SubsectionHeading
                title="Relational fluency: voice conversations with AI characters"
                text="Our relational fluency platform puts people into four spoken workplace conversations, each five to ten minutes long, with AI characters who react to what they say. Trained raters then score each conversation blind, citing a moment from the conversation for every score. Both the conversation app and the rating app are open source; a public demo is coming."
              />
              <StaggerGroup className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
                {relationalScenarios.map((scenario) => (
                  <RelationalCard key={scenario.title} scenario={scenario} />
                ))}
              </StaggerGroup>
              <Reveal className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
                <a
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#b31b1b] underline-offset-4 hover:underline"
                  href={relationalFluencyHref}
                  rel="noreferrer"
                  target="_blank"
                >
                  Conversation app on GitHub
                  <ArrowUpRightIcon aria-hidden="true" className="size-4" />
                </a>
                <a
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#b31b1b] underline-offset-4 hover:underline"
                  href={relationalRaterHref}
                  rel="noreferrer"
                  target="_blank"
                >
                  Rating app on GitHub
                  <ArrowUpRightIcon aria-hidden="true" className="size-4" />
                </a>
              </Reveal>
            </div>

            <div id="videos" className="mt-20 scroll-mt-24">
              <SubsectionHeading title="See the simulations in action" text="Short walkthroughs of the simulations and the relational fluency conversations." />
              <StaggerGroup className="mt-8 grid gap-6 md:grid-cols-3">
                {demoVideos.map((video) => (
                  <VideoTile key={video.title} video={video} />
                ))}
              </StaggerGroup>
            </div>

            <div className="mt-20">
              <SubsectionHeading title="Software, assessments, and papers" />
              <StaggerGroup className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
                {featuredResources.map((resource) => (
                  <ResourceCard key={resource.id} resource={resource} />
                ))}
              </StaggerGroup>
              <Reveal className="mt-10">
                <CtaButton className={primaryButtonClass} href={withSiteBasePath("/resources/")}>
                  See all resources
                  <ArrowRightIcon data-icon="inline-end" />
                </CtaButton>
              </Reveal>
            </div>
          </div>
        </section>

        <section id="news" className={cn(sectionClass, "bg-white")}>
          <div className={containerClass}>
            <SectionHeader
              label="News"
              title="Where we have shared our work"
              lead="Talks, panels, and events where our team has presented the initiative to researchers, employers, and policymakers."
            />
            <NewsList />
          </div>
        </section>

        <section id="team" className={cn(sectionClass, "bg-[#f5f5f5]")}>
          <div className={containerClass}>
            <SectionHeader
              align="center"
              label="Our team"
              title="Meet the team"
              lead="Faculty, staff, and students from across Cornell building and studying AI-ready workforce simulations together."
            />
            <Reveal className="mx-auto mt-12 max-w-[960px]">
              <figure>
                <div className="relative aspect-[2/1] overflow-hidden rounded-3xl bg-[#e5e5e5] shadow-[0_30px_60px_-30px_rgba(0,0,0,0.45)] ring-1 ring-inset ring-black/5">
                  <Image
                    alt="Members of the AI-Ready Workforce team standing together outside a glass building at Cornell"
                    className="object-cover object-[50%_70%]"
                    fill
                    quality={90}
                    sizes="(min-width: 1000px) 960px, 100vw"
                    src={withSiteBasePath("/images/team/ai-ready-workforce-team-2026.jpg")}
                  />
                </div>
                <figcaption className="mt-4 text-center text-sm leading-6 text-[#555]">Members of the AI-Ready Workforce team, June 2026.</figcaption>
              </figure>
            </Reveal>
            <StaggerGroup className="mx-auto mt-16 grid max-w-[1120px] grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-8 lg:gap-y-12">
              {people.map((person) => (
                <PersonCard key={person.name} person={person} />
              ))}
            </StaggerGroup>
          </div>
        </section>

        <footer id="contact" className="scroll-mt-16 bg-[#b31b1b] px-5 pb-10 pt-20 text-white lg:px-8 lg:pt-24">
          <div className={containerClass}>
            <Reveal className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-16">
              <div className="max-w-3xl">
                <SectionLabel tone="inverted">Contact</SectionLabel>
                <h2 className={cn("mt-4 text-white", headingSizeClass)}>Take part in the research.</h2>
                <p className="mt-5 max-w-2xl text-pretty text-lg leading-8 text-white/85">
                  We work with employers, educators, and workforce organizations to design realistic simulations, run studies with their teams, and test what works. Everything we learn is published and released openly.
                </p>
                <p className="mt-6 flex items-start gap-2 text-sm leading-6 text-white/75">
                  <MapPinIcon aria-hidden="true" className="mt-1 size-4 shrink-0" />
                  Computing and Information Science Building 363, Cornell University, Ithaca, NY
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col [&>div]:w-full sm:[&>div]:w-auto lg:[&>div]:w-full">
                <CtaButton className={cn(whiteButtonClass, "w-full")} href={withSiteBasePath("/partners/")}>
                  Ways to take part
                  <ArrowRightIcon data-icon="inline-end" />
                </CtaButton>
                <CtaButton className={cn(ghostButtonClass, "w-full border-white/60 bg-transparent px-7 hover:bg-white/10")} href={contactHref} variant="outline">
                  Contact the team
                  <MailIcon />
                </CtaButton>
              </div>
            </Reveal>

            <div className="mt-14 grid gap-10 border-t border-white/20 pt-10">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white/70">Partners</p>
                <div className="mt-5 flex flex-wrap items-center gap-x-10 gap-y-6">
                  {institutionalLogos.map((logo) => (
                    <LogoTile key={logo.name} logo={logo} />
                  ))}
                </div>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white/70">Supporters</p>
                <div className="mt-5 flex flex-wrap items-center gap-x-10 gap-y-6">
                  {supporterLogos.map((logo) => (
                    <LogoTile key={logo.name} logo={logo} />
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-12 border-t border-white/20 pt-6">
              <p className="text-sm text-white/70">&copy; 2026 AI-Ready Workforce.</p>
            </div>
          </div>
        </footer>
      </main>
    </MotionConfig>
  );
}
