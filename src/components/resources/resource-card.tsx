"use client";

import { motion } from "motion/react";
import { ArrowRightIcon, ArrowUpRightIcon, BotIcon, ClipboardCheckIcon, CodeXmlIcon, FileTextIcon, FlaskConicalIcon } from "lucide-react";

import { IconFrame, cardClass, revealVariants, type IconComponent } from "@/components/site/site-ui";
import { cn } from "@/lib/utils";

import type { Resource, ResourceKind } from "./resources-data";

const kindIcons: Record<ResourceKind, IconComponent> = {
  "Vision paper": FileTextIcon,
  "Open-source software": CodeXmlIcon,
  "Open assessments": ClipboardCheckIcon,
  "AI skill": BotIcon,
  "Research software": FlaskConicalIcon,
};

export function ResourceCard({ resource, className }: { resource: Resource; className?: string }) {
  const LinkIcon = resource.external ? ArrowUpRightIcon : ArrowRightIcon;

  return (
    <motion.article className={cn(cardClass, "group relative flex flex-col p-7 lg:p-8", className)} variants={revealVariants}>
      <div className="flex items-center justify-between gap-4">
        <IconFrame icon={kindIcons[resource.kind]} />
        <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#9b9b9b]">{resource.date}</span>
      </div>
      <p className="mt-6 font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-[#b31b1b]">{resource.kind}</p>
      <h3 className="mt-2 font-serif text-2xl font-normal leading-snug text-[#222222]">
        <a
          className="after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-[#b31b1b]"
          href={resource.href}
          {...(resource.external ? { rel: "noreferrer", target: "_blank" } : {})}
        >
          {resource.title}
        </a>
      </h3>
      {resource.meta ? <p className="mt-1.5 text-sm leading-6 text-[#777]">{resource.meta}</p> : null}
      <p className="mt-3 flex-1 text-base leading-7 text-[#555]">{resource.text}</p>
      <p className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#b31b1b]">
        {resource.linkLabel}
        <LinkIcon aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
      </p>
    </motion.article>
  );
}
