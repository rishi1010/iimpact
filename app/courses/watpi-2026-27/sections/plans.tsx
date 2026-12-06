"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { EnrolButton } from "./hero";

// Copy from the WAT-PI 2026-27 mockup.
const PROGRAM = "WAT-PI 2026-27";
const GROUPS = [
  {
    title: "Learn",
    items: ["Live WAT-PI lectures + recordings", "Live weekly doubt sessions + recordings", "Current affairs + business awareness capsules", "Weekly AMA sessions"],
  },
  {
    title: "Write",
    items: ["WAT writing workshops + topic practice", "WAT-PI assignment bank", "SOP & application form review"],
  },
  {
    title: "Build your story",
    items: ["Answer writing: TMAY, Why MBA, strengths, weaknesses", "Profile & background prep: UG, work-ex, PORs", "Technical + domain question training"],
  },
  {
    title: "Practise",
    items: ["Unlimited mock interviews*", "Stress interview + puzzle practice", "College-specific interview sessions", "External SME & alumni opinions"],
  },
  {
    title: "Mentorship & support",
    items: ["1 personal mentorship session with the founders", "24×7 doubt support on Telegram & WhatsApp"],
  },
];
const FEE = "₹12,500";
const FACTS = [
  { label: "Starts", value: "15 Dec '26" },
  { label: "Batch", value: "50 seats" },
];
const NOTE = "*Mock interviews basis calls & requirement";

const EASE_OUT = [0.23, 1, 0.32, 1] as const;
const LABEL = "font-sans text-[11px] font-bold uppercase tracking-[0.16em]";

/**
 * Section 7: the program as an admission ticket. Navy body lists what's included; the cream stub holds the fee
 * and comes away from the body once, when the ticket is half in view. id="plans" is where every Enrol now lands.
 */
const Plans = () => {
  const reduce = useReducedMotion();
  return (
    <section id="plans" className="w-full bg-[#F6F4F0]">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-12 px-6 py-20 sm:px-10 lg:gap-14 lg:px-12 lg:py-28">
        <h2 className="text-balance text-center font-manrope text-4xl font-semibold tracking-tight text-impact-blue sm:text-5xl lg:text-6xl">
          What&apos;s in <span className="font-playfair font-normal italic text-impact-orange">{PROGRAM}</span>
        </h2>

        <motion.div className="flex w-full flex-col lg:flex-row" initial="joined" whileInView="torn" viewport={{ once: true, amount: 0.5 }}>
          {/* Body: no shadow, so the notches stay clean; only the stub that tears away casts one. */}
          <div className="flex-1 rounded-t-3xl bg-impact-blue p-7 text-white sm:p-9 lg:rounded-l-3xl lg:rounded-tr-none">
            {/* The groups flow down newspaper columns, so the ticket stays long and short. */}
            <div className="gap-10 sm:columns-2 lg:columns-3">
              {GROUPS.map((g) => (
                <div key={g.title} className="mb-6 break-inside-avoid">
                  <h3 className="mb-2 font-manrope text-xl font-semibold tracking-tight text-impact-orange">{g.title}</h3>
                  <ul className="flex flex-col gap-1.5">
                    {g.items.map((it) => (
                      <li key={it} className="flex gap-2.5 font-sans text-[15px] leading-snug text-white/90">
                        <span aria-hidden className="mt-[0.5em] size-1.5 shrink-0 rounded-full bg-impact-orange" />
                        {it}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Tear line: two notches cut in the page colour and a dashed rule. Horizontal when stacked, vertical from lg. */}
          <div aria-hidden className="relative h-0 lg:h-auto lg:w-0">
            <span className="absolute -left-4 -top-4 size-8 rounded-full bg-[#F6F4F0]" />
            <span className="absolute -right-4 -top-4 size-8 rounded-full bg-[#F6F4F0] lg:-bottom-4 lg:-left-4 lg:right-auto lg:top-auto" />
            <span className="absolute inset-x-6 top-0 border-t-2 border-dashed border-impact-blue/25 lg:inset-x-auto lg:inset-y-6 lg:left-0 lg:border-l-2 lg:border-t-0" />
          </div>

          {/* Stub */}
          <motion.div
            variants={{ joined: { x: 0, y: 0, rotate: 0 }, torn: reduce ? { x: 0, y: 0, rotate: 0 } : { x: 14, y: 10, rotate: 3 } }}
            transition={{ duration: 0.7, ease: EASE_OUT, delay: 0.2 }}
            className="flex origin-top-left flex-col justify-between gap-8 rounded-b-3xl bg-[#F3D7A7] p-7 text-impact-blue shadow-xl shadow-impact-blue/15 sm:p-9 lg:w-72 lg:rounded-r-3xl lg:rounded-bl-none"
          >
            <dl className="grid grid-cols-2 gap-x-6 gap-y-5">
              <div className="col-span-2">
                <dt className={`${LABEL} text-impact-blue/50`}>Program fee</dt>
                <dd className="font-manrope text-5xl font-bold tracking-tight">{FEE}</dd>
              </div>
              {FACTS.map((f) => (
                <div key={f.label}>
                  <dt className={`${LABEL} text-impact-blue/50`}>{f.label}</dt>
                  <dd className="font-manrope text-xl font-semibold">{f.value}</dd>
                </div>
              ))}
            </dl>
            <div>
              {/* Enrolment runs through the contact page, as on the CAT plans. */}
              <EnrolButton href="/contact" className="w-full" />
              <p className="mt-3 font-sans text-xs text-impact-blue/60">{NOTE}</p>
            </div>
          </motion.div>
        </motion.div>

        <p className="text-center font-sans text-base text-impact-blue/70">
          Preparing for CAT 2027?{" "}
          <Link
            href="/courses/cat-2027#plans"
            className="font-semibold text-impact-blue underline decoration-impact-orange decoration-2 underline-offset-4 [@media(hover:hover)_and_(pointer:fine)]:hover:text-impact-orange"
          >
            The CAT&apos;27 Full Course + WAT-PI plan covers interview prep too
          </Link>
        </p>
      </div>
    </section>
  );
};

export default Plans;
