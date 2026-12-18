"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

import { SectionLabel, heroHeadingClass, heroVariants, staggerVariants } from "@/components/site/site-ui";
import { cn } from "@/lib/utils";

/** Dark hero for inner pages (Resources, Vision Paper), matching the Partners page hero. */
export function PageHero({ label, title, children }: { label: string; title: ReactNode; children?: ReactNode }) {
  const reducedMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-[#120f0d] text-white">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_85%_10%,rgba(179,27,27,0.38),transparent_55%),radial-gradient(ellipse_at_0%_100%,rgba(179,27,27,0.16),transparent_50%)]"
      />
      <div className="relative z-10 mx-auto max-w-[1304px] px-5 pb-16 pt-32 lg:px-8 lg:pb-24 lg:pt-44">
        <motion.div
          animate={reducedMotion ? undefined : "visible"}
          className="max-w-4xl"
          initial={reducedMotion ? undefined : "hidden"}
          variants={staggerVariants}
        >
          <motion.div variants={heroVariants}>
            <SectionLabel tone="inverted">{label}</SectionLabel>
          </motion.div>
          <motion.h1 className={cn("mt-5", heroHeadingClass)} variants={heroVariants}>
            {title}
          </motion.h1>
          {children ? <motion.div variants={heroVariants}>{children}</motion.div> : null}
        </motion.div>
      </div>
    </section>
  );
}

/** Compact red footer for inner pages. The landing and Partners pages keep their own fuller footers. */
export function SimpleFooter({ children }: { children?: ReactNode }) {
  return (
    <footer id="contact" className="scroll-mt-16 bg-[#b31b1b] px-5 pb-10 pt-16 text-white lg:px-8 lg:pt-20">
      <div className="mx-auto max-w-[1240px]">
        {children}
        <div className="mt-10 border-t border-white/20 pt-6">
          <p className="text-sm text-white/70">&copy; 2026 AI-Ready Workforce.</p>
        </div>
      </div>
    </footer>
  );
}
