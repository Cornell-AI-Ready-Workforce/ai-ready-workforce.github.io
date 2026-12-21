"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";

import { SectionLabel, heroHeadingClass, heroVariants, staggerVariants } from "@/components/site/site-ui";
import { cn } from "@/lib/utils";

/** Light editorial hero for inner pages (Resources, Vision Paper), matching the home and Partners heroes. */
export function PageHero({ label, title, children }: { label: string; title: ReactNode; children?: ReactNode }) {

  return (
    <section className="relative overflow-hidden border-b border-[#e6e0d8] bg-[#f4f0ea] text-[#1f1f1f]">
      <div className="relative z-10 mx-auto max-w-[1304px] px-5 pb-16 pt-32 lg:px-8 lg:pb-24 lg:pt-44">
        <motion.div
          animate="visible"
          className="max-w-4xl"
          initial="hidden"
          variants={staggerVariants}
        >
          <motion.div variants={heroVariants}>
            <SectionLabel>{label}</SectionLabel>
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
