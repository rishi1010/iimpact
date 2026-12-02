"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

// Copy from the CAT 2027 Batch 1 brochure.
const EYEBROW = "The 3-phase system";
const H2_START = "A proven system, planned all the way to";
const H2_EM = "D-Day";
const SUB =
  "Three phases, sequenced session by session from your first class to your last week and D-Day plan, so you always know what comes next.";
const EXPLORE = "Explore the full 3-Phase System →";
const EXPLORE_HREF = "/three-phase";

// Each phase deep-links to its section on the /three-phase page.
const PHASES = [
  {
    n: "01",
    name: "Concepts",
    tagline: "Build unshakeable clarity",
    points: ["Live concept classes + recordings", "Notes and a deep practice bank", "Topical quizzes after every topic"],
    href: "/three-phase#phase1",
  },
  {
    n: "02",
    name: "Strategy",
    tagline: "Maximise your marks",
    points: ["PYQ quizzes and discussions", "CAT patterns, traps and skip logic", "Section-wise mock analysis"],
    href: "/three-phase#phase2",
  },
  {
    n: "03",
    name: "Execution",
    tagline: "Peak at the right time",
    points: ["Full revision and final boosters", "Last month, week and D-Day plan", "Most-expected-question quizzes"],
    href: "/three-phase#phase3",
  },
];

const EASE_OUT = [0.23, 1, 0.32, 1] as const;
const PRESS =
  "transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97]";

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
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: EASE_OUT, delay: i * 0.07 }}
    >
      {children}
    </M>
  );
}

function Heading({
  tone = "light",
  align = "center",
  className,
}: {
  tone?: "light" | "dark";
  align?: "center" | "left";
  className?: string;
}) {
  const center = align === "center";
  return (
    <div className={cn("flex flex-col gap-3", center ? "items-center text-center" : "items-start text-left", className)}>
      <Reveal>
        <p className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-impact-orange">{EYEBROW}</p>
      </Reveal>
      <Reveal i={1}>
        <h2
          className={cn(
            "max-w-4xl text-balance font-manrope text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl",
            tone === "light" ? "text-impact-blue" : "text-white",
          )}
        >
          {H2_START} <span className="font-playfair font-normal italic text-impact-orange">{H2_EM}</span>
        </h2>
      </Reveal>
      <Reveal i={2}>
        <p className={cn("max-w-2xl text-balance font-sans text-base sm:text-lg", tone === "light" ? "text-impact-blue/70" : "text-white/70")}>
          {SUB}
        </p>
      </Reveal>
    </div>
  );
}

function Explore({ tone = "light", className }: { tone?: "light" | "dark"; className?: string }) {
  return (
    <Link
      href={EXPLORE_HREF}
      className={cn(
        "inline-flex h-12 items-center justify-center rounded-full px-6 font-sans text-base font-bold",
        tone === "light" ? "bg-impact-blue text-white" : "bg-white text-impact-blue",
        "transition-[transform,background-color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97]",
        className,
      )}
    >
      {EXPLORE}
    </Link>
  );
}

function Dot({ className }: { className?: string }) {
  return <span aria-hidden className={cn("mt-2 size-1.5 shrink-0 rounded-full bg-impact-orange", className)} />;
}

/** Section 5, road to D-Day: one line from the first class to D-Day, drawing itself phase by phase. Vertical on mobile. */
export default function System() {
  const reduce = useReducedMotion();
  return (
    <section id="system" className="w-full bg-[#F6F4F0]">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-12 px-6 py-20 sm:px-10 lg:gap-16 lg:px-12 lg:py-28">
        <Heading />

        <div className="w-full">
          <div className="mb-6 hidden justify-between font-sans text-xs font-bold uppercase tracking-[0.16em] md:flex">
            <span className="text-impact-blue/60">First class · 15 Dec &apos;26</span>
            <span className="text-impact-orange">D-Day</span>
          </div>
          <p className="mb-4 font-sans text-xs font-bold uppercase tracking-[0.16em] text-impact-blue/60 md:hidden">First class · 15 Dec &apos;26</p>

          <ol className="grid md:grid-cols-3">
            {PHASES.map((p, i) => (
              <li key={p.n} className="relative pb-10 pl-8 md:pb-0 md:pl-0 md:pr-6 md:pt-10">
                {/* Track: vertical on mobile, horizontal from md. Scaling both axes from the top-left draws either one. */}
                <span aria-hidden className="absolute left-[7px] top-0 bottom-0 w-0.5 bg-impact-blue/10 md:left-0 md:right-0 md:top-[7px] md:bottom-auto md:h-0.5 md:w-auto" />
                <motion.span
                  aria-hidden
                  className="absolute left-[7px] top-0 bottom-0 w-0.5 origin-top-left bg-impact-orange md:left-0 md:right-0 md:top-[7px] md:bottom-auto md:h-0.5 md:w-auto"
                  initial={{ scaleX: reduce ? 1 : 0, scaleY: reduce ? 1 : 0 }}
                  whileInView={{ scaleX: 1, scaleY: 1 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.6, ease: "linear", delay: 0.3 + i * 0.6 }}
                />
                <motion.span
                  aria-hidden
                  className="absolute left-0 top-0 size-4 rounded-full border-[3px] border-impact-orange bg-[#F6F4F0]"
                  initial={{ scale: reduce ? 1 : 0.6, opacity: reduce ? 1 : 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.3, ease: EASE_OUT, delay: 0.3 + i * 0.6 }}
                />
                <Reveal i={i * 3}>
                  <Link href={p.href} className={cn("flex flex-col gap-3", PRESS)}>
                    <div>
                      <p className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-impact-orange">Phase {p.n}</p>
                      <h3 className="font-manrope text-3xl font-semibold tracking-tight text-impact-blue">{p.name}</h3>
                      <p className="font-sans text-sm font-semibold text-impact-blue/60">{p.tagline}</p>
                    </div>
                    <ul className="flex flex-col gap-1.5">
                      {p.points.map((pt) => (
                        <li key={pt} className="flex gap-2.5 font-sans text-sm text-impact-blue/80">
                          <Dot />
                          {pt}
                        </li>
                      ))}
                    </ul>
                  </Link>
                </Reveal>
              </li>
            ))}
          </ol>
          <p className="font-sans text-xs font-bold uppercase tracking-[0.16em] text-impact-orange md:hidden">D-Day</p>
        </div>

        <Reveal>
          <Explore />
        </Reveal>
      </div>
    </section>
  );
}
