"use client";

import type { ReactNode } from "react";
import { MotionConfig, motion, useReducedMotion } from "motion/react";
import {
  ArrowRightIcon,
  BrainCircuitIcon,
  Building2Icon,
  CheckIcon,
  ClockIcon,
  GiftIcon,
  HandshakeIcon,
  InfoIcon,
  MailIcon,
  MapPinIcon,
  PlusIcon,
  RefreshCcwIcon,
  SearchCheckIcon,
  UserIcon,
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
  sectionHeadingClass,
  smoothEase,
  staggerVariants,
  whiteButtonClass,
  type IconComponent,
  type NavItem,
} from "@/components/site/site-ui";
import { cn } from "@/lib/utils";

// Partners-page sections only. The logo in the header is the way back to the landing page.
const navItems: NavItem[] = [
  { label: "Ways to Partner", href: "#ways" },
  { label: "Data & Privacy", href: "#data" },
  { label: "Deliverables", href: "#deliverables" },
  { label: "Timeline", href: "#timeline" },
  { label: "FAQ", href: "#faq" },
  { label: "Start a Conversation", href: "#cta", highlight: true },
];

const heroAssurances = ["No cost", "No software to install", "Your organization can stay anonymous"];

const competencies: { icon: IconComponent; title: string; text: string }[] = [
  {
    icon: BrainCircuitIcon,
    title: "AI Fluency",
    text: "Deciding when and how to use AI, describing the work clearly, evaluating what comes back, and taking responsibility for the result. Measured individually and across team workflows.",
  },
  {
    icon: RefreshCcwIcon,
    title: "Adaptive Flexibility",
    text: "How quickly someone picks up a new approach, integrates feedback, and carries what they learned into the next task.",
  },
  {
    icon: HandshakeIcon,
    title: "Relational Fluency",
    text: "Working through the human parts AI does not remove: giving hard feedback, repairing after a mistake, and keeping a room safe enough that people say what they actually think.",
  },
];

const partnershipTiers = [
  {
    number: "1",
    title: "Tell us how the work really happens",
    cost: "About one hour, one conversation",
    text: "We interview someone who knows a role well and turn what they describe into a work pattern — the sequence of decisions a real task actually involves. This is the raw material for everything else we build. You get early access to whatever we build from it, and no further obligation.",
  },
  {
    number: "2",
    title: "Co-design a simulation for a role you care about",
    cost: "Two to three hours of subject-matter-expert time",
    text: "We build a scenario around work your people actually do, with your documents, your constraints, and your definition of a good outcome. You review it, we revise it, and you keep access to the result. The competency framework and scoring stay constant; the content is yours.",
  },
  {
    number: "3",
    title: "Run a pilot with your team",
    cost: "About one hour per participant · eight to nine weeks end to end",
    text: "Forty to sixty of your employees complete the simulation. Each one receives private feedback. You receive an aggregate report on where the capability sits, where the gaps are, and how much those gaps closed after a single round of feedback — plus a written interpretation from us and a live debrief.",
  },
  {
    number: "4",
    title: "Help us establish whether this predicts anything",
    cost: "Ongoing, for organizations willing to go further",
    text: "The open research question is whether simulation performance predicts outcomes employers actually care about — ramp time, quality, retention, promotion readiness. Answering it requires partners willing to connect assessment results to outcomes over time. If that interests you, it is the most valuable thing you can do with us.",
  },
];

const timeline = [
  ["0", "Intro call. Agree scope, participant count, and how results will be shared"],
  ["1–3", "Data Use Agreement in review, in parallel with the co-design session and scenario build"],
  ["4", "Participant recruitment and internal communications"],
  ["5–6", "Participants complete the simulation. Each receives feedback immediately"],
  ["7–8", "Analysis; aggregate report and written interpretation delivered"],
  ["8–9", "Leadership debrief"],
];

