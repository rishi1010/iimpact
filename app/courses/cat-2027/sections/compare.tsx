"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { cn } from "@/lib/utils";
import { TalkButton } from "@/app/courses/components/talk-button";

// Defaults: copy from the CAT 2027 Batch 1 brochure. Other course pages pass their own.
const H2_START = "Same exam,";
const H2_EM = "very different prep.";

export type CompareRow = { label: string; us: string; them: string };

const ROWS: CompareRow[] = [
  { label: "Learning approach", us: "Structured 3-phase system till D-Day", them: "Ends with concept classes" },
  { label: "Teaching methods", us: "Intuitive concepts and live classes", them: "Rote formulae and webinar classes" },
  { label: "Strategy & mock review", us: "Question selection, skip logic & mock analysis", them: "No plan, no review" },
  { label: "Revision & resources", us: "Structured revision, formula books & resources", them: "Last-minute crash + basic notes" },
  { label: "Support system", us: "Active guidance, AMAs & live doubt support", them: "Limited doubts, weak mentoring" },
  { label: "Faculty & mentors", us: "100%ilers from tier-1 B-schools", them: "Variable teacher experience" },
];

function Heading({ start, em }: { start: string; em: string }) {
  return (
    <h2 className="text-balance text-center font-manrope text-4xl font-semibold tracking-tight text-impact-blue sm:text-5xl lg:text-6xl">
      {start} <span className="font-playfair font-normal italic text-impact-orange">{em}</span>
    </h2>
  );
}

/** The IIMpact wordmark for column headers; inverted on navy. */
function Wordmark({ invert, className }: { invert?: boolean; className?: string }) {
  return (
    <Image
      src="/main-logo.png"
      alt="IIMpact"
      width={120}
      height={50}
      className={cn("h-7 w-auto object-contain", invert && "brightness-0 invert", className)}
    />
  );
}

