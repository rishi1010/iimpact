"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

// Copy from the CAT 2027 Batch 1 brochure.
const FACTS = [
  { label: "Enrollment opens", value: "1st Dec '26" },
  { label: "Course commences", value: "15th Dec '26" },
  { label: "Batch 1 size", value: "Only 100 seats" },
];

const EASE_OUT = [0.23, 1, 0.32, 1] as const;
const PRESS =
  "transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97]";

/**
 * Closing CTA, after the home "Lets Talk" section: hero gradient, huge Manrope, black pill.
 * id="contact-cta" so the footer's "Talk to us" link lands here.
 * "Download brochure" goes in place of "Talk to a 100%iler" once the PDF is in /public.
 */
const ClosingCta = () => (
  <section
    id="contact-cta"
    className="relative isolate flex min-h-[30rem] w-full flex-col items-center justify-center gap-6 px-6 py-20 text-center sm:gap-8 sm:px-12 lg:min-h-[36rem] lg:px-20"
  >
    <Image src="/hero-bg.png" alt="" fill quality={100} sizes="100vw" className="-z-10 object-cover" />
    <Reveal>
      <h2 className="text-balance font-manrope text-5xl font-semibold text-neutral-900 sm:text-6xl lg:text-8xl">
        Enrollment is now open
      </h2>
    </Reveal>
    <Reveal i={1}>
      <ul className="flex flex-col items-center gap-1 font-manrope text-base font-medium text-neutral-600 sm:flex-row sm:gap-0 sm:text-xl lg:text-2xl">
        {FACTS.map((f, i) => (
          <li key={f.label} className="flex items-center">
            {i > 0 && (
              <span aria-hidden className="mx-4 hidden text-neutral-400 sm:inline">
                ·
              </span>
            )}
            <span>
              {f.label} <span className="font-semibold text-neutral-900">{f.value}</span>
            </span>
          </li>
        ))}
      </ul>
    </Reveal>
    <Reveal i={2} className="flex flex-wrap items-center justify-center gap-3">
      {/* Back up to the plans to pick one. */}
      <Link href="#plans" className={cn("inline-flex rounded-full", PRESS)}>
        <span className="flex h-12 items-center justify-center rounded-full bg-linear-to-b from-black to-[#333] px-8 font-sans text-base font-bold text-neutral-100 inset-shadow-xs inset-shadow-white sm:h-14 lg:text-lg">
          Enrol now
        </span>
      </Link>
      {/* The white pill from the home hero. */}
      <Link href="/contact" className={cn("inline-flex rounded-full bg-linear-to-br from-white to-[#cdcdcd] p-0.75 shadow-xl", PRESS)}>
        <span className="flex h-[42px] items-center rounded-full bg-linear-to-b from-white to-[#e3e3e3] px-6 font-sans text-base font-bold text-neutral-800 sm:h-[50px]">
          Talk to a 100%iler
        </span>
      </Link>
    </Reveal>
  </section>
);

export default ClosingCta;

/** Scroll-reveal: rises 16px once in view. Reduced motion: fade only. */
function Reveal({ i = 0, className, children }: { i?: number; className?: string; children: ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: reduce ? 0 : 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, ease: EASE_OUT, delay: i * 0.07 }}
    >
      {children}
    </motion.div>
  );
}
