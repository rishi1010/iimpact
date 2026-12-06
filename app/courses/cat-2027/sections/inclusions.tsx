"use client";

import { cn } from "@/lib/utils";

// Copy from the CAT 2027 Batch 1 brochure.
const GROUPS = [
  {
    title: "To learn & practise",
    items: [
      "Live lectures + all recordings",
      "Topic-wise assignments + doubt sessions",
      "Rich question bank for practice",
      "Skill trees + formula books",
      "PYQ bank + discussions",
      "Full mocks + sectionals",
      "Mock analysis + strategy sessions",
      "Full revision + final boosters",
      "OMET prep: XAT, SNAP, NMAT",
    ],
    // 4-column bento; every row fills exactly on desktop and in the 2-column phone layout.
    spans: [
      "col-span-2 row-span-2", // Live lectures
      "col-span-1",
      "col-span-1",
      "col-span-1",
      "col-span-1",
      "col-span-2 row-span-2", // Full mocks
      "col-span-2",
      "col-span-1",
      "col-span-1",
    ],
    // No two touching tiles share a colour, on desktop or in the phone layout.
    colors: [0, 1, 4, 2, 3, 4, 1, 0, 2],
  },
  {
    title: "To keep you going",
    items: [
      "24×7 doubt support",
      "Community space",
      "Regular AMA sessions",
      "100%iler mentor presence",
      "Strategy guidance",
    ],
    spans: ["col-span-2", "col-span-1", "col-span-1", "col-span-2", "col-span-2"],
    colors: [4, 1, 3, 0, 2],
  },
];

// A small poster palette from the site: navy, cream, orange, white, the team-card periwinkle. Shared with the WAT-PI page.
export const BLOCKS = [
  "bg-impact-blue text-white",
  "bg-[#F3D7A7] text-impact-blue",
  "bg-impact-orange text-white",
  "bg-white text-impact-blue ring-1 ring-impact-blue/20 shadow-lg shadow-impact-blue/10",
  "bg-[#4959BE] text-white",
];

/** Section 7: everything included, as Swiss-poster colour blocks. */
const Inclusions = () => (
  <section id="inclusions" className="w-full bg-[#F6F4F0]">
    <div className="mx-auto flex max-w-6xl flex-col gap-12 px-6 py-20 sm:px-10 lg:gap-14 lg:px-12 lg:py-28">
      <h2 className="text-balance text-center font-manrope text-4xl font-semibold tracking-tight text-impact-blue sm:text-5xl lg:text-6xl">
        Everything you need to score <span className="font-playfair font-normal italic text-impact-orange">99+%ile</span>
      </h2>

      {GROUPS.map((g) => (
        <div key={g.title} className="flex flex-col gap-4">
          <p className="font-sans text-xs font-bold uppercase tracking-[0.16em] text-impact-blue/50">{g.title}</p>
          <ul className="grid grid-cols-2 gap-2 md:auto-rows-[9.5rem] md:grid-cols-4">
            {g.items.map((label, i) => (
              <BentoTile key={label} label={label} span={g.spans[i]} tone={BLOCKS[g.colors[i]]} />
            ))}
          </ul>
        </div>
      ))}
    </div>
  </section>
);

export default Inclusions;

/** One colour block, set apart from its neighbours by the grid gap. Type size follows the tile's span: big, wide or single. */
export function BentoTile({ label, span, tone }: { label: string; span: string; tone: string }) {
  const big = span.includes("row-span-2");
  const wide = span.startsWith("col-span-2");
  return (
    <li className={cn("relative min-h-32 overflow-hidden rounded-2xl", span, tone)}>
      <div className="flex h-full flex-col justify-end p-5 sm:p-6">
        <span
          className={cn(
            "font-manrope font-semibold leading-[1.05] tracking-tight",
            big ? "text-3xl sm:text-5xl" : wide ? "text-xl sm:text-2xl" : "text-base sm:text-lg",
          )}
        >
          {label}
        </span>
      </div>
    </li>
  );
}
