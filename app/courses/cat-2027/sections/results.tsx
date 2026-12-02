"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import { Testimonials_data } from "@/app/data";
import { cn } from "@/lib/utils";

// Copy from the CAT 2027 Batch 1 brochure.
const EYEBROW = "CAT 2025 results";
const FACES_TITLE = "The faces behind the numbers";
const MORE_COUNT = 13; // brochure: "+13 …and many more"

const STATS = [
  { ratio: "1 in 6", bar: "99.5+%ile" },
  { ratio: "1 in 4", bar: "99+%ile" },
  { ratio: "1 in 2", bar: "95+%ile" },
  { ratio: "7 in 10", bar: "90+%ile" },
];

// Photos and percentiles from the site's testimonials data.
const FEATURED = Testimonials_data.slice(0, 6).map((t) => ({
  name: t.name,
  percentile: t.percentile,
  photo: t.avatarUrl,
}));
type Student = (typeof FEATURED)[number];

const EASE_OUT = [0.23, 1, 0.32, 1] as const;
const PRESS =
  "transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97]";

/** Section 3: "1 in 4" as a big navy headline tile, the other three stats beside it, then the faces. */
const Results = () => {
  const [top, lead, half, ninety] = STATS;
  const rest = [top, half, ninety];

  return (
    <section id="results" className="w-full bg-[#F6F4F0]">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-6 py-20 sm:px-10 lg:gap-14 lg:px-12 lg:py-28">
        <div className="flex flex-col items-center gap-3 text-center">
          <Reveal>
            <p className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-impact-orange">{EYEBROW}</p>
          </Reveal>
          <Reveal i={1}>
            <h2 className="max-w-4xl text-balance font-manrope text-4xl font-semibold tracking-tight text-impact-blue sm:text-5xl lg:text-6xl">
              Prepare smarter, and the{" "}
              <span className="font-playfair font-normal italic text-impact-orange">99+%iles</span> follow.
            </h2>
          </Reveal>
        </div>

        <div className="grid gap-3 sm:gap-4 lg:grid-cols-5">
          <Reveal i={2} className="lg:col-span-3">
            <div className="relative isolate flex h-full min-h-72 flex-col justify-between gap-8 overflow-hidden rounded-3xl bg-impact-blue p-7 text-white sm:p-9">
              <div aria-hidden className="absolute -right-16 -top-16 -z-10 size-72 rounded-full bg-impact-orange/25 blur-3xl" />
              <div>
                <Roll text={lead.ratio} delay={0.25} className="text-8xl text-impact-orange sm:text-9xl" />
                <p className="mt-2 font-sans text-lg text-white/80">
                  IIMpactors scored <span className="font-bold text-white">{lead.bar}</span> in CAT 2025
                </p>
              </div>
              <div className="flex items-center">
                {FEATURED.map((s, i) => (
                  <Avatar key={s.name} s={s} size={40} className={cn("ring-2 ring-impact-blue", i > 0 && "-ml-2.5")} />
                ))}
                <span className="-ml-2.5 flex size-10 items-center justify-center rounded-full bg-white font-sans text-xs font-bold text-impact-blue ring-2 ring-impact-blue">
                  +{MORE_COUNT}
                </span>
              </div>
            </div>
          </Reveal>

          <div className="grid grid-cols-3 gap-3 sm:gap-4 lg:col-span-2 lg:grid-cols-1">
            {rest.map((s, i) => (
              <Reveal key={s.ratio} i={3 + i}>
                <div className="flex h-full flex-col justify-center gap-1 rounded-2xl bg-white p-4 ring-1 ring-impact-blue/10 sm:p-5 lg:flex-row lg:items-baseline lg:justify-between">
                  <Roll text={s.ratio} delay={0.4 + i * 0.12} className="text-3xl text-impact-blue sm:text-4xl" />
                  <p className="font-sans text-xs text-impact-blue/65 sm:text-sm">
                    scored <span className="font-bold text-impact-orange">{s.bar}</span>
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal className="flex flex-col items-center gap-5">
          <p className="font-sans text-sm font-semibold uppercase tracking-[0.18em] text-impact-blue/60">{FACES_TITLE}</p>
          <ul className="flex flex-wrap items-start justify-center gap-x-4 gap-y-6 sm:gap-x-6">
            {FEATURED.map((s) => (
              <li key={s.name} className="flex w-32 flex-col items-center text-center">
                <Avatar s={s} size={64} className="mb-2 shadow-md ring-2 ring-white" />
                {/* One line per name, so every percentile sits on the same line. */}
                <span className="whitespace-nowrap font-sans text-xs font-bold leading-tight text-impact-blue">{s.name}</span>
                <span className="mt-0.5 font-sans text-xs font-semibold tabular-nums text-impact-orange">{s.percentile}</span>
              </li>
            ))}
          </ul>
          <Link
            href="/testimonials"
            className={cn(
              "inline-flex items-center gap-1 font-sans text-sm font-bold text-impact-blue underline decoration-impact-orange underline-offset-4",
              PRESS,
            )}
          >
            See all results →
          </Link>
        </Reveal>
      </div>
    </section>
  );
};

export default Results;

/** Scroll-reveal: rises 16px once in view. Reduced motion: fade only. */
function Reveal({ i = 0, className, children }: { i?: number; className?: string; children: ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: reduce ? 0 : 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: EASE_OUT, delay: i * 0.07 }}
    >
      {children}
    </motion.div>
  );
}

/** Each character slides up out of a clipped slot, staggered, like a results board settling. */
function Roll({ text, delay = 0, className }: { text: string; delay?: number; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <p aria-label={text} className={cn("flex font-manrope font-semibold tabular-nums tracking-tight", className)}>
      {[...text].map((ch, i) => (
        <span key={i} aria-hidden className="inline-block overflow-hidden pb-[0.08em]">
          <motion.span
            className="inline-block"
            initial={{ y: reduce ? 0 : "105%", opacity: reduce ? 0 : 1 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, ease: EASE_OUT, delay: delay + i * 0.04 }}
          >
            {ch === " " ? " " : ch}
          </motion.span>
        </span>
      ))}
    </p>
  );
}

function Avatar({ s, size, className }: { s: Student; size: number; className?: string }) {
  return (
    <span
      className={cn("relative block shrink-0 overflow-hidden rounded-full bg-[#4959BE]/30", className)}
      style={{ width: size, height: size }}
    >
      <Image src={s.photo} alt={s.name} fill sizes={`${size * 2}px`} className="object-cover object-top" />
    </span>
  );
}
