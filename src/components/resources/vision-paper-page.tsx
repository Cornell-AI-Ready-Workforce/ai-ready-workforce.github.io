"use client";

import type { ReactNode } from "react";
import { MotionConfig } from "motion/react";
import { ArrowLeftIcon, MailIcon } from "lucide-react";

import { PageHero, SimpleFooter } from "@/components/site/page-hero";
import {
  CtaButton,
  Reveal,
  SectionLabel,
  SiteHeader,
  contactHref,
  ghostButtonClass,
  headingSizeClass,
  smoothEase,
  whiteButtonClass,
  type NavItem,
} from "@/components/site/site-ui";
import { withSiteBasePath } from "@/lib/site-path";
import { cn } from "@/lib/utils";

// Nav links are plain <a> tags, so they carry the base path themselves; CtaButton uses next/link, which adds it.
const navItems: NavItem[] = [
  { label: "Home", href: withSiteBasePath("/") },
  { label: "Resources", href: withSiteBasePath("/resources/") },
  { label: "Take Part", href: withSiteBasePath("/partners/"), highlight: true },
];

const authors = ["René Kizilcec", "Michèle Belot", "Steven Jackson", "Thorsten Joachims", "JR Keller", "Philipp Kircher", "Paul Krause", "Rachel Slama"];

const keyInsights = [
  "AI is breaking the old proxies (résumés, degrees, job titles) faster than we are building new ways to see who is actually good at the job.",
  "Three human capacities have outsized importance in today's AI economy: how well workers use AI (“AI fluency”), how well they collaborate (“relational fluency”), and how fast they learn and improve with feedback (“adaptive flexibility”).",
  "Practice-based work simulations can make hidden skills visible, teachable, and improvable.",
  "Two questions are still open: does this kind of observation predict real job performance, and does the feedback help workers improve?",
];

function A({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a className="font-medium text-[#b31b1b] underline decoration-[#b31b1b]/30 underline-offset-4 hover:decoration-[#b31b1b]" href={href} rel="noreferrer" target="_blank">
      {children}
    </a>
  );
}

function H2({ children }: { children: ReactNode }) {
  return <h2 className="!mt-14 text-balance text-2xl font-semibold leading-tight tracking-[-0.01em] text-[#222222] sm:text-[1.75rem]">{children}</h2>;
}

function PullQuote({ children }: { children: ReactNode }) {
  return (
    <blockquote className="!my-10 border-l-[3px] border-[#b31b1b] pl-6 text-pretty text-xl font-medium leading-8 text-[#222222] sm:text-2xl sm:leading-9">
      {children}
    </blockquote>
  );
}