function Check({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" aria-hidden className={cn("size-5 shrink-0", className)} fill="none">
      <circle cx="10" cy="10" r="10" className="fill-impact-orange" />
      <path d="M6 10.4l2.6 2.6L14 7.6" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Cross({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" aria-hidden className={cn("size-5 shrink-0", className)} fill="none">
      <circle cx="10" cy="10" r="9.25" stroke="currentColor" strokeWidth="1.5" />
      <path d="M7.2 7.2l5.6 5.6M12.8 7.2l-5.6 5.6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function VsBadge({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "z-10 flex size-12 items-center justify-center rounded-full bg-impact-orange font-playfair text-lg italic text-white shadow-lg ring-4 ring-[#F6F4F0]",
        className,
      )}
    >
      vs
    </span>
  );
}

/** One side's list: label above, answer below, tick or cross. */
function SideList({ side, rows, className }: { side: "us" | "them"; rows: CompareRow[]; className?: string }) {
  const us = side === "us";
  return (
    <ul className={cn("flex flex-col gap-6", className)}>
      {rows.map((r) => (
        <li key={r.label} className="flex items-start gap-3">
          {us ? <Check className="mt-0.5" /> : <Cross className="mt-0.5 text-impact-blue/35" />}
          <div>
            <p className={cn("font-sans text-xs font-bold uppercase tracking-[0.14em]", us ? "text-white/55" : "text-impact-blue/45")}>
              {r.label}
            </p>
            <p className={cn("mt-0.5 font-sans text-lg leading-snug xl:text-xl", us ? "font-semibold" : "text-impact-blue/65")}>
              {us ? r.us : r.them}
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}

/** The two trading cards. */
function UsCard({ rows, className }: { rows: CompareRow[]; className?: string }) {
  return (
    <div className={cn("rounded-3xl bg-impact-blue p-7 text-white shadow-xs sm:p-9 xl:p-10", className)}>
      <Wordmark invert className="h-8" />
      <SideList side="us" rows={rows} className="mt-7" />
    </div>
  );
}

function ThemCard({ rows, className }: { rows: CompareRow[]; className?: string }) {
  return (
    <div className={cn("rounded-3xl bg-white p-7 shadow-xl shadow-impact-blue/5 ring-1 ring-impact-blue/10 sm:p-9 xl:p-10", className)}>
      <p className="flex h-8 items-center font-sans text-sm font-bold uppercase tracking-[0.14em] text-impact-blue/45">Others</p>
      <SideList side="them" rows={rows} className="mt-7" />
    </div>
  );
}

/** md and up. Starts false so server and first client render agree; phones get the plain stack. */
function useIsDesktop() {
  const [desktop, setDesktop] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const sync = () => setDesktop(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);
  return desktop;
}

/**
 * Section 6, IIMpact vs others: the pile fans out from its shared pivot as you scroll, fully open by mid-screen.
 * Defaults are the CAT 2027 copy; other course pages pass their own heading, rows, button label and an optional footnote.
 */
export default function Compare({
  h2Start = H2_START,
  h2Em = H2_EM,
  rows = ROWS,
  note,
  talk = "Talk to a 100%iler",
}: {
  h2Start?: string;
  h2Em?: string;
  rows?: CompareRow[];
  note?: string;
  talk?: string;
} = {}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const desktop = useIsDesktop();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 85%", "center 55%"],
  });

  const usX = useTransform(scrollYProgress, [0, 1], ["0%", "-46%"]);
  const usRotate = useTransform(scrollYProgress, [0, 1], [0, -3]);
  const themX = useTransform(scrollYProgress, [0, 1], ["0%", "46%"]);
  const themRotate = useTransform(scrollYProgress, [0, 1], [0, 3]);
  const badgeScale = useTransform(scrollYProgress, [0.6, 1], [0.6, 1]);
  const badgeOpacity = useTransform(scrollYProgress, [0.6, 0.9], [0, 1]);

  const linked = desktop && !reduce;

  return (
    <section id="compare" className="w-full overflow-hidden bg-[#F6F4F0]">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-12 px-6 py-20 sm:px-10 lg:gap-16 lg:px-12 lg:py-28">
        <Heading start={h2Start} em={h2Em} />
        {/* The scroll target stays mounted across the breakpoint switch, so useScroll keeps tracking it. */}
        <div ref={ref} className="flex w-full justify-center">
          {linked ? (
            // Both cards share one grid cell and pivot from a point below their bottom centre.
            // Fanned out the pair spans about 1.9 card widths, so the card grows with the container and never clips.
            <div className="relative grid w-full max-w-[22rem] pb-10 lg:max-w-[30rem] xl:max-w-[34rem]">
              <motion.div
                style={{ x: themX, rotate: themRotate }}
                className="col-start-1 row-start-1 origin-[50%_140%]"
              >
                <ThemCard rows={rows} className="h-full" />
              </motion.div>
              <motion.div
                style={{ scale: badgeScale, opacity: badgeOpacity }}
                className="absolute left-1/2 top-[42%] z-30 -translate-x-1/2"
              >
                <VsBadge />
              </motion.div>
              <motion.div
                style={{ x: usX, rotate: usRotate }}
                className="relative z-20 col-start-1 row-start-1 origin-[50%_140%]"
              >
                <UsCard rows={rows} className="h-full" />
              </motion.div>
            </div>
          ) : (
            // Phones and reduced motion: a plain stack.
            <div className="flex w-full flex-col items-center">
              <div className="relative z-20 w-full max-w-md">
                <UsCard rows={rows} />
              </div>
              {/* Above both cards (z-30), with a small gap so the badge sits on the seam. */}
              <VsBadge className="relative z-30 -my-3" />
              <div className="relative z-10 w-full max-w-md">
                <ThemCard rows={rows} />
              </div>
            </div>
          )}
        </div>
        <div className="flex flex-col items-center gap-4">
          <TalkButton label={talk} />
          {note && <p className="font-sans text-xs text-impact-blue/50">{note}</p>}
        </div>
      </div>
    </section>
  );
}
