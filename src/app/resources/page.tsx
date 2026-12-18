import type { Metadata } from "next";

import { ResourcesPage } from "@/components/resources/resources-page";

export const metadata: Metadata = {
  title: "Resources — Cornell AI-Ready Workforce Initiative",
  description:
    "Our vision paper and open-source software from the Cornell AI-Ready Workforce Initiative: the simulation platform, the AI Fluency Review skill, and the relational fluency study apps.",
};

export default function Resources() {
  return <ResourcesPage />;
}