const frequentlyAsked = [
  {
    question: "Is this a test our employees can fail?",
    answer: "No, and we would push back on running it that way. It is a development instrument. Results are not tied to employment decisions, and we ask partners to say so explicitly when they invite people to participate.",
  },
  {
    question: "Do participants need to already use AI tools?",
    answer: "No. Part of what the simulation measures is what someone does when a capable tool is available and they have to decide whether and how to use it. We do ask which tools your people actually have access to, so the scenario reflects their real environment rather than a generic one.",
  },
  {
    question: "Which AI model does the simulation use?",
    answer: "The environment is model-agnostic and we configure it to resemble the tooling your participants actually have.",
  },
  {
    question: "Can we stay anonymous?",
    answer: "Yes. Your organization is unnamed in all public materials and publications unless you opt in. Several of our partners prefer this and it changes nothing about what you receive.",
  },
  {
    question: "How much of our leadership's time does this take?",
    answer: "For a pilot, roughly two hours from the executive sponsor, two to three hours from the subject-matter experts who help design the scenario, and three to four hours from whoever coordinates logistics. Participant time is about an hour each.",
  },
  {
    question: "We are a smaller organization. Is a pilot still worth it?",
    answer: "A full pilot needs around forty participants to produce a signal worth acting on. Below that, the first two ways in are a better fit and are equally useful to us.",
  },
  {
    question: "What happens after a pilot?",
    answer: "That is genuinely open, and depends on what we find. Some partners run a second cohort, some extend to new functions, and some tell us it did not earn a place in their process. We want to know either way.",
  },
];

function formatWeeks(weeks: string) {
  return weeks.includes("–") ? `Weeks ${weeks}` : `Week ${weeks}`;
}

/** Long-form prose section: heading on the left (sticky on desktop), paragraphs on the right. */
function ProseSection({ id, label, title, children, className }: { id?: string; label: string; title: string; children: ReactNode; className?: string }) {
  return (
    <section id={id} className={cn(sectionClass, className)}>
      <div className={cn(containerClass, "grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16")}>
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <SectionLabel>{label}</SectionLabel>
          <h2 className={sectionHeadingClass}>{title}</h2>
        </Reveal>
        <Reveal className="space-y-5 text-pretty text-lg leading-8 text-[#444]">{children}</Reveal>
      </div>
    </section>
  );
}

function InfoCard({ icon, title, children }: { icon: IconComponent; title: string; children: ReactNode }) {
  return (
    <motion.article className={cn(cardClass, "p-7 lg:p-8")} variants={revealVariants}>
      <IconFrame icon={icon} />
      <h3 className="mt-6 text-xl font-semibold leading-snug text-[#1f1f1f]">{title}</h3>
      <p className="mt-3 text-base leading-7 text-[#555]">{children}</p>
    </motion.article>
  );
}

