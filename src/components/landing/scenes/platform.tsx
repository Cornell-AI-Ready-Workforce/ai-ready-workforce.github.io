// The AI Fluency scenes, drawn by the platform repository's own code in aiw/.
import type { ReactNode } from "react";

import { dawn } from "./aiw/dawn";
import { dusk } from "./aiw/dusk";
import { night } from "./aiw/night";
import { noon } from "./aiw/noon";

const BODIES: Record<string, () => ReactNode> = {
  "recovery-day": () => dawn().body,
  "customer-faq": noon,
  "public-notice": dusk,
  "customer-complaints": night,
};

// From tryout-library/art/crop.ts: each picture's main subject, in view-box x.
const FOCUS: Record<string, number> = { "recovery-day": 400, "customer-faq": 398, "public-notice": 455, "customer-complaints": 451 };

export function platformScene(key: string, featured: boolean): ReactNode {
  return (
    <svg viewBox={featured ? "0 0 800 500" : `${FOCUS[key] - 330} 78 660 307`} preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      {BODIES[key]()}
    </svg>
  );
}
