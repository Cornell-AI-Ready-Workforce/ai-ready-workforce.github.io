"use client";

import { Reveal } from "@/components/site/site-ui";

// An illustrative slice of the AI fluency knowledge graph, which is in
// development. The skills are the four AI fluency dimensions the platform
// scores; the behaviors are examples, not the graph's actual nodes.
const skills = [
  { name: "Delegation", behaviors: ["Picks what to hand to AI", "Keeps judgment calls for people"] },
  { name: "Description", behaviors: ["Gives context and constraints", "Says what a good result is"] },
  { name: "Discernment", behaviors: ["Checks output against sources", "Catches errors and gaps"] },
  { name: "Diligence", behaviors: ["Stands behind the hand-in", "Follows the AI-use policy"] },
];

const ROOT = { x: 78, y: 210 };
const SKILL_X = 250;
const LEAF_X = 420;
const skillY = (i: number) => 60 + i * 100;
const leafY = (i: number, j: number) => skillY(i) - 20 + j * 40;

function curve(x1: number, y1: number, x2: number, y2: number) {
  const mx = (x1 + x2) / 2;
  return `M${x1} ${y1}C${mx} ${y1} ${mx} ${y2} ${x2} ${y2}`;
}

function GraphSvg() {
  return (
    <svg
      aria-labelledby="kg-title kg-desc"
      className="h-auto w-full"
      role="img"
      viewBox="0 0 690 420"
      xmlns="http://www.w3.org/2000/svg"
    >
      <title id="kg-title">Illustrative slice of the AI fluency knowledge graph</title>
      <desc id="kg-desc">
        AI fluency branches into four skills (delegation, description, discernment, and diligence), and each skill links to observable behaviors that a simulation can capture.
      </desc>
      <g fill="none" stroke="#d4d4d4" strokeWidth="1.5">
        {skills.map((skill, i) => (
          <path key={skill.name} d={curve(ROOT.x + 56, ROOT.y, SKILL_X - 62, skillY(i))} />
        ))}
      </g>
      <g fill="none" stroke="#d4d4d4" strokeDasharray="4 4" strokeWidth="1.25">
        {skills.flatMap((skill, i) => skill.behaviors.map((_, j) => <path key={`${skill.name}-${j}`} d={curve(SKILL_X + 62, skillY(i), LEAF_X - 8, leafY(i, j))} />))}
      </g>

      <rect fill="#b31b1b" height="44" rx="22" width="124" x={ROOT.x - 62} y={ROOT.y - 22} />
      <text fill="#fff" fontSize="16" fontWeight="600" textAnchor="middle" x={ROOT.x} y={ROOT.y + 5}>
        AI fluency
      </text>

      {skills.map((skill, i) => (
        <g key={skill.name}>
          <rect fill="#fff" height="36" rx="18" stroke="#b31b1b" strokeOpacity="0.45" width="124" x={SKILL_X - 62} y={skillY(i) - 18} />
          <text fill="#222222" fontSize="15" fontWeight="600" textAnchor="middle" x={SKILL_X} y={skillY(i) + 5}>
            {skill.name}
          </text>
          {skill.behaviors.map((behavior, j) => (
            <g key={behavior}>
              <circle cx={LEAF_X} cy={leafY(i, j)} fill="#222222" fillOpacity="0.75" r="4.5" />
              <text fill="#555" fontSize="15" x={LEAF_X + 12} y={leafY(i, j) + 4.5}>
                {behavior}
              </text>
            </g>
          ))}
        </g>
      ))}
    </svg>
  );
}

export function KnowledgeGraphPreview() {
  return (
    <Reveal className="mt-16 grid gap-10 overflow-hidden rounded-2xl border border-[#dedede] bg-white p-7 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:items-center lg:gap-12 lg:p-10">
      <div>
        <span className="inline-flex rounded-full bg-[#b31b1b]/[0.08] px-2.5 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-[#b31b1b]">In development</span>
        <h3 className="mt-4 font-serif text-[1.85rem] font-normal leading-tight tracking-[-0.01em] text-[#222222]">An open knowledge graph of AI fluency</h3>
        <p className="mt-3 text-base leading-7 text-[#555]">
          We are mapping AI fluency into a graph that links broad competencies to specific skills, and skills to the observable behaviors that show them in a simulation. The graph will make explicit which behaviors count as evidence for which skill, guide feedback toward the next skill to work on, and let others build assessments and learning materials that fit the same map.
        </p>
        <p className="mt-4 text-sm leading-6 text-[#888]">The figure is an illustrative slice. The behaviors shown are examples, not the graph itself.</p>
      </div>
      <div className="rounded-xl bg-[#f5f5f5] p-4 sm:p-6">
        <GraphSvg />
      </div>
    </Reveal>
  );
}