export function PartnersPage() {
  const reducedMotion = useReducedMotion();

  return (
    <MotionConfig reducedMotion="user" transition={{ ease: smoothEase }}>
      <SiteHeader items={navItems} />
      <main className="min-h-screen overflow-x-hidden bg-[#fbfaf7] text-[#1f1f1f]">
        <section className="relative overflow-hidden bg-[#120f0d] text-white">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(ellipse_at_85%_10%,rgba(179,27,27,0.38),transparent_55%),radial-gradient(ellipse_at_0%_100%,rgba(179,27,27,0.16),transparent_50%)]"
          />
          <div className="relative z-10 mx-auto max-w-[1304px] px-5 pb-20 pt-32 lg:px-8 lg:pb-28 lg:pt-44">
            <motion.div
              animate={reducedMotion ? undefined : "visible"}
              className="max-w-4xl"
              initial={reducedMotion ? undefined : "hidden"}
              variants={staggerVariants}
            >
              <motion.div variants={heroVariants}>
                <SectionLabel tone="inverted">For Employers</SectionLabel>
              </motion.div>
              <motion.h1 className={cn("mt-5", heroHeadingClass)} variants={heroVariants}>
                Partner with us
              </motion.h1>
              <motion.p className="mt-6 max-w-3xl text-pretty text-lg leading-8 text-white/80 sm:text-xl sm:leading-9" variants={heroVariants}>
                We build and validate realistic work simulations that measure whether people can actually do their work well with AI in it — not whether they finished a course or say they feel confident. Partner organizations shape what we build, run it with their own teams, and see the results first.
              </motion.p>
              <motion.div className="mt-10 flex flex-col gap-3 sm:flex-row [&>div]:w-full sm:[&>div]:w-auto" variants={heroVariants}>
                <CtaButton className={cn(primaryButtonClass, "w-full sm:w-auto")} href="#cta">
                  Start a conversation
                  <ArrowRightIcon data-icon="inline-end" />
                </CtaButton>
                <CtaButton className={cn(ghostButtonClass, "w-full sm:w-auto")} href="#cta" variant="outline">
                  Book 30 minutes
                </CtaButton>
              </motion.div>
              <motion.ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/70" variants={heroVariants}>
                {heroAssurances.map((item) => (
                  <li key={item} className="inline-flex items-center gap-2">
                    <CheckIcon aria-hidden="true" className="size-4 text-white" />
                    {item}
                  </li>
                ))}
              </motion.ul>
            </motion.div>
          </div>
        </section>

        <ProseSection id="why" label="Why this exists" title="The problem with how AI readiness is measured today" className="bg-[#fbfaf7]">
          <p>Most organizations can report how many employees completed AI training and how many say they feel confident using AI tools. Neither number tells you whether anyone does better work. Course completion measures exposure and self-report measures comfort, and both leave leaders guessing about the thing they actually need to plan around.</p>
          <p>The alternative most often proposed — a skills taxonomy, a certification, a battery of questions about AI — has the opposite problem. It is precise about categories and silent about behavior. Knowing that someone can define a hallucination does not tell you whether they check the output before it goes to a customer.</p>
          <p>What is missing is evidence from the work itself. We put a person into a realistic task from their own function, with AI available, and observe what they do at each step: what they hand to the model and what they keep, how they specify the work, whether they verify against the source, and whether they take responsibility for what they deliver. They receive targeted feedback and attempt a second, comparable task. The change between the two attempts is a measurement in its own right — it separates a gap that closes with coaching from one that does not.</p>
        </ProseSection>

        <section className={cn(sectionClass, "bg-white")}>
          <div className={containerClass}>
            <SectionHeader label="What we measure" title="Three competencies" />
            <StaggerGroup className="mt-12 grid gap-5 md:grid-cols-3">
              {competencies.map((item) => (
                <InfoCard key={item.title} icon={item.icon} title={item.title}>
                  {item.text}
                </InfoCard>
              ))}
            </StaggerGroup>
          </div>
        </section>

        <section id="ways" className={cn(sectionClass, "bg-[#fbfaf7]")}>
          <div className={containerClass}>
            <SectionHeader
              label="Ways to partner"
              title="Four ways in, at four levels of commitment"
              lead="Not every organization is ready to run a pilot, and you do not need to be. Each of these is useful to us on its own, and each one is a reasonable place to stop."
            />
            <StaggerGroup className="mt-12 grid gap-5 md:grid-cols-2">
              {partnershipTiers.map((tier) => (
                <motion.article key={tier.number} className={cn(cardClass, "flex flex-col p-7 lg:p-8")} variants={revealVariants}>
                  <div className="flex items-center justify-between gap-4">
                    <span className="grid size-11 place-items-center rounded-full bg-[#b31b1b] text-lg font-semibold text-white">{tier.number}</span>
                    <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#9b9b9b]">Level {tier.number} of 4</span>
                  </div>
                  <h3 className="mt-6 text-xl font-semibold leading-snug text-[#1f1f1f]">{tier.title}</h3>
                  <p className="mt-3 inline-flex items-start gap-2 self-start rounded-full bg-[#b31b1b]/[0.07] px-3 py-1.5 text-[13px] font-medium leading-5 text-[#b31b1b]">
                    <ClockIcon aria-hidden="true" className="mt-0.5 size-3.5 shrink-0" />
                    {tier.cost}
                  </p>
                  <p className="mt-4 text-base leading-7 text-[#555]">{tier.text}</p>
                </motion.article>
              ))}
            </StaggerGroup>
            <Reveal className="mt-10">
              <CtaButton className={primaryButtonClass} href="#cta">
                Tell us which one fits
                <ArrowRightIcon data-icon="inline-end" />
              </CtaButton>
            </Reveal>
          </div>
        </section>

        <section className={cn(sectionClass, "bg-white")}>
          <div className={containerClass}>
            <SectionHeader label="The exchange" title="What it costs, and what we ask" />
            <StaggerGroup className="mt-12 grid gap-5 md:grid-cols-2">
              <InfoCard icon={GiftIcon} title="What it costs you">
                Nothing. Cornell funds the build, the platform, and the analysis. There is no licence, no per-seat fee, and no commercial commitment attached to a partnership.
              </InfoCard>
              <InfoCard icon={HandshakeIcon} title="What we ask in return">
                This is a research initiative, and the thing we cannot manufacture is work that is real. We ask for the subject-matter-expert time to make a scenario honest, permission to use de-identified data in academic research, and your candid reaction to what we produce — including when it turns out not to be useful. A null result is a finding we need.
              </InfoCard>
            </StaggerGroup>
          </div>
        </section>

        <ProseSection id="data" label="Your people and your data" title="How we handle participation and results" className="bg-[#fbfaf7]">
          <p>Participation is voluntary, carries no employment consequence, and both facts are disclosed to participants before they consent. All data collection runs under Cornell University IRB approval.</p>
          <p>Individual results go to the individual. Your organization receives aggregated, de-identified results at the group or function level, with a minimum reporting group size of five and cross-tabulation limited so small groups cannot be reconstructed. Cornell holds identifiable data as the research data controller; it is not transferred to you.</p>
          <p>We recommend against giving managers visibility into individual results, at least on a first run. The reason is practical rather than ideological: participants who believe their results reach their manager tend to perform to the instrument rather than work the way they normally would, which costs you both the accuracy of the measurement and the honesty of the feedback.</p>
          <p>
            Every partnership is governed by a Data Use Agreement covering purpose, retention, security, and publication. Your organization is not named in any public material or publication unless you choose to be.{" "}
            <a className="font-semibold text-[#b31b1b] underline decoration-[#b31b1b]/30 underline-offset-4 hover:decoration-[#b31b1b]" href="#cta">
              Request our standard data terms →
            </a>
          </p>
        </ProseSection>

        <section id="deliverables" className={cn(sectionClass, "bg-white")}>
          <div className={containerClass}>
            <SectionHeader label="Deliverables" title="What you receive" />
            <StaggerGroup className="mt-12 grid gap-5 md:grid-cols-2">
              <InfoCard icon={UserIcon} title="Each participant, privately">
                A scored profile across each competency dimension, anchored to specific evidence quoted from their own work. Written feedback on what to do differently. Their own change between the first and second attempt.
              </InfoCard>
              <InfoCard icon={Building2Icon} title="Your organization, in aggregate">
                Score distributions by competency and dimension. A dimension-by-function map of strengths and gaps. The growth signal — how much people improved after one round of feedback, and how many did. Behavioral indicators: who verified AI output against the source, who disclosed their AI use, who correctly chose not to use AI at all. Development recommendations tied to specific dimensions. A written interpretation from our team, and a live debrief.
              </InfoCard>
            </StaggerGroup>
            <Reveal className="mt-5 flex gap-4 rounded-2xl border border-[#b31b1b]/20 bg-[#fff7f5] p-6 lg:p-7">
              <InfoIcon aria-hidden="true" className="mt-1 size-5 shrink-0 text-[#b31b1b]" />
              <p className="text-base leading-7 text-[#444]">
                <strong className="font-semibold text-[#b31b1b]">On benchmarks.</strong> No credible external benchmark for these competencies exists yet, and we would rather say so than imply otherwise. What we offer is comparison within your own organization, comparison of each person against their own earlier attempt, and reference distributions from our university pilots. The instrument is built for feedback and development, not for a score that ranks you against an outside standard.
              </p>
            </Reveal>
          </div>
        </section>

        <ProseSection label="Fit" title="Where this works today, and where it does not yet" className="bg-[#fbfaf7]">
          <p>The simulations currently target desk-based work where AI tools sit inside the workflow — analysis, writing, planning, client-facing communication, and the judgment calls around them. We have built scenarios in and around finance, human resources, sales, operations, and technology functions.</p>
          <p>We have not yet built for frontline and field roles where the work is physical and the AI touchpoint is narrower. It is a direction we find genuinely interesting and want partners for, but we would not want an organization to expect a deployable assessment there today.</p>
          <p>Organizations of any size can partner with us. The pilot design needs roughly forty participants to produce a useful signal, but the first three ways in have no size requirement at all.</p>
        </ProseSection>

        <section id="timeline" className={cn(sectionClass, "bg-white")}>
          <div className={cn(containerClass, "grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16")}>
            <Reveal className="lg:sticky lg:top-28 lg:self-start">
              <SectionLabel>Timeline</SectionLabel>
              <h2 className={sectionHeadingClass}>What a pilot looks like, week by week</h2>
              <p className="mt-6 flex gap-3 rounded-2xl border border-[#e6e0d8] bg-[#fbfaf7] p-5 text-sm leading-6 text-[#555]">
                <SearchCheckIcon aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-[#b31b1b]" />
                In our experience the legal review, not the design work, is what moves this date. Starting it in week 0 is the single best thing a partner can do to hold the schedule.
              </p>
            </Reveal>
            <StaggerGroup className="relative">
              <ol className="relative border-l border-[#e6e0d8] pl-8">
                {timeline.map(([weeks, event]) => (
                  <motion.li key={weeks} className="relative pb-8 last:pb-0" variants={revealVariants}>
                    <span aria-hidden="true" className="absolute -left-[39px] top-1.5 size-3.5 rounded-full border-[3px] border-white bg-[#b31b1b] ring-1 ring-[#b31b1b]/30" />
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#b31b1b]">{formatWeeks(weeks)}</p>
                    <p className="mt-1.5 text-lg leading-7 text-[#1f1f1f]">{event}</p>
                  </motion.li>
                ))}
              </ol>
            </StaggerGroup>
          </div>
        </section>

        <section id="faq" className={cn(sectionClass, "bg-[#fbfaf7]")}>
          <div className={cn(containerClass, "grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16")}>
            <Reveal className="lg:sticky lg:top-28 lg:self-start">
              <SectionLabel>Questions</SectionLabel>
              <h2 className={sectionHeadingClass}>Frequently asked</h2>
            </Reveal>
            <StaggerGroup className="grid gap-3">
              {frequentlyAsked.map((item, index) => (
                <motion.details key={item.question} className={cn(cardClass, "group px-6 py-5 open:border-[#b31b1b]/25")} open={index === 0} variants={revealVariants}>
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-lg font-semibold leading-snug text-[#1f1f1f] marker:content-none [&::-webkit-details-marker]:hidden">
                    {item.question}
                    <span aria-hidden="true" className="grid size-7 shrink-0 place-items-center rounded-full bg-[#b31b1b]/[0.07] text-[#b31b1b] transition-transform duration-300 group-open:rotate-45">
                      <PlusIcon className="size-4" />
                    </span>
                  </summary>
                  <p className="mt-3 pr-10 text-base leading-7 text-[#555]">{item.answer}</p>
                </motion.details>
              ))}
            </StaggerGroup>
          </div>
        </section>

        <footer id="cta" className="scroll-mt-16 bg-[#b31b1b] px-5 pb-10 pt-20 text-white lg:px-8 lg:pt-24">
          <div className={containerClass}>
            <Reveal className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-16">
              <div className="max-w-3xl">
                <SectionLabel tone="inverted">Get in touch</SectionLabel>
                <h2 className={cn("mt-4 text-white", headingSizeClass)}>Start with a conversation</h2>
                <p className="mt-5 max-w-2xl text-pretty text-lg leading-8 text-white/85">
                  Tell us what your people do and where AI is changing it. We will tell you honestly whether we can help, and what it would take.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col [&>div]:w-full sm:[&>div]:w-auto lg:[&>div]:w-full">
                <CtaButton className={cn(whiteButtonClass, "w-full")} href={contactHref}>
                  Contact us
                  <MailIcon />
                </CtaButton>
                <CtaButton className={cn(ghostButtonClass, "w-full border-white/60 bg-transparent px-7 hover:bg-white/10")} href={contactHref} variant="outline">
                  Book 30 minutes with our team
                </CtaButton>
              </div>
            </Reveal>

            <div className="mt-14 grid gap-4 border-t border-white/20 pt-8 text-sm leading-6 text-white/80 sm:grid-cols-2">
              <p className="flex items-start gap-2">
                <MailIcon aria-hidden="true" className="mt-1 size-4 shrink-0" />
                <span>
                  <strong className="font-semibold text-white">Rachel Slama</strong>, Associate Director —{" "}
                  <a className="underline decoration-white/40 underline-offset-4 hover:decoration-white" href="mailto:rslama@cornell.edu">
                    rslama@cornell.edu
                  </a>
                </span>
              </p>
              <p className="flex items-start gap-2">
                <MapPinIcon aria-hidden="true" className="mt-1 size-4 shrink-0" />
                Cornell University · Computing and Information Science Building 363 · Ithaca, NY
              </p>
            </div>

            <div className="mt-10 border-t border-white/20 pt-6">
              <p className="text-sm text-white/70">&copy; 2026 AI-Ready Workforce.</p>
            </div>
          </div>
        </footer>
      </main>
    </MotionConfig>
  );
}
