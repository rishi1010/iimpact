"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import Navbar from "@/app/components/navbar";
import { cn } from "@/lib/utils";
import { FlapText } from "../components/flap-text";

// Copy from the CAT 2027 Batch 1 brochure.
const STRAP = "CAT 2027 Batch 1, from the only CAT prep program built by 100%ilers.";

type Stat = { value: string; caption: string };
const ODDS: Stat = { value: "1 in 4", caption: "scored 99+%ile in CAT 2025" };
const MINI: Stat[] = [
  { value: "10,000+", caption: "students mentored" },
  { value: "100", caption: "seats in Batch 1" },
];

// The 3-phase system, from the day the batch starts to the exam.
const STOPS = [
  { name: "Day 0", note: "15 Dec '26" },
  { name: "Concepts", note: "Phase 1" },
  { name: "Strategy", note: "Phase 2" },
  { name: "Execution", note: "Phase 3" },
];
const GOAL = { name: "CAT 2027", flap: "99+%ile" };

const EASE_OUT = [0.23, 1, 0.32, 1] as const;
const PRESS =
  "transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97]";

/**
 * Section 1: cream, in the same frame as the WAT-PI hero. Copy on the left; on the right a navy board
 * where the goal settles as a split-flap and a rail fills through the three phases toward it.
 */
const Hero = () => (
  <section id="top" className="relative min-h-dvh w-full overflow-hidden bg-[#F6F4F0]">
    <Navbar />
    <div className="mx-auto grid min-h-dvh max-w-6xl items-center gap-14 px-6 pb-20 pt-36 sm:px-10 lg:grid-cols-[1.1fr_1fr] lg:gap-10 lg:px-12">
      <div className="flex flex-col items-center gap-6 text-center lg:items-start lg:text-left">
        <Enter>
          <h1 className="font-manrope text-5xl font-semibold leading-[1.04] tracking-tight text-impact-blue sm:text-6xl lg:text-7xl">
            Start early.
            <br />
            <Finish delay={2.4} /> at 99+%ile.
          </h1>
        </Enter>
        <Enter i={1}>
          <p className="max-w-md font-sans text-lg text-impact-blue/70">{STRAP}</p>
        </Enter>
        <Enter i={2} className="flex flex-wrap justify-center gap-3 lg:justify-start">
          <a
            href="#plans"
            className={cn(
              "inline-flex h-12 items-center justify-center rounded-full bg-impact-orange px-7 font-sans text-base font-bold text-white shadow-xs [@media(hover:hover)_and_(pointer:fine)]:hover:bg-[#e35b1d]",
              PRESS,
            )}
          >
            See plans
          </a>
          {/* The white pill from the home hero. */}
          <a href="/contact" className={cn("inline-flex rounded-full bg-linear-to-br from-white to-[#cdcdcd] p-0.75 shadow-xl", PRESS)}>
            <span className="flex h-[42px] items-center rounded-full bg-linear-to-b from-white to-[#e3e3e3] px-6 font-sans text-base font-bold text-neutral-800">
              Talk to a 100%iler
            </span>
          </a>
        </Enter>
        <Enter i={3}>
          <dl className="flex gap-8 border-t border-impact-blue/10 pt-6">
            {MINI.map((s) => (
              <div key={s.caption} className="flex flex-col">
                <dd className="font-manrope text-3xl font-semibold tracking-tight text-impact-blue">{s.value}</dd>
                <dt className="font-sans text-sm text-impact-blue/60">{s.caption}</dt>
              </div>
            ))}
          </dl>
        </Enter>
      </div>
      <Board />
    </div>
  </section>
);

export default Hero;

/** Entrance on mount, staggered by i. Reduced motion: fade only. */
function Enter({ i = 0, className, children }: { i?: number; className?: string; children: ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: reduce ? 0 : 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: EASE_OUT, delay: 0.15 + i * 0.07 }}
    >
      {children}
    </motion.div>
  );
}

/** "Finish" with an orange underline that draws in once the board has settled. */
function Finish({ delay }: { delay: number }) {
  const reduce = useReducedMotion();
  return (
    <span className="relative inline-block font-playfair font-normal italic text-impact-orange">
      Finish
      <motion.span
        aria-hidden
        className="absolute -bottom-[0.04em] left-0 right-[0.1em] h-[0.06em] origin-left rounded-full bg-impact-orange"
        initial={{ scaleX: reduce ? 1 : 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.5, ease: EASE_OUT, delay }}
      />
    </span>
  );
}

/** The navy board: goal as a split-flap, the rail of stops beneath it, and the odds in an orange band at the foot. */
function Board() {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className="mx-auto w-full max-w-md rounded-3xl bg-impact-blue p-5 text-white shadow-2xl sm:p-7"
      initial={{ opacity: 0, y: reduce ? 0 : 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: EASE_OUT, delay: 0.3 }}
    >
      <p className="font-sans text-sm font-semibold text-white/60">{GOAL.name}</p>
      <FlapText text={GOAL.flap} start={1.9} accent size="lg" className="mt-2" />
      <div className="relative mt-8">
        <span aria-hidden className="absolute left-3 right-3 top-[11px] h-0.5 bg-white/10" />
        <motion.span
          aria-hidden
          className="absolute left-3 right-3 top-[11px] h-0.5 origin-left bg-impact-orange"
          initial={{ scaleX: reduce ? 1 : 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.1, ease: EASE_OUT, delay: 0.7 }}
        />
        <ol className="relative grid grid-cols-4">
          {STOPS.map((s, i) => (
            <li key={s.name} className="flex flex-col items-center gap-2 text-center first:items-start first:text-left last:items-end last:text-right">
              <motion.span
                aria-hidden
                className="size-6 rounded-full border-2 border-impact-orange bg-impact-blue"
                initial={{ scale: reduce ? 1 : 0.6, opacity: reduce ? 1 : 0.4 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.3, ease: EASE_OUT, delay: 0.7 + (i / 3) * 1.1 }}
              />
              <span className="font-sans text-sm font-semibold leading-tight">{s.name}</span>
              <span className="font-sans text-xs text-white/50">{s.note}</span>
            </li>
          ))}
        </ol>
      </div>
      <p className="-mx-5 -mb-5 mt-4 flex items-center gap-4 rounded-b-3xl bg-impact-orange px-5 py-5 font-sans text-base font-semibold leading-snug text-white sm:-mx-7 sm:-mb-7 sm:gap-5 sm:px-7 sm:py-6 sm:text-lg">
        <span className="shrink-0 font-manrope text-5xl font-bold leading-none tracking-tight sm:text-6xl">{ODDS.value}</span>
        <span className="max-w-[12rem]">{ODDS.caption}</span>
      </p>
    </motion.div>
  );
}
