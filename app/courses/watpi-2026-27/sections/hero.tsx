"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import Navbar from "@/app/components/navbar";
import { cn } from "@/lib/utils";

// Copy from the WAT-PI 2026-27 mockup.
const H1_A = "CAT gets you the call.";
const H1_B_START = "We get you the";
const H1_B_EM = "seat.";
const PROOF = "BLACKI conversion in WAT-PI 2026";
const SUB = "The WAT-PI program built by FMS & IIM Bangalore alums";

const BLACKI = [
  { letter: "B", city: "Bangalore" },
  { letter: "L", city: "Lucknow" },
  { letter: "A", city: "Ahmedabad" },
  { letter: "C", city: "Calcutta" },
  { letter: "K", city: "Kozhikode" },
  { letter: "I", city: "Indore" },
];

const EASE_OUT = [0.23, 1, 0.32, 1] as const;
const PRESS =
  "transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97]";

/** Hero entrance on mount, staggered by i. Reduced motion: fade only. */
function Enter({
  i = 0,
  y = 14,
  className,
  children,
}: {
  i?: number;
  y?: number;
  className?: string;
  children: ReactNode;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: reduce ? 0 : y }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: EASE_OUT, delay: 0.15 + i * 0.07 }}
    >
      {children}
    </motion.div>
  );
}

/** "seat." with an orange underline that draws in once. */
function Seat({ delay = 0.7, className }: { delay?: number; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <span className={cn("relative inline-block font-playfair font-normal italic text-impact-orange", className)}>
      {H1_B_EM}
      <motion.span
        aria-hidden
        className="absolute -bottom-[0.04em] left-0 right-[0.25em] h-[0.06em] origin-left rounded-full bg-impact-orange"
        initial={{ scaleX: reduce ? 1 : 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.5, ease: EASE_OUT, delay }}
      />
    </span>
  );
}

/** The orange Enrol pill. Shared with the plans section, which points it at the contact page. */
export function EnrolButton({ href = "#plans", className }: { href?: string; className?: string }) {
  return (
    <a
      href={href}
      className={cn(
        "inline-flex h-12 items-center justify-center rounded-full bg-impact-orange px-7 font-sans text-base font-bold text-white shadow-xs",
        "transition-[transform,background-color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97]",
        "[@media(hover:hover)_and_(pointer:fine)]:hover:bg-[#e35b1d]",
        className,
      )}
    >
      Enrol now
    </a>
  );
}

/** The home hero's white pill. */
function MentorButton({ className }: { className?: string }) {
  return (
    <a href="/contact" className={cn("inline-flex rounded-full bg-linear-to-br from-white to-[#cdcdcd] p-0.75 shadow-xl", PRESS, className)}>
      <span className="flex h-[42px] items-center rounded-full bg-linear-to-b from-white to-[#e3e3e3] px-6 font-sans text-base font-bold text-neutral-800">
        Talk to a mentor
      </span>
    </a>
  );
}

/** Headline, one line of who built it, two buttons. Shared by every variant in this round. */
function Copy({ align = "left", seatDelay = 0.7 }: { align?: "left" | "center"; seatDelay?: number }) {
  const left = align === "left";
  return (
    <div className={cn("flex flex-col items-center gap-6 text-center", left && "lg:items-start lg:text-left")}>
      <Enter>
        <h1 className="font-manrope text-5xl font-semibold leading-[1.04] tracking-tight text-impact-blue sm:text-6xl lg:text-7xl">
          {H1_A}
          <br />
          {H1_B_START} <Seat delay={seatDelay} />
        </h1>
      </Enter>
      <Enter i={1}>
        <p className="max-w-md font-sans text-lg text-impact-blue/70">{SUB}</p>
      </Enter>
      <Enter i={2} className={cn("flex flex-wrap justify-center gap-3", left && "lg:justify-start")}>
        <EnrolButton />
        <MentorButton />
      </Enter>
    </div>
  );
}

/** Page shell: cream, navbar, copy on the left and the visual on the right (stacked on phones). */
function Shell({ visual, align = "left", seatDelay }: { visual: ReactNode; align?: "left" | "center"; seatDelay?: number }) {
  return (
    <section id="top" className="relative min-h-dvh w-full overflow-hidden bg-[#F6F4F0]">
      <Navbar />
      <div
        className={cn(
          "mx-auto grid min-h-dvh max-w-6xl items-center gap-14 px-6 pt-36 pb-20 sm:px-10 lg:px-12",
          align === "left" ? "lg:grid-cols-[1.1fr_1fr] lg:gap-10" : "content-center justify-items-center",
        )}
      >
        <Copy align={align} seatDelay={seatDelay} />
        {visual}
      </div>
    </section>
  );
}

/** Section 1: headline on the left; on the right a navy board where each of the six BLACKI IIMs flips from Call to Seat. */
const Hero = () => <Shell seatDelay={1.8} visual={<Board />} />;

export default Hero;

function Status({ at }: { at: number }) {
  const reduce = useReducedMotion();
  const face = "absolute inset-0 flex items-center justify-center rounded-md font-manrope text-sm font-semibold uppercase tracking-[0.2em] [backface-visibility:hidden]";
  if (reduce) return <span className="flex h-8 w-20 items-center justify-center rounded-md bg-impact-orange font-manrope text-sm font-semibold uppercase tracking-[0.2em] text-white">Seat</span>;
  return (
    <span className="relative h-8 w-20 [perspective:400px]">
      <motion.span
        className="absolute inset-0 [transform-style:preserve-3d]"
        initial={{ rotateX: 0 }}
        animate={{ rotateX: -180 }}
        transition={{ duration: 0.45, ease: [0.77, 0, 0.175, 1], delay: at }}
      >
        <span aria-hidden className={face + " bg-white/10 text-white/50"}>Call</span>
        <span className={face + " bg-impact-orange text-white [transform:rotateX(180deg)]"}>Seat</span>
      </motion.span>
    </span>
  );
}

function Board() {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className="w-full max-w-md rounded-3xl bg-impact-blue p-5 text-white shadow-2xl sm:p-7"
      initial={{ opacity: 0, y: reduce ? 0 : 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: EASE_OUT, delay: 0.3 }}
    >
      <ul className="flex flex-col">
        {BLACKI.map((b, i) => (
          <li key={b.letter} className="flex items-center gap-4 border-b border-white/10 py-3 last:border-0">
            <span className="w-6 font-manrope text-2xl font-semibold text-impact-orange">{b.letter}</span>
            <span className="flex-1 font-sans text-base font-semibold">IIM {b.city}</span>
            <Status at={0.9 + i * 0.15} />
          </li>
        ))}
      </ul>
      {/* The proof gets the board's foot: an orange band that bleeds to the card edges, with the figure at headline size. */}
      <p className="-mx-5 -mb-5 mt-4 flex items-center gap-4 rounded-b-3xl bg-impact-orange px-5 py-5 font-sans text-base font-semibold leading-snug text-white sm:-mx-7 sm:-mb-7 sm:gap-5 sm:px-7 sm:py-6 sm:text-lg">
        <span className="font-manrope text-6xl font-bold leading-none tracking-tight sm:text-7xl">96%</span>
        <span className="max-w-[12rem]">{PROOF}</span>
      </p>
    </motion.div>
  );
}
