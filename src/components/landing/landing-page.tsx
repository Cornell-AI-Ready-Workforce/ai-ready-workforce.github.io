"use client";

import Image from "next/image";
import { useRef } from "react";
import { MotionConfig, motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import {
  ArrowRightIcon,
  BadgeCheckIcon,
  BrainCircuitIcon,
  BriefcaseBusinessIcon,
  CompassIcon,
  FileSearchIcon,
  HandshakeIcon,
  MailIcon,
  MapPinIcon,
  MessageSquareTextIcon,
  PresentationIcon,
  RefreshCcwIcon,
  SearchCheckIcon,
  ShieldCheckIcon,
  UsersIcon,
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
  leadClass,
  primaryButtonClass,
  revealVariants,
  sectionClass,
  sectionHeadingClass,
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
  { label: "Team", href: "#team" },
  { label: "About", href: "#problem" },
  { label: "Framework", href: "#framework" },
  { label: "Evidence", href: "#evidence" },
  { label: "Practices", href: "#practices" },
  { label: "News", href: "#news" },
  { label: "Resources", href: "#resources" },
  { label: "Contact", href: "#contact" },
  { label: "Partner With Us", href: withSiteBasePath("/partners/"), highlight: true },
];

const problemSignals = [
  {
    title: "AI-readiness is hard to measure and cultivate",
    text: "Organizations lack reliable behavioral evidence of who can use AI well, learn with it, and improve over time.",
  },
  {
    title: "Skills-based hiring is too static",
    text: "Skills are granular and changing quickly, but credentials and job histories often describe the past rather than current capability.",
  },
  {
    title: "Relational skills are hard to observe at scale",
    text: "Communication, judgment, trust, and repair matter more in AI-mediated work, but interviews are costly and uneven signals.",
  },
];

const frameworkPillars = [
  {
    icon: BrainCircuitIcon,
    title: "AI Fluency",
    text: "Delegate, describe, discern, and act diligently when using AI across individual and team workflows.",
  },
  {
    icon: HandshakeIcon,
    title: "Relational Fluency",
    text: "Build trust, communicate under pressure, repair misunderstandings, and sustain collaboration in AI-mediated work.",
  },
  {
    icon: RefreshCcwIcon,
    title: "Adaptive Flexibility",
    text: "Pick up new skills, respond to feedback, revise strategies, and improve performance across attempts.",
  },
];

const designPrinciples = [
  {
    icon: BriefcaseBusinessIcon,
    title: "AI-Scaled Work Demonstrations",
    text: "Participants complete realistic, role-relevant cases with context, source materials, constraints, and deliverables.",
  },
  {
    icon: FileSearchIcon,
    title: "Granular Skill Evidence",
    text: "Behavioral evidence is linked to competencies, artifacts, decisions, revisions, and rubric anchors.",
  },
  {
    icon: UsersIcon,
    title: "AI Structures, Humans Judge",
    text: "AI helps generate cases, organize traces, and surface patterns while trained reviewers own interpretation.",
  },
  {
    icon: BadgeCheckIcon,
    title: "Validate and Improve",
    text: "Partners review evidence, calibrate scoring, and refine simulations through pilots and validation studies.",
  },
];

const practices = [
  {
    icon: CompassIcon,
    title: "Plan",
    text: "Frame the problem, constraints, intended user, and where AI should or should not help.",
  },
  {
    icon: MessageSquareTextIcon,
    title: "Prepare",
    text: "Give AI enough context, criteria, examples, and boundaries to support the work.",
  },
  {
    icon: SearchCheckIcon,
    title: "Collaborate",
    text: "Check sources, assumptions, calculations, edge cases, and competing explanations.",
  },
  {
    icon: ShieldCheckIcon,
    title: "Verify",
    text: "Work within privacy, policy, fairness, and safety requirements.",
  },
  {
    icon: RefreshCcwIcon,
    title: "Adapt",
    text: "Revise the approach when evidence, feedback, or AI errors change the path.",
  },
  {
    icon: PresentationIcon,
    title: "Deliver",
    text: "Explain the recommendation, tradeoffs, supporting evidence, and next steps.",
  },
];

const growthValidationItems = [
  {
    icon: BadgeCheckIcon,
    title: "Hiring and promotion",
    text: "Role-relevant simulations show current capability with evidence reviewers can inspect.",
  },
  {
    icon: RefreshCcwIcon,
    title: "Upskilling and mobility",
    text: "Feedback turns assessment into a development loop for teams and internal pathways.",
  },
  {
    icon: SearchCheckIcon,
    title: "Validation over time",
    text: "Repeated attempts reveal adaptation, calibration, and AI-readiness growth across cohorts.",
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

function StepNumber({ index, prefix }: { index: number; prefix?: string }) {
  return (
    <span className="font-mono text-xs font-medium tracking-wide text-[#9b9b9b]">
      {prefix ? `${prefix} ` : null}
      {String(index + 1).padStart(2, "0")}
    </span>
  );
}

function ProblemCard({ item, index }: { item: (typeof problemSignals)[number]; index: number }) {
  return (
    <motion.article className={cn(cardClass, "relative overflow-hidden p-7")} variants={revealVariants}>
      <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-[#b31b1b]" />
      <StepNumber index={index} />
      <h3 className="mt-4 text-xl font-semibold leading-snug text-[#1f1f1f]">{item.title}</h3>
      <p className="mt-3 text-base leading-7 text-[#555]">{item.text}</p>
    </motion.article>
  );
}

function FrameworkPillar({ item }: { item: (typeof frameworkPillars)[number] }) {
  const Icon = item.icon;

  return (
    <motion.article className={cn(cardClass, "p-8")} variants={revealVariants}>
      <IconFrame icon={Icon} className="size-12" />
      <h3 className="mt-6 text-2xl font-semibold leading-tight tracking-[-0.01em] text-[#1f1f1f]">{item.title}</h3>
      <p className="mt-3 text-base leading-7 text-[#555]">{item.text}</p>
    </motion.article>
  );
}

function PrincipleCard({ item, index }: { item: (typeof designPrinciples)[number]; index: number }) {
  const Icon = item.icon;

  return (
    <motion.article className={cn(cardClass, "flex gap-5 p-7")} variants={revealVariants}>
      <IconFrame icon={Icon} />
      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-xl font-semibold leading-snug text-[#1f1f1f]">{item.title}</h3>
          <span className="pt-1.5">
            <StepNumber index={index} />
          </span>
        </div>
        <p className="mt-2 text-base leading-7 text-[#555]">{item.text}</p>
      </div>
    </motion.article>
  );
}

function PracticeNode({ item, index }: { item: (typeof practices)[number]; index: number }) {
  const Icon = item.icon;

  return (
    <motion.article className={cn(cardClass, "p-6")} variants={revealVariants}>
      <div className="flex items-center justify-between gap-4">
        <IconFrame icon={Icon} className="size-10" />
        <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#b31b1b]">Step {String(index + 1).padStart(2, "0")}</span>
      </div>
      <h3 className="mt-5 text-xl font-semibold leading-tight text-[#1f1f1f]">{item.title}</h3>
      <p className="mt-2 text-[15px] leading-7 text-[#555]">{item.text}</p>
    </motion.article>
  );
}

function GrowthValidationCard({ item }: { item: (typeof growthValidationItems)[number] }) {
  const Icon = item.icon;

  return (
    <motion.article className={cn(cardClass, "p-7")} variants={revealVariants}>
      <IconFrame icon={Icon} />
      <h3 className="mt-6 text-xl font-semibold leading-snug text-[#1f1f1f]">{item.title}</h3>
      <p className="mt-2 text-base leading-7 text-[#555]">{item.text}</p>
    </motion.article>
  );
}

function PersonCard({ person }: { person: Person }) {
  const content = (
    <>
      <div className="relative aspect-square overflow-hidden rounded-2xl bg-[#e8e2dc] ring-1 ring-inset ring-black/5">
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
        <h3 className="text-base font-semibold leading-snug text-[#1f1f1f] sm:text-lg">{person.name}</h3>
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
  const heroRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroImageY = useTransform(heroScroll, [0, 1], ["0%", "7%"]);
  const heroTextY = useTransform(heroScroll, [0, 1], ["0%", "-4%"]);

  return (
    <MotionConfig reducedMotion="user" transition={{ ease: smoothEase }}>
      <SiteHeader items={navItems} />
      <main className="min-h-screen overflow-x-hidden bg-[#fbfaf7] text-[#1f1f1f]">
        <section ref={heroRef} id="about" className="relative min-h-[100svh] overflow-hidden bg-[#120f0d] text-white">
          <motion.div className="absolute inset-0" style={reducedMotion ? undefined : { y: heroImageY }}>
            <Image
              alt="People collaborating in a learning workspace with a subtle AI network overlay"
              className="object-cover"
              fill
              priority
              sizes="100vw"
              src={withSiteBasePath("/images/aiw-hero-modern.png")}
              unoptimized
            />
          </motion.div>
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(12,13,18,0.88)_0%,rgba(12,13,18,0.58)_38%,rgba(12,13,18,0.1)_72%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(12,13,18,0.45)_0%,rgba(12,13,18,0)_44%,rgba(12,13,18,0.7)_100%)]" />
          <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-[1304px] items-center px-5 pb-16 pt-28 lg:px-8 lg:pb-20 lg:pt-32">
            <motion.div
              animate={reducedMotion ? undefined : "visible"}
              className="max-w-4xl"
              initial={reducedMotion ? undefined : "hidden"}
              style={reducedMotion ? undefined : { y: heroTextY }}
              variants={staggerVariants}
            >
              <motion.p
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-medium tracking-wide text-white/85 backdrop-blur-md"
                variants={heroVariants}
              >
                <span aria-hidden="true" className="size-1.5 rounded-full bg-white" />
                A Cornell University research initiative
              </motion.p>
              <motion.h1
                className={cn("mt-6", heroHeadingClass)}
                variants={heroVariants}
              >
                Measure and Grow AI-ready workforce skills with realistic work simulations.
              </motion.h1>
              <motion.p className="mt-6 max-w-2xl text-pretty text-lg leading-8 text-white/80 sm:text-xl sm:leading-9" variants={heroVariants}>
                We create AI-scaled, case-based simulations that reveal how people use AI, adapt to feedback, and collaborate with others under realistic workplace constraints.
              </motion.p>
              <motion.div className="mt-10 flex flex-col gap-3 sm:flex-row [&>div]:w-full sm:[&>div]:w-auto" variants={heroVariants}>
                <CtaButton
                  className={cn(primaryButtonClass, "w-full sm:w-auto")}
                  href="#evidence"
                  size="lg"
                >
                  Explore the model
                  <ArrowRightIcon data-icon="inline-end" />
                </CtaButton>
                <CtaButton
                  className={cn(ghostButtonClass, "w-full sm:w-auto")}
                  href="#team"
                  size="lg"
                  variant="outline"
                >
                  Meet our team
                </CtaButton>
              </motion.div>
            </motion.div>
          </div>
        </section>

        <section id="team" className={cn(sectionClass, "bg-white")}>
          <div className={containerClass}>
            <SectionHeader
              align="center"
              label="Our team"
              title="Meet the team"
              lead="Faculty, staff, and students from across Cornell building and studying AI-ready workforce simulations together."
            />
            <Reveal className="mx-auto mt-12 max-w-[1120px]">
              <figure>
                <div className="relative aspect-[3/2] overflow-hidden rounded-3xl bg-[#e8e2dc] shadow-[0_30px_60px_-30px_rgba(80,48,30,0.45)] ring-1 ring-inset ring-black/5">
                  <Image
                    alt="Members of the AI-Ready Workforce team standing together outside a glass building at Cornell"
                    className="object-cover"
                    fill
                    priority
                    quality={90}
                    sizes="(min-width: 1180px) 1120px, 100vw"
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

        <section id="problem" className={cn(sectionClass, "bg-[#fbfaf7]")}>
          <div className={containerClass}>
            <SectionHeader
              label="Problem"
              title="Workforce decisions need better evidence of real capability."
              lead="Employers need to see how people frame problems, use AI, evaluate evidence, adapt to feedback, and communicate decisions in role-relevant work."
            />
            <StaggerGroup className="mt-12 grid gap-5 lg:grid-cols-3">
              {problemSignals.map((item, index) => (
                <ProblemCard key={item.title} index={index} item={item} />
              ))}
            </StaggerGroup>
          </div>
        </section>

        <section id="framework" className={cn(sectionClass, "bg-white")}>
          <div className={containerClass}>
            <SectionHeader
              label="Framework"
              title="Three competencies define AI-ready work."
              lead="Our framework separates practical AI use from the human capabilities that make AI-supported work effective, trustworthy, and learnable."
            />
            <StaggerGroup className="mt-12 grid gap-5 md:grid-cols-3">
              {frameworkPillars.map((item) => (
                <FrameworkPillar key={item.title} item={item} />
              ))}
            </StaggerGroup>
          </div>
        </section>

        <section id="evidence" className={cn(sectionClass, "bg-[#fbfaf7]")}>
          <div className={containerClass}>
            <SectionHeader
              label="Design principles"
              title="Case-based simulations that make work visible."
              lead="Each simulation links role-relevant tasks, source materials, AI collaboration, work artifacts, and reviewer evidence into an inspectable assessment record."
            />
            <StaggerGroup className="mt-12 grid gap-5 md:grid-cols-2">
              {designPrinciples.map((item, index) => (
                <PrincipleCard key={item.title} index={index} item={item} />
              ))}
            </StaggerGroup>
          </div>
        </section>

        <section id="practices" className={cn(sectionClass, "bg-white")}>
          <div className={containerClass}>
            <SectionHeader
              label="Six practices"
              title="A common work pattern reveals AI-ready behavior."
              lead="Across roles, simulations follow a shared pattern: plan the work, prepare the evidence, collaborate with AI, adapt through feedback, and deliver a decision-ready artifact."
            />
            <StaggerGroup className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {practices.map((item, index) => (
                <PracticeNode key={item.title} index={index} item={item} />
              ))}
            </StaggerGroup>
          </div>
        </section>

        <section className={cn(sectionClass, "bg-[#fbfaf7]")}>
          <div className={cn(containerClass, "grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)] lg:items-center lg:gap-16")}>
            <Reveal>
              <SectionLabel>Assessment evidence loop</SectionLabel>
              <h2 className={cn(sectionHeadingClass, "max-w-xl")}>Every score points to what the person actually did.</h2>
              <p className={cn(leadClass, "mt-5 max-w-xl")}>
                The system is designed around visible behavioral evidence, reviewer calibration, feedback, and partner learning—not opaque scores.
              </p>
            </Reveal>
            <Reveal className="overflow-hidden rounded-2xl border border-[#e6e0d8] bg-white p-2 shadow-[0_30px_70px_-30px_rgba(80,48,30,0.3)]">
              <div className="relative aspect-[16/10] overflow-hidden rounded-xl">
                <Image
                  alt="Light assessment evidence loop connecting simulation, evidence, review, and scoring"
                  className="object-cover"
                  fill
                  sizes="(min-width: 1024px) 680px, 100vw"
                  src={withSiteBasePath("/images/aiw-assessment-loop-light.png")}
                />
              </div>
            </Reveal>
          </div>
        </section>

        <section className={cn(sectionClass, "bg-white")}>
          <div className={containerClass}>
            <SectionHeader
              label="Growth and validation"
              title="Measure capability. Help people improve."
              lead="Simulations can support hiring and promotion, but also upskilling, internal mobility, and workforce-wide AI-readiness assessment. Participants receive feedback, try again, and show how quickly they adapt."
            />
            <StaggerGroup className="mt-12 grid gap-5 md:grid-cols-3">
              {growthValidationItems.map((item) => (
                <GrowthValidationCard key={item.title} item={item} />
              ))}
            </StaggerGroup>
          </div>
        </section>

        <section id="news" className={cn(sectionClass, "bg-[#fbfaf7]")}>
          <div className={containerClass}>
            <SectionHeader
              label="News"
              title="Where we have shared our work"
              lead="Talks, panels, and events where our team has presented the initiative to researchers, employers, and policymakers."
            />
            <NewsList />
          </div>
        </section>

        <section id="resources" className={cn(sectionClass, "bg-white")}>
          <div className={containerClass}>
            <SectionHeader
              label="Resources"
              title="Read our vision. Use our tools."
              lead="We publish our methods and release our software openly so that others can use, test, and improve on them."
            />
            <StaggerGroup className="mt-12 grid gap-5 md:grid-cols-3">
              {featuredResources.map((resource) => (
                <ResourceCard key={resource.id} resource={resource} />
              ))}
            </StaggerGroup>
            <Reveal className="mt-10">
              <CtaButton className={primaryButtonClass} href="/resources/">
                See all resources
                <ArrowRightIcon data-icon="inline-end" />
              </CtaButton>
            </Reveal>
          </div>
        </section>

        <footer id="contact" className="scroll-mt-16 bg-[#b31b1b] px-5 pb-10 pt-20 text-white lg:px-8 lg:pt-24">
          <div className={containerClass}>
            <Reveal className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-16">
              <div className="max-w-3xl">
                <SectionLabel tone="inverted">Contact</SectionLabel>
                <h2 className={cn("mt-4 text-white", headingSizeClass)}>Partner with us to build and validate AI-ready workforce simulations.</h2>
                <p className="mt-5 max-w-2xl text-pretty text-lg leading-8 text-white/85">
                  We are recruiting employer partners to co-design realistic use cases, pilot simulations, and evaluate evidence together.
                </p>
                <p className="mt-6 flex items-start gap-2 text-sm leading-6 text-white/75">
                  <MapPinIcon aria-hidden="true" className="mt-1 size-4 shrink-0" />
                  Computing and Information Science Building 363, Cornell University, Ithaca, NY
                </p>
              </div>
              <CtaButton className={whiteButtonClass} href={contactHref}>
                Contact the team
                <MailIcon />
              </CtaButton>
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
