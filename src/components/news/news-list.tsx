"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { MapPinIcon } from "lucide-react";

import { revealVariants, StaggerGroup } from "@/components/site/site-ui";
import { withSiteBasePath } from "@/lib/site-path";
import { cn } from "@/lib/utils";

import { newsItems, type NewsMedia } from "./news-data";

const mediaFrameClass = "relative aspect-[4/3] w-full overflow-hidden rounded-xl ring-1 ring-inset ring-black/5";

function NewsMediaTile({ media }: { media: NewsMedia }) {
  if (media.kind === "photo") {
    return (
      <div className={cn(mediaFrameClass, "bg-[#e5e5e5]")}>
        <Image
          alt={media.alt}
          className="object-cover"
          fill
          sizes="(min-width: 1024px) 240px, (min-width: 640px) 200px, 100vw"
          src={withSiteBasePath(media.src)}
        />
      </div>
    );
  }

  if (media.kind === "logo") {
    return (
      <div className={cn(mediaFrameClass, "flex items-center justify-center bg-white p-6 ring-[#dedede]")}>
        <div className="relative size-full">
          <Image alt={media.alt} className="object-contain" fill sizes="240px" src={withSiteBasePath(media.src)} unoptimized />
        </div>
      </div>
    );
  }

  return (
    <div className={cn(mediaFrameClass, "flex items-center justify-center bg-[#f5f5f5] p-6 text-center")}>
      <p className="font-serif text-lg leading-snug text-[#222222]">{media.label}</p>
    </div>
  );
}

export function NewsList() {
  return (
    <StaggerGroup className="mt-12 divide-y divide-[#dedede] border-y border-[#dedede]">
      {newsItems.map((item) => (
        <motion.article
          key={`${item.date}-${item.title}`}
          className={cn(
            "grid gap-2 py-7 sm:grid-cols-[180px_minmax(0,1fr)] sm:gap-8 lg:grid-cols-[200px_minmax(0,1fr)]",
            item.media && "sm:grid-cols-[180px_minmax(0,1fr)_200px] lg:grid-cols-[200px_minmax(0,1fr)_240px]",
          )}
          variants={revealVariants}
        >
          <div>
            <time className="text-sm font-semibold text-[#222222]" dateTime={item.date}>
              {item.displayDate}
            </time>
            <p className="mt-1 font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-[#b31b1b]">{item.kind}</p>
          </div>
          <div className="max-w-3xl">
            <h3 className="font-serif text-xl font-normal leading-snug text-[#222222] sm:text-2xl">{item.title}</h3>
            <p className="mt-2 text-base leading-7 text-[#555]">{item.text}</p>
            <p className="mt-2 inline-flex items-center gap-1.5 text-sm text-[#777]">
              <MapPinIcon aria-hidden="true" className="size-3.5 shrink-0" />
              {item.place}
            </p>
          </div>
          {item.media ? (
            <div className="mt-4 max-w-sm sm:mt-0">
              <NewsMediaTile media={item.media} />
            </div>
          ) : null}
        </motion.article>
      ))}
    </StaggerGroup>
  );
}
