"use client";

import Image from "next/image";
import CountUp from "react-countup";
import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import Navbar from "@/app/components/navbar";
import { cn } from "@/lib/utils";
import HorizonCanvas from "../components/horizon-canvas";

// Copy from the CAT 2027 Batch 1 brochure.
const EYEBROW = "CAT 2027 · Batch 1 · Enrollment open";
const STRAP = "The only CAT prep program built by 100%ilers · 10,000+ students mentored";

const EASE_OUT = [0.23, 1, 0.32, 1] as const;
const PRESS =
  "transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97]";

const Hero = () => {
  const reduce = useReducedMotion();

  return (
    <section
      id="top"
      className="relative isolate min-h-dvh w-full overflow-hidden bg-[#0b0d22] text-white"
    >
      {/* Static fallback under the shader (no WebGPU, or before the first frame). */}
      <Image
        src="/hero-bg.png"
        alt=""
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover opacity-15 mix-blend-luminosity"
      />
      <HorizonCanvas className="-z-10" />
      <Navbar tone="dark" />

      <div className="relative mx-auto flex min-h-dvh max-w-6xl flex-col items-center justify-between gap-12 px-6 pt-36 pb-24 text-center md:pt-40">
        <div className="flex flex-col items-center gap-5 md:gap-6">
          <Reveal i={0}>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-white/90 backdrop-blur md:text-xs">
              <LiveDot />
              {EYEBROW}
            </span>
          </Reveal>

          <Reveal i={1}>
            <h1 className="font-manrope text-5xl font-semibold leading-[1.04] tracking-tight sm:text-6xl md:text-7xl lg:text-8xl">
              Start early.
              <br />
              <span className="relative inline-block font-playfair font-normal italic">
                Finish
                <motion.span
                  aria-hidden
                  className="absolute -bottom-[0.06em] left-0 right-0 h-[0.07em] origin-left rounded-full bg-impact-orange"
                  initial={{ scaleX: reduce ? 1 : 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.6, ease: EASE_OUT, delay: 0.75 }}
                />
              </span>{" "}
              at 99+%ile.
            </h1>
          </Reveal>

          <Reveal i={2}>
            <p className="max-w-xl text-balance font-sans text-base text-white/75 md:text-lg">
              {STRAP}
            </p>
          </Reveal>

          <Reveal i={3} className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <a
              href="#plans"
              className={cn(
                "inline-flex h-12 items-center justify-center rounded-full bg-impact-orange px-7 font-sans text-base font-bold text-white shadow-lg shadow-orange-500/25",
                "[@media(hover:hover)_and_(pointer:fine)]:hover:bg-[#e35b1d]",
                PRESS,
              )}
            >
              See plans
            </a>
            {/* The white pill from the home hero. */}
            <a
              href="/contact"
              className={cn(
                "inline-flex rounded-full bg-linear-to-br from-white to-[#cdcdcd] p-0.75 shadow-xl",
                PRESS,
              )}
            >
              <span className="flex h-[42px] items-center rounded-full bg-linear-to-b from-white to-[#e3e3e3] px-6 font-sans text-base font-bold text-neutral-800">
                Talk to a 100%iler
              </span>
            </a>
          </Reveal>
        </div>

        <Reveal i={6} className="w-full max-w-4xl">
          <div className="grid grid-cols-3 divide-x divide-white/10 rounded-2xl border border-white/10 bg-[#0b0d22]/55 backdrop-blur-md">
            <Stat
              value={<span className="text-impact-orange">1 in 4</span>}
              caption="scored 99+%ile in CAT 2025"
            />
            <Stat
              value={
                reduce ? (
                  "10,000+"
                ) : (
                  <CountUp end={10000} duration={2} delay={1} separator="," suffix="+" />
                )
              }
              caption="students mentored"
            />
            <Stat
              value={reduce ? "100" : <CountUp end={100} duration={1.6} delay={1.2} />}
              caption="seats · starts 15 Dec '26"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Hero;

/** Staggered entrance for hero copy. Reduced motion: fade only. */
function Reveal({ i = 0, className, children }: { i?: number; className?: string; children: ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: reduce ? 0 : 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: EASE_OUT, delay: 0.2 + i * 0.07 }}
    >
      {children}
    </motion.div>
  );
}

function LiveDot() {
  return (
    <span className="relative flex size-2">
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-impact-orange opacity-60 motion-reduce:animate-none" />
      <span className="relative inline-flex size-2 rounded-full bg-impact-orange" />
    </span>
  );
}

function Stat({ value, caption }: { value: ReactNode; caption: string }) {
  return (
    <div className="flex flex-col items-center gap-1 px-2 py-4 md:py-5">
      <div className="font-manrope text-2xl font-semibold tabular-nums leading-none sm:text-4xl md:text-5xl">
        {value}
      </div>
      <div className="font-sans text-[11px] text-white/60 md:text-sm">{caption}</div>
    </div>
  );
}
