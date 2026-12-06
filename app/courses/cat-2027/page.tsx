import type { Metadata } from "next";
import Hero from "./sections/hero";
import Mentors from "./sections/mentors";
import Results from "./sections/results";
import StartEarly from "./sections/start-early";
import System from "./sections/system";
import Compare from "./sections/compare";
import Inclusions from "./sections/inclusions";
import Courses from "@/app/hero_sections/courses";
import Faq from "./sections/faq";
import ClosingCta from "./sections/closing-cta";
import Footer, { type Sections } from "@/app/components/footer";

const TITLE = "CAT 2027 Batch 1 | IIMpact";
const DESCRIPTION =
  "CAT 2027 Batch 1 by CAT 100%ilers. 1 in 4 IIMpactors scored 99+%ile in CAT 2025. Starts 15 Dec 2026. Only 100 seats.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "https://www.iimpact.mba/courses/cat-2027" },
  // Next replaces (doesn't merge) these objects, so the site defaults are repeated.
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://www.iimpact.mba/courses/cat-2027",
    siteName: "IIMpact",
    images: [{ url: "https://www.iimpact.mba/og-image.png", width: 1200, height: 630, alt: TITLE }],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["https://www.iimpact.mba/og-image.png"],
  },
};

// The footer's "On this page" links.
const SECTIONS: Sections[] = [
  { label: "Mentors", href: "#mentors" },
  { label: "Results", href: "#results" },
  { label: "Why start early", href: "#start-early" },
  { label: "3-Phase System", href: "#system" },
  { label: "IIMpact vs others", href: "#compare" },
  { label: "Plans", href: "#plans" },
  { label: "FAQ", href: "#faq" },
];

export default function Cat2027Page() {
  return (
    <div className="overflow-x-hidden">
      <Hero />
      <Mentors />
      <Results />
      <StartEarly />
      <System />
      <Compare />
      <Inclusions />
      {/* Pricing reuses the home page section; #plans is what the hero's "See plans" button targets. */}
      <div id="plans">
        <Courses title="Pick your plan" />
      </div>
      <Faq />
      <ClosingCta />
      <Footer section={SECTIONS} />
    </div>
  );
}
