import type { Metadata } from "next";

import { VisionPaperPage } from "@/components/resources/vision-paper-page";

export const metadata: Metadata = {
  title: "Room to Grow in the AI Economy (Vision Paper)",
  description:
    "Vision paper by Kizilcec, Belot, Jackson, Joachims, Keller, Kircher, Krause and Slama: how practice-based work simulations can reveal workers' potential to grow alongside AI in three human capacities, and the evidence needed to know it works.",
  alternates: { canonical: "/vision-paper/" },
  openGraph: { url: "/vision-paper/", images: ["/images/og-image.jpg"] },
};

export default function VisionPaper() {
  return <VisionPaperPage />;
}
