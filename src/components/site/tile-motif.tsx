"use client";

import { motion } from "motion/react";

import { smoothEase } from "@/components/site/site-ui";

// Illustrations built from the "leaf" tile of the AI-Ready Workforce logo: a
// square with two opposite corners rounded. Colors are Cornell red, charcoal
// and greys, as in the logo.

const RED = "#b31b1b";
const INK = "#2f2f2f";
const MID = "#9d9d9d";
const LIGHT = "#d6d3cf";
const PALE = "#e8e4de";

type Tile = { c: number; r: number; fill: string; flip?: boolean };

function leafPath(x: number, y: number, s: number, flip = false) {
  const R = s * 0.3;
  const k = s * 0.04;
  // Rounded top-left and bottom-right (or top-right and bottom-left when flipped).
  if (!flip) {
    return `M${x + R} ${y}H${x + s - k}Q${x + s} ${y} ${x + s} ${y + k}V${y + s - R}A${R} ${R} 0 0 1 ${x + s - R} ${y + s}H${x + k}Q${x} ${y + s} ${x} ${y + s - k}V${y + R}A${R} ${R} 0 0 1 ${x + R} ${y}Z`;
  }
  return `M${x + k} ${y}H${x + s - R}A${R} ${R} 0 0 1 ${x + s} ${y + R}V${y + s - k}Q${x + s} ${y + s} ${x + s - k} ${y + s}H${x + R}A${R} ${R} 0 0 1 ${x} ${y + s - R}V${y + k}Q${x} ${y} ${x + k} ${y}Z`;
}

function TileSet({ tiles, cols, rows, cell = 100, gap = 14, animate = false, label }: { tiles: Tile[]; cols: number; rows: number; cell?: number; gap?: number; animate?: boolean; label?: string }) {
  const step = cell + gap;
  const w = cols * step - gap;
  const h = rows * step - gap;

  return (
    <svg aria-hidden={label ? undefined : true} aria-label={label} className="h-auto w-full" role={label ? "img" : undefined} viewBox={`0 0 ${w} ${h}`} xmlns="http://www.w3.org/2000/svg">
      {tiles.map((t, i) => {
        const d = leafPath(t.c * step, t.r * step, cell, t.flip);
        if (!animate) return <path key={i} d={d} fill={t.fill} />;
        return (
          <motion.path
            key={i}
            animate={{ opacity: 1, y: 0 }}
            d={d}
            fill={t.fill}
            initial={{ opacity: 0, y: 18 }}
            transition={{ delay: 0.15 + i * 0.05, duration: 0.7, ease: smoothEase }}
          />
        );
      })}
    </svg>
  );
}

// The hero: a rising staircase of tiles, read bottom-left to top-right, with
// Cornell red marking growth.
const heroTiles: Tile[] = [
  { c: 4, r: 0, fill: RED },
  { c: 3, r: 1, fill: LIGHT },
  { c: 4, r: 1, fill: INK },
  { c: 2, r: 2, fill: PALE },
  { c: 3, r: 2, fill: MID },
  { c: 4, r: 2, fill: LIGHT },
  { c: 1, r: 3, fill: LIGHT },
  { c: 2, r: 3, fill: RED },
  { c: 3, r: 3, fill: PALE },
  { c: 4, r: 3, fill: MID },
  { c: 0, r: 4, fill: INK },
  { c: 1, r: 4, fill: PALE },
  { c: 2, r: 4, fill: MID },
  { c: 3, r: 4, fill: LIGHT },
  { c: 4, r: 4, fill: PALE },
];

export function HeroTiles() {
  return <TileSet animate cols={5} rows={5} tiles={heroTiles} />;
}

const focusTiles: Record<"ai" | "relational" | "adaptive", { cols: number; rows: number; tiles: Tile[] }> = {
  // A person and AI side by side, with the human tile in red.
  ai: {
    cols: 2,
    rows: 2,
    tiles: [
      { c: 0, r: 0, fill: RED },
      { c: 1, r: 0, fill: MID },
      { c: 0, r: 1, fill: LIGHT },
      { c: 1, r: 1, fill: INK },
    ],
  },
  // Two tiles turned toward each other.
  relational: {
    cols: 2,
    rows: 2,
    tiles: [
      { c: 0, r: 0, fill: INK, flip: true },
      { c: 1, r: 0, fill: RED },
      { c: 0, r: 1, fill: LIGHT },
      { c: 1, r: 1, fill: PALE, flip: true },
    ],
  },
  // A short climb that ends in red.
  adaptive: {
    cols: 2,
    rows: 2,
    tiles: [
      { c: 1, r: 0, fill: RED },
      { c: 0, r: 1, fill: MID },
      { c: 1, r: 1, fill: LIGHT },
    ],
  },
};

export function FocusTiles({ kind }: { kind: keyof typeof focusTiles }) {
  const set = focusTiles[kind];
  return <TileSet cell={100} cols={set.cols} gap={12} rows={set.rows} tiles={set.tiles} />;
}
