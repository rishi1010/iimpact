import type { Metadata } from "next";
import Hero from "./sections/hero";
import Mentors from "./sections/mentors";
import Results from "./sections/results";
import Method from "./sections/method";
import Compare from "./sections/compare";
import Ecosystem from "./sections/ecosystem";
import Plans from "./sections/plans";
import ClosingCta from "./sections/closing-cta";
import Footer, { type Sections } from "@/app/components/footer";

const TITLE = "WAT-PI 2026-27 | IIMpact";
const DESCRIPTION =
  "WAT-PI 2026-27 by FMS & IIM Bangalore alums. 96% BLACKI conversion in WAT-PI 2026. Starts 15 Dec 2026. Only 50 seats.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "https://www.iimpact.mba/courses/watpi-2026-27" },
  // Next replaces (doesn't merge) these objects, so the site defaults are repeated.
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://www.iimpact.mba/courses/watpi-2026-27",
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
  { label: "Method", href: "#method" },
  { label: "IIMpact vs others", href: "#compare" },
  { label: "What you get", href: "#ecosystem" },
  { label: "Plans", href: "#plans" },
];

export default function Watpi2026Page() {
  return (
    <div className="overflow-x-hidden">
      <Hero />
      <Mentors />
      <Results />
      <Method />
      <Compare />
      <Ecosystem />
      <Plans />
      <ClosingCta />
      <Footer section={SECTIONS} />
    </div>
  );
}
