"use client";

// Shared theme and building blocks for every page on the site, so the landing
// page and the partners page stay visually identical.

import Image from "next/image";
import Link from "next/link";
import type { ComponentProps, ComponentType, ReactNode } from "react";
import { useState } from "react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll, type Variants } from "motion/react";
import { MenuIcon, XIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { withSiteBasePath } from "@/lib/site-path";
import { cn } from "@/lib/utils";

export type IconComponent = ComponentType<{ className?: string }>;

export type NavItem = { label: string; href: string; highlight?: boolean };

export const smoothEase: [number, number, number, number] = [0.22, 1, 0.36, 1];
export const contactHref = "https://cornell.ca1.qualtrics.com/jfe/form/SV_bKKQKsOe0Y54mYm";

// Shared type scale and surfaces so every section reads at the same rhythm.
export const headingSizeClass = "font-serif text-balance text-3xl font-normal leading-[1.08] tracking-[-0.015em] sm:text-4xl lg:text-[2.9rem]";
// Hero headings take their color from the page (dark text on the light heroes).
export const heroHeadingClass = "font-serif text-balance text-[clamp(2.25rem,6vw,5.25rem)] font-normal leading-[1.02] tracking-[-0.025em]";
export const sectionHeadingClass = cn("mt-4 text-[#1f1f1f]", headingSizeClass);
export const leadClass = "text-pretty text-lg leading-8 text-[#555]";
export const sectionClass = "scroll-mt-16 px-5 py-20 lg:px-8 lg:py-24";
export const containerClass = "mx-auto max-w-[1240px]";
export const cardClass =
  "rounded-2xl border border-[#e6e0d8] bg-white shadow-[0_1px_2px_rgba(31,31,31,0.04)] transition-[border-color,box-shadow] duration-300 hover:border-[#b31b1b]/25 hover:shadow-[0_20px_44px_-24px_rgba(80,48,30,0.28)]";
// The base Button trims padding next to inline icons; pills keep it symmetric.
export const pillButtonClass =
  "h-12 rounded-full px-6 text-sm font-semibold has-data-[icon=inline-end]:pr-6 has-data-[icon=inline-start]:pl-6";
export const primaryButtonClass = cn(pillButtonClass, "bg-[#b31b1b] text-white shadow-[0_12px_32px_-12px_rgba(179,27,27,0.7)] hover:bg-[#8f1414]");
export const ghostButtonClass = cn(pillButtonClass, "border-white/30 bg-white/10 text-white backdrop-blur-md hover:bg-white/20 hover:text-white");
export const outlineButtonClass = cn(pillButtonClass, "border-[#1f1f1f]/25 bg-transparent text-[#1f1f1f] hover:bg-[#1f1f1f]/[0.05]");
export const whiteButtonClass = cn(pillButtonClass, "bg-white px-7 text-[#b31b1b] hover:bg-[#f2e9e4]");

export const revealVariants: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.62, ease: smoothEase },
  },
};

export const staggerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.06,
    },
  },
};

export const heroVariants: Variants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.74, ease: smoothEase },
  },
};

type CtaButtonProps = {
  href: string;
  children: ReactNode;
  className?: string;
  variant?: ComponentProps<typeof Button>["variant"];
  size?: ComponentProps<typeof Button>["size"];
};

export function CtaButton({ href, children, className, variant, size = "lg" }: CtaButtonProps) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.div
      className="inline-flex"
      whileHover={reducedMotion ? undefined : { y: -2 }}
      whileTap={reducedMotion ? undefined : { y: 0, scale: 0.985 }}
      transition={{ duration: 0.22, ease: smoothEase }}
    >
      <Button nativeButton={false} render={<Link href={href} />} variant={variant} size={size} className={cn("items-center justify-center", className)}>
        <span className="inline-flex items-center justify-center gap-2 leading-none [&_svg]:mt-0 [&_svg]:shrink-0">
          {children}
        </span>
      </Button>
    </motion.div>
  );
}

export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  // No reduced-motion branch here: the server renders the hidden starting state,
  // so swapping in a plain div on the client left the content invisible for
  // visitors who prefer reduced motion. MotionConfig reducedMotion="user" on each
  // page already drops the movement for them.
  return (
    <motion.div
      className={className}
      initial="hidden"
      transition={{ delay }}
      variants={revealVariants}
      viewport={{ once: true, amount: 0.18 }}
      whileInView="visible"
    >
      {children}
    </motion.div>
  );
}

export function StaggerGroup({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div className={className} initial="hidden" variants={staggerVariants} viewport={{ once: true, amount: 0.03 }} whileInView="visible">
      {children}
    </motion.div>
  );
}

