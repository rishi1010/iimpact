"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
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
    colors: [0, 1, 4, 3, 2, 2, 3, 0, 1],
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

// A small poster palette from the site: navy, cream, orange, white, the team-card periwinkle.
const BLOCKS = [
  "bg-impact-blue text-white",
  "bg-[#F3D7A7] text-impact-blue",
  "bg-impact-orange text-white",
  "bg-white text-impact-blue",
  "bg-[#4959BE] text-white",
];

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

/** Section 7: everything included, as Swiss-poster colour blocks. */
const Inclusions = () => (
  <section id="inclusions" className="w-full bg-[#F6F4F0]">
    <div className="mx-auto flex max-w-6xl flex-col gap-12 px-6 py-20 sm:px-10 lg:gap-14 lg:px-12 lg:py-28">
      <div className="flex flex-col items-center gap-3 text-center">
        <Reveal>
          <p className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-impact-orange">Everything you get</p>
        </Reveal>
        <Reveal i={1}>
          <h2 className="text-balance font-manrope text-4xl font-semibold tracking-tight text-impact-blue sm:text-5xl lg:text-6xl">
            Everything you need to score <span className="font-playfair font-normal italic text-impact-orange">99+%ile</span>
          </h2>
        </Reveal>
      </div>

      {GROUPS.map((g) => (
        <div key={g.title} className="flex flex-col gap-4">
          <Reveal>
            <p className="font-sans text-xs font-bold uppercase tracking-[0.16em] text-impact-blue/50">{g.title}</p>
          </Reveal>
          <ul className="grid grid-cols-2 overflow-hidden rounded-3xl md:auto-rows-[9.5rem] md:grid-cols-4">
            {g.items.map((label, i) => {
              const span = g.spans[i];
              const big = span.includes("row-span-2");
              const wide = span.startsWith("col-span-2");
              return (
                <Reveal key={label} i={i} as="li" className={cn("relative min-h-32 overflow-hidden", span, BLOCKS[g.colors[i]])}>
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
                </Reveal>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  </section>
);

export default Inclusions;

/** Scroll-reveal: rises 16px once in view. Reduced motion: fade only. */
function Reveal({
  i = 0,
  as = "div",
  className,
  children,
}: {
  i?: number;
  as?: "div" | "li";
  className?: string;
  children: ReactNode;
}) {
  const reduce = useReducedMotion();
  const M = as === "li" ? motion.li : motion.div;
  return (
    <M
      className={className}
      initial={{ opacity: 0, y: reduce ? 0 : 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, ease: EASE_OUT, delay: Math.min(i, 10) * 0.05 }}
    >
      {children}
    </M>
  );
}
