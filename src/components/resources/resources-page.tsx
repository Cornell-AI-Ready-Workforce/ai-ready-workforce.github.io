"use client";

import Image from "next/image";
import { MotionConfig } from "motion/react";
import { ArrowUpRightIcon, MailIcon } from "lucide-react";

import { PageHero, SimpleFooter } from "@/components/site/page-hero";
import {
  CtaButton,
  Reveal,
  SectionHeader,
  SectionLabel,
  SiteHeader,
  StaggerGroup,
  contactHref,
  containerClass,
  headingSizeClass,
  primaryButtonClass,
  sectionClass,
  smoothEase,
  whiteButtonClass,
  type NavItem,
} from "@/components/site/site-ui";
import { withSiteBasePath } from "@/lib/site-path";
import { cn } from "@/lib/utils";

import { ResourceCard } from "./resource-card";
import { resources } from "./resources-data";

const navItems: NavItem[] = [
  { label: "Home", href: withSiteBasePath("/") },
  { label: "Vision Paper", href: withSiteBasePath("/vision-paper/") },
  { label: "Software", href: "#software" },
  { label: "Partner With Us", href: withSiteBasePath("/partners/"), highlight: true },
];

const visionPaper = resources.find((resource) => resource.id === "vision-paper")!;
const platform = resources.find((resource) => resource.id === "platform")!;
const otherSoftware = resources.filter((resource) => resource.id !== "vision-paper" && resource.id !== "platform");

export function ResourcesPage() {
  return (
    <MotionConfig reducedMotion="user" transition={{ ease: smoothEase }}>
      <SiteHeader items={navItems} />
      <main className="min-h-screen overflow-x-hidden bg-[#fbfaf7] text-[#1f1f1f]">
        <PageHero label="Resources" title="Papers, software, and tools from our work">
          <p className="mt-6 max-w-3xl text-pretty text-lg leading-8 text-[#4a4a4a] sm:text-xl sm:leading-9">
            We publish our methods and release our software openly so that others can use, test, and improve on them.
          </p>
        </PageHero>

        <section id="writing" className={cn(sectionClass, "bg-[#fbfaf7]")}>
          <div className={cn(containerClass, "grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16")}>
            <Reveal className="lg:sticky lg:top-28 lg:self-start">
              <SectionLabel>Writing</SectionLabel>
              <h2 className={cn("mt-4 text-[#1f1f1f]", headingSizeClass)}>Vision paper</h2>
            </Reveal>
            <StaggerGroup>
              <ResourceCard resource={visionPaper} />
            </StaggerGroup>
          </div>
        </section>

        <section id="software" className={cn(sectionClass, "bg-white")}>
          <div className={containerClass}>
            <SectionHeader
              label="Software"
              title="Open tools for measuring and growing how people work with AI"
              lead="Our simulation platform, sample assessments, and AI Fluency Review are open source under the MIT license. The relational fluency apps hold the code for our ongoing study."
            />

            <Reveal className="mt-12 grid overflow-hidden rounded-2xl border border-[#e6e0d8] bg-[#fbfaf7] lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
              <div className="flex flex-col p-7 lg:p-10">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#b31b1b]">{platform.kind}</p>
                <h3 className="mt-2 text-2xl font-semibold leading-tight tracking-[-0.01em] text-[#1f1f1f]">{platform.title}</h3>
                <p className="mt-1.5 text-sm leading-6 text-[#777]">{platform.meta}</p>
                <p className="mt-4 flex-1 text-base leading-7 text-[#555]">{platform.text}</p>
                <div className="mt-8">
                  <CtaButton className={primaryButtonClass} href={platform.href}>
                    {platform.linkLabel}
                    <ArrowUpRightIcon data-icon="inline-end" />
                  </CtaButton>
                </div>
              </div>
              <div className="border-t border-[#e6e0d8] bg-white p-2 lg:border-l lg:border-t-0">
                <div className="relative aspect-[16/10] overflow-hidden rounded-xl ring-1 ring-inset ring-black/5">
                  <Image
                    alt="The simulation workspace: the task brief, a conversation with the AI assistant, the progress panel with sources, and the decision memo being drafted"
                    className="object-cover object-left-top"
                    fill
                    sizes="(min-width: 1024px) 700px, 100vw"
                    src={withSiteBasePath("/images/resources/platform-workspace.jpg")}
                  />
                </div>
              </div>
            </Reveal>

            <StaggerGroup className="mt-5 grid gap-5 md:grid-cols-2">
              {otherSoftware.map((resource) => (
                <ResourceCard key={resource.id} resource={resource} />
              ))}
            </StaggerGroup>
          </div>
        </section>

        <SimpleFooter>
          <Reveal className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-16">
            <div className="max-w-3xl">
              <SectionLabel tone="inverted">Get in touch</SectionLabel>
              <h2 className={cn("mt-4 text-white", headingSizeClass)}>Want to use or build on our work?</h2>
              <p className="mt-5 max-w-2xl text-pretty text-lg leading-8 text-white/85">
                We welcome researchers, employers, and workforce organizations who want to test these tools, adapt them, or study them with us.
              </p>
            </div>
            <CtaButton className={whiteButtonClass} href={contactHref}>
              Contact the team
              <MailIcon />
            </CtaButton>
          </Reveal>
        </SimpleFooter>
      </main>
    </MotionConfig>
  );
}
