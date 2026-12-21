import type { Metadata } from "next";

import { ResourcesPage } from "@/components/resources/resources-page";

export const metadata: Metadata = {
  title: "Open Resources: Simulations, Assessments, and Software",
  description:
    "Free, open-source resources from the Cornell AI-Ready Workforce Initiative: the AI fluency simulation platform, sample assessments with rubrics, the AI Fluency Review skill, the relational fluency study apps, and our vision paper.",
  alternates: { canonical: "/resources/" },
  openGraph: { url: "/resources/", images: ["/images/og-image.jpg"] },
};

export default function Resources() {
  return <ResourcesPage />;
}
