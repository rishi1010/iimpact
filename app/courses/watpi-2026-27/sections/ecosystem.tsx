"use client";

import { BLOCKS, BentoTile } from "@/app/courses/cat-2027/sections/inclusions";

// Copy from the WAT-PI 2026-27 mockup.
const ITEMS = [
  "Personal narrative building sessions",
  "Reviews of real IIM interviews, across profiles",
  "Current affairs & business GK capsules",
  "SOP & application form review",
  "Expert + AI mock interview system",
  "WAT writing workshops + feedback",
  "Technical & profile deep-dive training",
  "Detailed feedback & improvement plans",
  "External SME & B-school alumni opinions",
];
// Three-column bento: one big tile, then singles. Every row fills at 3 columns and at 2 on phones.
const SPANS = ["col-span-2 row-span-2", ...Array(8).fill("col-span-1")];
// No two touching tiles share a colour, on desktop or in the phone layout.
const COLORS = [0, 1, 4, 2, 3, 1, 4, 0, 2];

const SUPPORT = ["24×7 support", "Community space", "Regular AMA sessions", "Tier-I MBA alum mentors", "Strategy guidance"];

/** Section 6: the CAT page's colour-block tiles, with the support system as a navy card beside them. */
const Ecosystem = () => (
  <section id="ecosystem" className="w-full bg-[#F6F4F0]">
    <div className="mx-auto flex max-w-6xl flex-col gap-12 px-6 py-20 sm:px-10 lg:gap-14 lg:px-12 lg:py-28">
      <h2 className="text-balance text-center font-manrope text-4xl font-semibold tracking-tight text-impact-blue sm:text-5xl lg:text-6xl">
        Everything you need to <span className="font-playfair font-normal italic text-impact-orange">convert</span>
      </h2>
      <div className="grid gap-4 lg:grid-cols-[minmax(0,3fr)_minmax(0,1fr)]">
        <ul className="grid grid-cols-2 gap-2 md:auto-rows-[9.5rem] md:grid-cols-3">
          {ITEMS.map((label, i) => (
            <BentoTile key={label} label={label} span={SPANS[i]} tone={BLOCKS[COLORS[i]]} />
          ))}
        </ul>
        <div className="flex flex-col gap-5 rounded-3xl bg-impact-blue p-6 text-white sm:p-7">
          <h3 className="font-manrope text-2xl font-semibold tracking-tight">Your support system</h3>
          <ul className="flex flex-col divide-y divide-white/10">
            {SUPPORT.map((l) => (
              <li key={l} className="flex items-center gap-3 py-3 font-sans text-base font-semibold text-white/90">
                <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-impact-orange" />
                {l}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  </section>
);

export default Ecosystem;
