import type { Metadata } from "next";

import { PartnersPage } from "@/components/partners/partners-page";

export const metadata: Metadata = {
  title: "Take Part in Our Research",
  description:
    "Employers, educators, and workforce organizations take part in Cornell research on measuring and developing skills for work with AI: describe how roles work, co-design simulations, and run studies with their teams, at no cost and anonymously if preferred.",
  alternates: { canonical: "/partners/" },
  openGraph: { url: "/partners/", images: ["/images/og-image.jpg"] },
};

export default function Partners() {
  return <PartnersPage />;
}
