"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

// Copy from the CAT 2027 Batch 1 brochure.
const H2_START = "CAT rewards those who";
const H2_EM = "start early.";
const THREAT_LABEL = "What CAT throws at you";
const ANSWER_LABEL = "What a head start gives you";

const PAIRS = [
  {
    threat: "Slots that swing in difficulty, paper to paper",
    answer: "You've already faced tough papers and easy ones in mocks",
  },
  {
    threat: "A strict sectional clock with no time to borrow",
    answer: "An attempt strategy that's been stress-tested",
  },
  {
    threat: "A question mix that shifts every single year",
    answer: "Multiple passes of the syllabus, so nothing feels new",
  },
];

const STORY = {
  tag: "Started in Batch 1",
  name: "Arindam Kanoria",
  photo: "/testi-pics/Arindam.jpeg",
  quote:
    "Starting with Batch 1 gave me time to go through the syllabus more than once, take every kind of mock, and face every kind of situation. By D-Day, my strategy had already been tested.",
  score: "99.85%ile, CAT 2025",
  outcome: "Converted BLACKI · IIM Calcutta · McKinsey offer",
  };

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
  return (
    <Reveal className={className}>
      <h2
        className={cn(
          "text-balance font-manrope text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl",
          align === "center" ? "text-center" : "text-left",
          tone === "light" ? "text-impact-blue" : "text-white",
        )}
      >
        {H2_START} <span className="font-playfair font-normal italic text-impact-orange">{H2_EM}</span>
      </h2>
    </Reveal>
  );
}

function StoryAvatar({ size = 56, className }: { size?: number; className?: string }) {
  return (
    <span
      className={cn("relative block shrink-0 overflow-hidden rounded-full bg-[#4959BE]/30", className)}
      style={{ width: size, height: size }}
    >
      <Image src={STORY.photo} alt={STORY.name} fill sizes={`${size * 2}px`} className="object-cover object-top" />
    </span>
  );
}

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" aria-hidden className={cn("size-5 shrink-0", className)} fill="none">
      <circle cx="10" cy="10" r="10" className="fill-impact-orange" />
      <path d="M6 10.4l2.6 2.6L14 7.6" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function WarnIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" aria-hidden className={cn("size-5 shrink-0", className)} fill="none">
      <circle cx="10" cy="10" r="9.25" stroke="currentColor" strokeWidth="1.5" />
      <path d="M10 5.8v5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="10" cy="14" r="1.1" fill="currentColor" />
    </svg>
  );
}

const MODES = [
  { key: "threat", label: "Starting late" },
  { key: "answer", label: "Starting in Batch 1" },
] as const;

/** Section 4: one toggle flips all three cards from what CAT throws at you to what a head start gives you. */
export default function StartEarly() {
  const [mode, setMode] = useState<"threat" | "answer">("threat");
  const early = mode === "answer";

  return (
    <section id="start-early" className="w-full bg-[#F6F4F0]">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-10 px-6 py-20 sm:px-10 lg:gap-12 lg:px-12 lg:py-28">
        <Heading />

        <Reveal i={1}>
          <Segmented mode={mode} onChange={setMode} />
        </Reveal>

        <ol aria-live="polite" className="grid w-full gap-3 sm:gap-4 md:grid-cols-3">
          {PAIRS.map((p, i) => (
            <Reveal key={p.threat} i={2 + i} as="li">
              <div
                className={cn(
                  "flex h-full flex-col gap-4 rounded-2xl p-6 transition-colors duration-200 ease-out sm:p-7",
                  early ? "bg-impact-blue text-white" : "bg-white text-impact-blue ring-1 ring-impact-blue/10",
                )}
              >
                <div className="flex items-center justify-between">
                  <span className={cn("font-manrope text-sm font-semibold tabular-nums", early ? "text-white/50" : "text-impact-blue/40")}>
                    0{i + 1}
                  </span>
                  {early ? <CheckIcon /> : <WarnIcon className="text-impact-blue/40" />}
                </div>
                <p className={cn("font-sans text-[11px] font-semibold uppercase tracking-[0.16em]", early ? "text-impact-orange" : "text-impact-blue/45")}>
                  {early ? ANSWER_LABEL : THREAT_LABEL}
                </p>
                {/* Both lines share one grid cell, so the card never jumps in height when it flips. */}
                <div className="grid">
                  <p
                    aria-hidden={early}
                    className={cn(
                      "col-start-1 row-start-1 font-sans text-lg font-semibold leading-snug transition-[opacity,transform] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transform-none",
                      early ? "-translate-y-2 opacity-0" : "translate-y-0 opacity-100",
                    )}
                  >
                    {p.threat}
                  </p>
                  <p
                    aria-hidden={!early}
                    className={cn(
                      "col-start-1 row-start-1 font-sans text-lg font-bold leading-snug transition-[opacity,transform] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transform-none",
                      early ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0",
                    )}
                  >
                    {p.answer}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </ol>

        <Reveal i={5} className="w-full">
          <figure className="flex flex-col gap-5 rounded-3xl bg-white p-6 ring-1 ring-impact-blue/10 sm:flex-row sm:items-center sm:gap-8 sm:p-8">
            <StoryAvatar size={96} className="ring-4 ring-impact-orange/20" />
            <div className="flex flex-col gap-3">
              <blockquote className="font-playfair text-xl italic leading-snug text-impact-blue sm:text-2xl">“{STORY.quote}”</blockquote>
              <figcaption className="font-sans text-sm">
                <span className="font-bold text-impact-blue">{STORY.name}</span>
                <span className="text-impact-blue/40"> · </span>
                <span className="font-bold text-impact-orange">{STORY.score}</span>
                <span className="block text-impact-blue/60">
                  {STORY.tag} · {STORY.outcome}
                </span>
              </figcaption>
            </div>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}

function Segmented({ mode, onChange }: { mode: "threat" | "answer"; onChange: (m: "threat" | "answer") => void }) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const pill = useRef<HTMLSpanElement>(null);
  const active = MODES.findIndex((m) => m.key === mode);

  useLayoutEffect(() => {
    const place = () => {
      const el = refs.current[active];
      if (!el || !pill.current) return;
      pill.current.style.width = `${el.offsetWidth}px`;
      pill.current.style.transform = `translateX(${el.offsetLeft - 4}px)`;
    };
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [active]);

  return (
    <div role="tablist" aria-label="Compare" className="relative flex rounded-full bg-white p-1 shadow-sm ring-1 ring-impact-blue/10">
      <span
        ref={pill}
        aria-hidden
        className="absolute inset-y-1 left-1 rounded-full bg-impact-orange transition-[transform,width] duration-250 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none"
      />
      {MODES.map((m, i) => (
        <button
          key={m.key}
          ref={(el) => {
            refs.current[i] = el;
          }}
          role="tab"
          aria-selected={m.key === mode}
          onClick={() => onChange(m.key)}
          className={cn(
            "relative rounded-full px-4 py-2 font-sans text-sm font-bold transition-colors duration-200 sm:px-5",
            PRESS,
            m.key === mode ? "text-white" : "text-impact-blue/70",
          )}
        >
          {m.label}
        </button>
      ))}
    </div>
  );
}
