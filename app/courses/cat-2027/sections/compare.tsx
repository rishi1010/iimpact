"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { cn } from "@/lib/utils";

// Copy from the CAT 2027 Batch 1 brochure.
const EYEBROW = "IIMpact vs others";
const H2_START = "Same exam.";
const H2_EM = "Very different prep.";

const ROWS = [
  { label: "Learning approach", us: "Structured 3-phase system till D-Day", them: "Ends with concept classes" },
  { label: "Teaching methods", us: "Intuitive concepts and live classes", them: "Rote formulae and webinar classes" },
  { label: "Strategy & mock review", us: "Question selection, skip logic & mock analysis", them: "No plan, no review" },
  { label: "Revision & resources", us: "Structured revision, formula books & resources", them: "Last-minute crash + basic notes" },
  { label: "Support system", us: "Active guidance, AMAs & live doubt support", them: "Limited doubts, weak mentoring" },
  { label: "Faculty & mentors", us: "100%ilers from tier-1 B-schools", them: "Variable teacher experience" },
];

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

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
      transition={{ duration: 0.6, ease: EASE_OUT, delay: i * 0.06 }}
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
            "text-balance font-manrope text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl",
            tone === "light" ? "text-impact-blue" : "text-white",
          )}
        >
          {H2_START} <span className="font-playfair font-normal italic text-impact-orange">{H2_EM}</span>
        </h2>
      </Reveal>
    </div>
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
function SideList({ side, className }: { side: "us" | "them"; className?: string }) {
  const us = side === "us";
  return (
    <ul className={cn("flex flex-col gap-5", className)}>
      {ROWS.map((r) => (
        <li key={r.label} className="flex items-start gap-3">
          {us ? <Check className="mt-0.5" /> : <Cross className="mt-0.5 text-impact-blue/30" />}
          <div>
            <p className={cn("font-sans text-[11px] font-bold uppercase tracking-[0.14em]", us ? "text-white/50" : "text-impact-blue/35")}>
              {r.label}
            </p>
            <p className={cn("font-sans", us ? "text-base font-semibold sm:text-lg" : "text-base text-impact-blue/55")}>
              {us ? r.us : r.them}
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}

/** The two trading cards. */
function UsCard({ className }: { className?: string }) {
  return (
    <div className={cn("relative isolate overflow-hidden rounded-3xl bg-impact-blue p-7 text-white shadow-2xl shadow-impact-blue/30 sm:p-9", className)}>
      <div aria-hidden className="absolute -left-20 -top-20 -z-10 size-72 rounded-full bg-impact-orange/20 blur-3xl" />
      <Wordmark invert className="h-8" />
      <SideList side="us" className="mt-7" />
    </div>
  );
}

function ThemCard({ className }: { className?: string }) {
  return (
    <div className={cn("rounded-3xl bg-white p-7 shadow-xl shadow-impact-blue/5 ring-1 ring-impact-blue/10 sm:p-9", className)}>
      <p className="flex h-8 items-center font-sans text-sm font-bold uppercase tracking-[0.14em] text-impact-blue/45">Others</p>
      <SideList side="them" className="mt-7" />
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

/** Section 6, IIMpact vs others: the pile fans out from its shared pivot as you scroll, fully open by mid-screen. */
export default function Compare() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const desktop = useIsDesktop();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 85%", "center 55%"],
  });

  const usX = useTransform(scrollYProgress, [0, 1], ["0%", "-46%"]);
  const usRotate = useTransform(scrollYProgress, [0, 1], [0, -5]);
  const themX = useTransform(scrollYProgress, [0, 1], ["0%", "46%"]);
  const themRotate = useTransform(scrollYProgress, [0, 1], [0, 5]);
  const badgeScale = useTransform(scrollYProgress, [0.6, 1], [0.6, 1]);
  const badgeOpacity = useTransform(scrollYProgress, [0.6, 0.9], [0, 1]);

  const linked = desktop && !reduce;

  return (
    <section id="compare" className="w-full overflow-hidden bg-[#F6F4F0]">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-12 px-6 py-20 sm:px-10 lg:gap-16 lg:px-12 lg:py-28">
        <Heading />
        {/* The scroll target stays mounted across the breakpoint switch, so useScroll keeps tracking it. */}
        <div ref={ref} className="flex w-full justify-center">
          {linked ? (
            // Both cards share one grid cell and pivot from a point below their bottom centre.
            <div className="relative grid w-full max-w-md pb-10">
              <motion.div
                style={{ x: themX, rotate: themRotate }}
                className="col-start-1 row-start-1 origin-[50%_140%]"
              >
                <ThemCard className="h-full" />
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
                <UsCard className="h-full" />
              </motion.div>
            </div>
          ) : (
            // Phones and reduced motion: a plain stack.
            <div className="flex w-full flex-col items-center">
              <Reveal i={2} className="relative z-20 w-full max-w-md">
                <UsCard />
              </Reveal>
              {/* Above both cards (z-30), with a small gap so the badge sits on the seam. */}
            <VsBadge className="relative z-30 -my-3" />
              <Reveal i={3} className="relative z-10 w-full max-w-md">
                <ThemCard />
              </Reveal>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