export function VisionPaperPage() {
  return (
    <MotionConfig reducedMotion="user" transition={{ ease: smoothEase }}>
      <SiteHeader items={navItems} />
      <main className="min-h-screen overflow-x-hidden bg-white text-[#222222]">
        <PageHero label="Vision paper · September 2026" title="Room to Grow in the AI Economy">
          <p className="mt-6 max-w-3xl text-pretty text-lg leading-8 text-[#4a4a4a] sm:text-xl sm:leading-9">
            Leveraging the power of simulations to reveal workers&apos; potential to grow alongside AI in three human capacities, and the evidence needed to know it works.
          </p>
          <p className="mt-8 max-w-3xl text-sm leading-6 text-[#666]">
            <span className="font-semibold text-[#222222]">{authors.join(", ")}</span>
            <br />
            Cornell University · Written for the Laude Institute&apos;s Moonshots // ONE program
          </p>
        </PageHero>

        <article className="px-5 py-16 lg:px-8 lg:py-24">
          {/* Not wrapped in Reveal: the article is taller than the viewport, so an in-view threshold would never fire. */}
          <div className="mx-auto max-w-[720px] space-y-6 text-pretty text-lg leading-8 text-[#333]">
            <aside className="!mb-12 rounded-2xl border border-[#b31b1b]/20 bg-[#fdf3f3] p-6 lg:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#b31b1b]">Key insights</p>
              <ul className="mt-4 space-y-3 text-base leading-7 text-[#444]">
                {keyInsights.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span aria-hidden="true" className="mt-[11px] size-1.5 shrink-0 rounded-full bg-[#b31b1b]" />
                    {item}
                  </li>
                ))}
              </ul>
            </aside>

            <H2>Meet the hidden workforce in the new AI economy</H2>
            <p>
              Marisol has answered phones at a regional bank for eleven years. Two years ago an AI assistant began handling the routine calls, and what reached her desk changed: the frightened widow whose account was frozen, the small-business owner three days away from missing payroll. She got good at these. She also learned, without anyone teaching her, to check the AI assistant&apos;s suggested answers against policy before repeating them, because twice it had been confidently wrong.
            </p>
            <p>
              The assistant was built to handle calls, not to help Marisol get better at her job. Nothing at work is. Yet there is no record of what she learned; when the bank reorganizes, her HR file says “Customer Service Representative II, eleven years.” Down the hall, the people running the reorganization know they need employees who can work with AI and with people in distress, and they cannot say which of their two thousand representatives can do those well. Marisol may be let go by an institution that needs exactly what she has learned to do. Researchers call people like her hidden workers: talent that firms already employ and cannot see.
            </p>
            <p>
              Marisol&apos;s problem is not a figment of our imagination: it is a reality for many workers in today&apos;s AI-powered economy, and it is about to become widespread. Society is living through one of the fastest technological shifts in its history, and an old pattern is repeating: labor-saving tools arrive faster than we find new uses for the people who did the labor. Meanwhile, people are still hired and promoted through résumés, degrees, and thirty-minute interviews, tools designed for an economy of stable jobs and predictable skills. Training programs, corporate academies, and online courses exist in abundance; what is missing are ways to see how a person actually works with these tools, to help them get better at it, and to recognize it when they do.
            </p>
            <p>
              We assembled a team of learning scientists, labor economists, computer scientists, and experts in employer engagement to build a suite of tools that allow workers to signal their expertise tackling real work tasks and improve with personalized feedback. Our team at the Cornell AI-Ready Workforce Initiative has shared early versions of these tools with over 50 employers and started testing them in real workplace settings. If we are successful, we will build a large library of realistic work simulations in which people show how they actually work, get better at the parts they have not yet mastered, and are recognized for both, whether they are being hired, moving within a firm, or looking for a way into a new field.
            </p>

            <H2>The gap between what work demands and what helps people grow is widening</H2>
            <p>
              AI-native companies run with fewer people in broader roles: a 2026 <A href="https://www.hbs.edu/ris/download.aspx?name=26-090.pdf">study</A> of AI-native startups found that they employ about a quarter fewer people than comparable firms, with fewer entry-level workers and fewer managers. Bigger jobs require judgment, which used to be built slowly, through years of small tasks under supervision. Those rungs are disappearing.
            </p>
            <p>
              Using AI does not replace domain expertise. In a three-month <A href="https://www.nber.org/papers/w35720">experiment</A>{" "}with 133 patent lawyers, an AI drafting assistant improved everyone&apos;s work, and juniors gained the most while using it. But afterward, tested without the tool, only the experienced lawyers, not the juniors, had become better judges. While fluency with the tool produced better output, it did not, on its own, produce expertise.
            </p>
            <PullQuote>The wrong question is whether someone can use AI. The better question is how a person grows alongside it while still learning the job itself.</PullQuote>
            <p>
              By growth we mean more than picking up skills: becoming a better judge of what matters, more useful to the people one works with, and more confident in one&apos;s own capability as the tools keep changing.
            </p>

            <H2>Three human capacities that will grow in value as machines take over technical work</H2>
            <p>
              When machines take over technical work, three human capacities grow in value. First, how a person works with the machine: deciding what is worth delegating, describing the goal precisely, judging what comes back, and standing behind what goes out under their name. We call this <A href="https://ringling.libguides.com/ai/framework">AI fluency</A>, and the parts that matter most happen outside the chat window, in what people check, revise, and refuse to pass along. Increasingly this happens in teams, where one person&apos;s unchecked output becomes the next person&apos;s input. Without a trained human checking the AI output, workers risk passing on errors and inaccuracies that can have real-world consequences.
            </p>
            <p>
              A second human capacity with outsized importance in the AI economy is how a person works with other people. As routine tasks leave human hands, what remains is the work between people: resolving a disagreement before it festers, keeping a team oriented when the plan changes, repairing a relationship after a mistake. We call this relational fluency. A third capacity is how fast a person learns. The AI economy asks people to change their habits not over decades but within months, repeatedly, so how quickly someone improves matters more than how good they are today. We call this adaptive flexibility: absorbing feedback, carrying lessons to unfamiliar tasks, staying effective as tools change.
            </p>
            <PullQuote>Nobody measures these critical human capacities well, so they are neither taught nor rewarded, and the people who have them stay hidden.</PullQuote>
            <p>
              Employers want these capacities and workers have them, or can learn them. All three grow with practice and feedback. But nobody measures them well, so they are neither taught nor rewarded. What makes work engaging, surveys <A href="https://www.gallup.com/workplace/349484/state-of-the-global-workplace.aspx">show</A>, is whether someone encourages your development, talks to you about your progress, and gives you room to learn and grow.
            </p>
            <p>
              For most of history, employers judged people by watching them work: the master watched the apprentice at the bench. Mass employment made that impossible, so we replaced direct observation with proxies: a degree, a résumé, and a half-hour interview to get hired; a job title and an annual review once inside. Generative AI has undermined many proxies. Résumés are now written by AI, screening tests are passed with it, and candidates in video interviews read answers suggested to them in real time. Yet the same technology makes direct observation feasible again, in low-stakes settings and with the person&apos;s consent.
            </p>
            <p>
              Our simulations are built with employers and inside real jobs rather than as generic tests of AI skill, because for most jobs it is the combination that matters: knowing the work and knowing how to work with machines. People have access to an AI assistant just as they would on the job. Every action and inaction becomes evidence: which source documents are opened or ignored, which AI claims are checked against anything outside the conversation or go unverified. The scoring is done by AI at scale, and every score must cite something the person did or failed to do. Decades of <A href="https://doi.org/10.1037/0033-2909.124.2.262">research</A> rank work samples among the most predictive hiring tools because they let a person without the right credential show that they can nevertheless do the work, and where they need more practice.
            </p>

            <H2>Can simulations diagnose where workers can improve, and then help them grow?</H2>
            <p>
              Then the simulation does something a test never does. It teaches people how they worked: where they trusted the assistant too readily, where they gave it too little context, where they missed the chance to check a claim against its source. Then they try again on a fresh scenario that exercises the same skills. This is deliberate practice, the method behind expertise in music, surgery, and sports: attempt, receive specific feedback, attempt again, in a setting where mistakes are cheap. In our early experiments, such feedback markedly improved how people worked with AI on the next task.
            </p>
            <p>
              Two open questions drive our scientific efforts. The first is whether the measurement is meaningful: whether what we observe in forty minutes of simulated work predicts how people perform and grow on the job across roles, and how much of that depends on knowing the domain rather than knowing how to work with AI. The second is how feedback should be delivered so that it produces learning and curiosity rather than compliance. People take shortcuts on tests imposed on them; they do not take shortcuts on practice that makes them better at work they care about.
            </p>

            <H2>Toward a vision of workers thriving in the new AI economy</H2>
            <p>
              Success for our team looks like this: employers co-design every task, our methods and results are published, and an open benchmark invites others to build feedback that helps people grow faster than ours does. This is a rigorous, open science of learning on the job.
            </p>
            <p>
              Success for the worker looks like this: it is 2030. Marisol has stayed in her role because she was able to signal to her employer that she knows what to do when a frightened person needs someone on the other end of the line. She picks three scenarios built from the kinds of calls she found hardest last month, works through them with an AI assistant, and walks away with two things: a record of what she can do, with the evidence attached, and feedback specific enough to practice on. She is no longer hidden.
            </p>
            <p>
              People want meaningful work. They live longer and change jobs more often than any generation before them, and they are happier, <A href="https://www.gallup.com/workplace/349484/state-of-the-global-workplace.aspx">surveys find</A>, when their work is enjoyable, gives them choices, and improves other people&apos;s lives. The system that serves them needs to be trustworthy infrastructure that helps people grow alongside the machines beside them, and notices when they do.
            </p>

            <div className="!mt-14 border-t border-[#dedede] pt-8 text-base leading-7 text-[#555]">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#b31b1b]">The team</p>
              <p className="mt-3">
                René Kizilcec directs the Future of Learning Lab and studies how people learn with technology. Rachel Slama studies how organizations build an AI-ready workforce. Michèle Belot and Philipp Kircher are labor economists who have run experiments with thousands of job seekers. Thorsten Joachims pioneered machine learning from the traces people leave when they use systems. JR Keller studies how organizations hire and move talent. Steven Jackson studies how institutions absorb new technology, and Paul Krause leads eCornell, which upskills working adults worldwide.
              </p>
            </div>
          </div>
        </article>

        <SimpleFooter>
          <Reveal className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-16">
            <div className="max-w-3xl">
              <SectionLabel tone="inverted">Get involved</SectionLabel>
              <h2 className={cn("mt-4 text-white", headingSizeClass)}>Help us build the evidence</h2>
              <p className="mt-5 max-w-2xl text-pretty text-lg leading-8 text-white/85">
                We are looking for employers to co-design simulations, workforce organizations to take part in studies, and researchers to test whether they work.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col [&>div]:w-full sm:[&>div]:w-auto lg:[&>div]:w-full">
              <CtaButton className={cn(whiteButtonClass, "w-full")} href={contactHref}>
                Contact the team
                <MailIcon />
              </CtaButton>
              <CtaButton className={cn(ghostButtonClass, "w-full border-white/60 bg-transparent px-7 hover:bg-white/10")} href="/resources/" variant="outline">
                <ArrowLeftIcon />
                All resources
              </CtaButton>
            </div>
          </Reveal>
        </SimpleFooter>
      </main>
    </MotionConfig>
  );
}
