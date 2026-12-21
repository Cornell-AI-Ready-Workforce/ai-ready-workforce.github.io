import type { Metadata } from "next";

import { PartnersPage } from "@/components/partners/partners-page";

export const metadata: Metadata = {
  title: "Partner With Us",
  description:
    "Partner with Cornell to co-design and validate realistic work simulations that measure whether people can do their work well with AI. Partner organizations shape what we build, run it with their own teams, and see the results first.",
  alternates: { canonical: "/partners/" },
  openGraph: { url: "/partners/", images: ["/images/og-image.jpg"] },
};

export default function Partners() {
  return <PartnersPage />;
}
