"use client";

import { motion } from "motion/react";
import { MapPinIcon } from "lucide-react";

import { revealVariants, StaggerGroup } from "@/components/site/site-ui";

import { newsItems } from "./news-data";

export function NewsList() {
  return (
    <StaggerGroup className="mt-12 divide-y divide-[#e6e0d8] border-y border-[#e6e0d8]">
      {newsItems.map((item) => (
        <motion.article
          key={`${item.date}-${item.title}`}
          className="grid gap-2 py-7 sm:grid-cols-[180px_minmax(0,1fr)] sm:gap-8 lg:grid-cols-[200px_minmax(0,1fr)]"
          variants={revealVariants}
        >
          <div>
            <time className="text-sm font-semibold text-[#1f1f1f]" dateTime={item.date}>
              {item.displayDate}
            </time>
            <p className="mt-1 font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-[#b31b1b]">{item.kind}</p>
          </div>
          <div className="max-w-3xl">
            <h3 className="font-serif text-xl font-normal leading-snug text-[#1f1f1f] sm:text-2xl">{item.title}</h3>
            <p className="mt-2 text-base leading-7 text-[#555]">{item.text}</p>
            <p className="mt-2 inline-flex items-center gap-1.5 text-sm text-[#777]">
              <MapPinIcon aria-hidden="true" className="size-3.5 shrink-0" />
              {item.place}
            </p>
          </div>
        </motion.article>
      ))}
    </StaggerGroup>
  );
}
