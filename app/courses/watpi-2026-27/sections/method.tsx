"use client";

import { motion, useReducedMotion } from "motion/react";
import { TalkButton } from "@/app/courses/components/talk-button";

// Copy from the WAT-PI 2026-27 mockup.
const PHASES = [
  {
    n: "1",
    name: "Build your base & awareness",
    points: [
      "Current affairs & business GK capsules",
      "Industry & domain awareness sessions",
      "Real IIM interview experiences, across profiles",
      "Quant, puzzles & situational drills",
    ],
  },
  {
    n: "2",
    name: "Craft your personal story",
    points: [
      "HR answers reviewed 1:1 (TMAY, Why MBA, S&W)",
      "Work-ex & undergrad background deep-dive",
      "ECs & PORs positioned to stand out",
      "Technical questions from your graduation subject",
    ],
  },
  {
    n: "3",
    name: "Peak when it matters",
    points: [
      "Unlimited Expert + AI mock interviews*",
      "IIM-style WAT topics & GD frameworks",
      "Detailed feedback & improvement plans",
      "Final days: calm, consistent, confident",
    ],
  },
];

// Flat at Day 1, steepening, peaking at D-Day (top right). Phase boundaries at x = 300 and 600.
const CURVE = "M0 200 C 180 195, 260 170, 330 140 S 520 80, 620 60 S 820 22, 890 14";

/** Section 4: a line that rises from Day 1 to its peak at D-Day, split into the three phases; each phase's list sits under its stretch. */
export default function Method() {
  const reduce = useReducedMotion();
  return (
    <section id="method" className="w-full bg-[#F6F4F0]">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-6 py-20 sm:px-10 lg:gap-12 lg:px-12 lg:py-28">
        <h2 className="text-balance text-center font-manrope text-4xl font-semibold tracking-tight text-impact-blue sm:text-5xl lg:text-6xl">
          From Day 1 to <span className="font-playfair font-normal italic text-impact-orange">D-Day</span>
        </h2>

        <div>
          <div className="relative">
            <svg viewBox="0 0 900 220" className="h-auto w-full" fill="none" aria-hidden>
              <line x1="300" y1="10" x2="300" y2="210" stroke="rgba(34,41,88,0.12)" strokeDasharray="4 6" />
              <line x1="600" y1="10" x2="600" y2="210" stroke="rgba(34,41,88,0.12)" strokeDasharray="4 6" />
              <line x1="0" y1="210" x2="900" y2="210" stroke="rgba(34,41,88,0.12)" />
              <path d={CURVE} stroke="rgba(34,41,88,0.08)" strokeWidth="6" strokeLinecap="round" />
              {/* Draws once as it scrolls in: the climb is the point of the section. */}
              <motion.path
                d={CURVE}
                stroke="#f26828"
                strokeWidth="6"
                strokeLinecap="round"
                initial={{ pathLength: reduce ? 1 : 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 1.4, ease: [0.77, 0, 0.175, 1] }}
              />
              <circle cx="890" cy="14" r="9" fill="#f26828" />
            </svg>
            {/* Below the baseline, where the line starts, so it never sits on the stroke. */}
            <span className="absolute left-0 top-full mt-2 font-sans text-xs font-bold text-impact-blue/60 sm:text-sm">Day 1</span>
            <span className="absolute right-0 top-8 font-manrope text-lg font-semibold text-impact-orange sm:text-2xl">D-Day</span>
          </div>

          <ol className="mt-12 grid gap-8 md:grid-cols-3 md:gap-6">
            {PHASES.map((p) => (
              <li key={p.n} className="flex flex-col gap-3">
                <p className="font-sans text-sm font-bold text-impact-orange">Phase {p.n}</p>
                <h3 className="font-manrope text-2xl font-semibold tracking-tight text-impact-blue">{p.name}</h3>
                <ul className="flex flex-col gap-2">
                  {p.points.map((pt) => (
                    <li key={pt} className="flex gap-2.5 font-sans text-sm leading-snug text-impact-blue/80 sm:text-base">
                      <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-impact-orange" />
                      {pt}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>

        <div className="flex flex-col items-center gap-4">
          <TalkButton label="Talk to a mentor" />
          <p className="font-sans text-xs text-impact-blue/50">*Basis calls & requirement</p>
        </div>
      </div>
    </section>
  );
}