export function SectionLabel({ children, tone = "default" }: { children: ReactNode; tone?: "default" | "inverted" }) {
  const inverted = tone === "inverted";

  return (
    <p className={cn("inline-flex items-center gap-2.5 font-mono text-[12px] font-medium uppercase tracking-[0.1em]", inverted ? "text-white/80" : "text-[#b31b1b]")}>
      <span aria-hidden="true" className={cn("size-2 rounded-[2px] rounded-tl-[5px] rounded-br-[5px]", inverted ? "bg-white/70" : "bg-[#b31b1b]")} />
      {children}
    </p>
  );
}

export function SectionHeader({
  label,
  title,
  lead,
  align = "split",
}: {
  label: string;
  title: ReactNode;
  lead?: ReactNode;
  align?: "split" | "center";
}) {
  if (align === "center") {
    return (
      <Reveal className="mx-auto max-w-2xl text-center">
        <SectionLabel>{label}</SectionLabel>
        <h2 className={sectionHeadingClass}>{title}</h2>
        {lead ? <p className={cn(leadClass, "mt-5")}>{lead}</p> : null}
      </Reveal>
    );
  }

  return (
    <Reveal className="grid gap-6 border-t border-[#d9d0c5] pt-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-end lg:gap-16">
      <div>
        <SectionLabel>{label}</SectionLabel>
        <h2 className={cn(sectionHeadingClass, "max-w-2xl")}>{title}</h2>
      </div>
      {lead ? <p className={cn(leadClass, "max-w-xl lg:pb-1")}>{lead}</p> : null}
    </Reveal>
  );
}

export function IconFrame({ icon: Icon, className }: { icon: IconComponent; className?: string }) {
  return (
    <div className={cn("grid size-11 shrink-0 place-items-center rounded-xl bg-[#b31b1b]/[0.07] text-[#b31b1b] ring-1 ring-inset ring-[#b31b1b]/15", className)}>
      <Icon className="size-5" />
    </div>
  );
}

function AIWMark() {
  return (
    <div className="flex items-center gap-3">
      <Image alt="" className="size-11 object-contain" height={64} src={withSiteBasePath("/images/aiw-logo.png")} unoptimized width={64} />
      <p className="text-[15px] font-semibold leading-[1.1] tracking-[-0.005em] text-[#1f1f1f]">
        Cornell
        <br />
        AI-Ready Workforce
        <br />
        Initiative
      </p>
    </div>
  );
}

/** Fixed light header, so the logo shows in its own colors; a shadow appears once scrolled. The logo always links home. */
export function SiteHeader({ items }: { items: NavItem[] }) {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (value) => {
    setScrolled(value > 24);
  });

  const solid = scrolled || menuOpen;

  return (
    <motion.header
      animate="visible"
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-300",
        "border-b border-t-4 border-[#e6e0d8] border-t-[#b31b1b] bg-[#fbfaf7]",
        solid && "shadow-[0_8px_24px_-16px_rgba(31,31,31,0.25)]",
      )}
      initial="hidden"
      variants={heroVariants}
    >
      <nav aria-label="Main navigation" className="mx-auto flex h-[76px] max-w-[1304px] items-center justify-between gap-5 px-5 lg:h-[84px] lg:px-8">
        <Link href={withSiteBasePath("/")} aria-label="Cornell AI-Ready Workforce Initiative home">
          <AIWMark />
        </Link>
        <div className="hidden items-center gap-1 xl:flex">
          {items.map((item) => (
            <a
              key={item.href}
              className={cn(
                "rounded-full transition",
                item.highlight
                  ? "ml-3 bg-[#b31b1b] px-4 py-2 text-sm font-semibold text-white hover:bg-[#8f1414]"
                  : "px-3.5 py-2 text-sm font-medium text-[#444] hover:bg-[#b31b1b]/[0.06] hover:text-[#1f1f1f]",
              )}
              href={item.href}
            >
              {item.label}
            </a>
          ))}
        </div>
        <button
          aria-controls="mobile-menu"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          className="grid size-10 place-items-center rounded-full border border-[#e6e0d8] text-[#1f1f1f] transition hover:bg-[#b31b1b]/[0.06] xl:hidden"
          onClick={() => setMenuOpen((open) => !open)}
          type="button"
        >
          {menuOpen ? <XIcon className="size-5" /> : <MenuIcon className="size-5" />}
        </button>
      </nav>
      {menuOpen ? (
        <div id="mobile-menu" className="border-t border-[#e6e0d8] px-5 pb-5 pt-2 xl:hidden">
          <div className="grid gap-1">
            {items.map((item) => (
              <a
                key={item.href}
                className={cn(
                  "transition",
                  item.highlight
                    ? "mt-2 rounded-full bg-[#b31b1b] px-4 py-3 text-center text-sm font-semibold text-white hover:bg-[#8f1414]"
                    : "rounded-lg px-3 py-3 text-base font-medium text-[#333] hover:bg-[#b31b1b]/[0.06] hover:text-[#1f1f1f]",
                )}
                href={item.href}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      ) : null}
    </motion.header>
  );
}
