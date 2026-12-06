"use client";

import Image from "next/image";
import { Plus } from "lucide-react";
import CatMentors from "@/app/courses/cat-2027/sections/mentors";

// Copy from the WAT-PI 2026-27 mockup.
const TAGS = {
  "Divyansh Gupta": "Personal narrative & HR specialist",
  "Rishi Mittal": "MBA domain & profile depth specialist",
};

// Spellings and photos from the testimonials data. No photo on file yet for Rhea, Diya and Harsha, so they show initials.
const CONVERTS = [
  { name: "Aryan Chaudhary", school: "FMS Delhi", photo: "/testi-pics/Aryan.jpeg" },
  { name: "Aditya Mukherjee", school: "XLRI", photo: "/testi-pics/Aditya.jpeg" },
  { name: "Arindam Kanoria", school: "IIM Calcutta", photo: "/testi-pics/Arindam.jpeg" },
  { name: "Mohan G Nayak", school: "XLRI", photo: "/testi-pics/Mohan.jpeg" },
  { name: "Eeshan Joshi", school: "IIM Mumbai", photo: "/testi-pics/Eeshan.jpeg" },
  { name: "Rhea Gupta", school: "IIM Kozhikode", photo: null },
  { name: "Diya Nagpal", school: "IIM Lucknow", photo: null },
  { name: "Shweth Shetty", school: "IIM Calcutta", photo: "/testi-pics/Shweth.jpeg" },
  { name: "Harsha G", school: "IIM Bangalore", photo: null },
];
type Convert = (typeof CONVERTS)[number];

/** Section 2: the CAT page's mentor profiles with WAT-PI copy, then last year's converts. */
const Mentors = () => (
  <CatMentors
    h2="We've been where"
    h2Em="you are."
    proof="10,000+ interview candidates mentored to Tier-I B-schools"
    tags={TAGS}
  >
    <div className="flex flex-col items-center gap-6">
      <h3 className="text-center font-manrope text-2xl font-semibold tracking-tight text-impact-blue sm:text-3xl">
        Last year&apos;s converts, this year&apos;s mentors
      </h3>
      {/* All of them on one row from lg; below that a row you swipe, edge to edge. */}
      <ul className="-mx-6 flex w-[calc(100%+3rem)] snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-2 [scrollbar-width:none] sm:-mx-10 sm:w-[calc(100%+5rem)] sm:px-10 lg:mx-0 lg:w-full lg:justify-between lg:overflow-visible lg:px-0">
        {CONVERTS.map((c) => {
          const [first, ...rest] = c.name.split(" ");
          return (
            <li key={c.name} className="flex w-24 shrink-0 snap-start flex-col items-center text-center">
              <Face c={c} />
              <span className="font-sans text-sm font-bold leading-tight text-impact-blue">
                {first}
                <br />
                {rest.join(" ")}
              </span>
              <span className="mt-1 font-sans text-xs font-semibold text-impact-orange">{c.school}</span>
            </li>
          );
        })}
        {/* The rest, as on the CAT results row. */}
        <li className="flex w-24 shrink-0 snap-start flex-col items-center text-center">
          <span className="relative mb-3 flex size-[72px] shrink-0 items-center justify-center rounded-full bg-impact-blue text-white shadow-md ring-2 ring-white">
            <Plus aria-hidden className="size-7" strokeWidth={2.25} />
          </span>
          <span className="font-sans text-sm font-bold leading-tight text-impact-blue">
            and many
            <br />
            more
          </span>
        </li>
      </ul>
    </div>
  </CatMentors>
);

export default Mentors;

/** Photo if we have one; otherwise initials on a soft tint, so the gaps don't stand out against the photos. */
function Face({ c }: { c: Convert }) {
  const words = c.name.split(" ");
  const initials = words[0][0] + words[words.length - 1][0];
  return (
    <span className="relative mb-3 flex size-[72px] shrink-0 items-center justify-center overflow-hidden rounded-full bg-impact-blue/[0.07] shadow-md ring-2 ring-white">
      {c.photo ? (
        <Image src={c.photo} alt={c.name} fill sizes="144px" className="object-cover object-top" />
      ) : (
        <span aria-hidden className="font-manrope text-2xl font-semibold text-impact-blue/45">
          {initials}
        </span>
      )}
    </span>
  );
}
