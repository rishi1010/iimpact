"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

// Copy from the CAT 2027 Batch 1 brochure; logos and links from the home Teams section.
const H2 = "Taught directly by";
const H2_EM = "100%ilers.";
const PROOF = ["Mentored multiple 99.9x%ilers", "10,000+ students", "6 years"];

type Mentor = {
  name: string;
  photo: string;
  school: string;
  schoolShort: string;
  firm: string;
  teaches: string;
  cat: string;
  scores: { section: string; value: string }[];
  logos: { url: string; name: string }[];
  linkedin: string;
};

const MENTORS: Mentor[] = [
  {
    name: "Divyansh Gupta",
    photo: "/dg.png",
    school: "FMS Delhi",
    schoolShort: "FMS Delhi",
    firm: "Kearney",
    teaches: "VARC + QA",
    cat: "CAT'19 100%iler",
    scores: [
      { section: "VARC", value: "100" },
      { section: "QA", value: "99.98" },
    ],
    logos: [
      { url: "/logos/fms-logo.jpeg", name: "FMS Delhi" },
      { url: "/logos/iitd-logo.png", name: "IIT Delhi" },
      { url: "/logos/kearney-logo.png", name: "Kearney" },
    ],
    linkedin: "https://www.linkedin.com/in/divyansh-gupta-79aa3416b/",
  },
  {
    name: "Rishi Mittal",
    photo: "/rm.png",
    school: "IIM Bangalore",
    schoolShort: "IIM B'lore",
    firm: "Accenture",
    teaches: "DILR + QA",
    cat: "CAT'19 100%iler",
    scores: [
      { section: "DILR", value: "100" },
      { section: "QA", value: "99.99" },
    ],
    logos: [
      { url: "/logos/iimb-logo.png", name: "IIM Bangalore" },
      { url: "/logos/nits-logo.png", name: "NIT Surat" },
      { url: "/logos/acc-logo.png", name: "Accenture" },
    ],
    linkedin: "https://www.linkedin.com/in/mittalrishi/",
  },
];

const EASE_OUT = [0.23, 1, 0.32, 1] as const;
const PRESS =
  "transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97]";

/** Scroll-reveal: rises 16px once in view. Reduced motion: fade only. */
function Reveal({
  i = 0,
  className,
  children,
}: {
  i?: number;
  className?: string;
  children: ReactNode;
}) {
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

/** "VARC 100%ile" pill. */
function ScorePill({
  section,
  value,
  tone = "dark",
}: {
  section: string;
  value: string;
  tone?: "dark" | "light";
}) {
  return (
    <span
      className={cn(
        "inline-flex items-baseline gap-1.5 rounded-full px-2.5 py-1 font-sans text-xs font-semibold tabular-nums",
        tone === "dark"
          ? "bg-white/12 text-white ring-1 ring-white/15 backdrop-blur"
          : "bg-impact-blue/[0.06] text-impact-blue ring-1 ring-impact-blue/10",
      )}
    >
      <span className={tone === "dark" ? "text-white/60" : "text-impact-blue/55"}>{section}</span>
      <span>
        {value}
        <span className="text-impact-orange">%ile</span>
      </span>
    </span>
  );
}

/** School / firm logos in white tiles, with names on hover or focus. */
function Logos({ logos, size = "md" }: { logos: Mentor["logos"]; size?: "md" | "lg" }) {
  return (
    <div className="flex items-center gap-1.5">
      {logos.map((logo) => (
        <Tooltip key={logo.name}>
          <TooltipTrigger asChild>
            <span
              tabIndex={0}
              className={cn(
                "relative flex items-center justify-center overflow-hidden rounded-md bg-white ring-1 ring-black/5",
                size === "md" ? "size-7" : "size-9",
              )}
            >
              <Image src={logo.url} alt={logo.name} fill sizes="36px" className="object-contain p-0.5" />
            </span>
          </TooltipTrigger>
          <TooltipContent>
            <p>{logo.name}</p>
          </TooltipContent>
        </Tooltip>
      ))}
    </div>
  );
}

/** Section 2: one full row per mentor, magazine-style, alternating sides. */
const Mentors = () => (
  <section id="mentors" className="relative w-full bg-[#F6F4F0]">
    <div className="mx-auto flex max-w-6xl flex-col gap-16 px-6 py-20 sm:px-10 lg:gap-24 lg:px-12 lg:py-28">
      <div className="flex flex-col items-center gap-4 text-center">
        <Reveal>
          <p className="font-poppins text-sm font-semibold uppercase tracking-[0.25em] text-impact-blue/60">
            From <span className="text-impact-blue underline decoration-impact-orange underline-offset-4">toppers</span> to{" "}
            <span className="text-impact-blue underline decoration-impact-orange underline-offset-4">mentors</span>
          </p>
        </Reveal>
        <Reveal i={1}>
          <h2 className="font-playfair text-4xl italic text-impact-blue sm:text-6xl lg:text-7xl">
            {H2} <span className="text-impact-orange">{H2_EM}</span>
          </h2>
        </Reveal>
      </div>

      {MENTORS.map((m, i) => (
        <Profile key={m.name} m={m} flip={i % 2 === 1} />
      ))}

      <Reveal>
        <p className="text-center font-sans text-base font-semibold text-impact-orange sm:text-lg">
          {PROOF.join(" · ")}
        </p>
      </Reveal>
    </div>
  </section>
);

export default Mentors;

function Profile({ m, flip }: { m: Mentor; flip: boolean }) {
  return (
    <article className={cn("flex flex-col items-center gap-8 md:flex-row md:gap-14", flip && "md:flex-row-reverse")}>
      <Reveal className="w-full max-w-sm shrink-0 md:w-2/5">
        <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-[#4959BE]/30 shadow-2xl">
          <Image src={m.photo} alt={m.name} fill sizes="(min-width: 768px) 384px, 90vw" className="object-cover object-top" />
          <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 font-sans text-xs font-bold uppercase tracking-wider text-impact-blue backdrop-blur">
            Teaches {m.teaches}
          </span>
        </div>
      </Reveal>

      <div className={cn("flex w-full flex-col gap-5 text-center md:text-left", flip && "md:items-end md:text-right")}>
        <Reveal i={1}>
          <h3 className="font-manrope text-4xl font-semibold tracking-tight text-impact-blue sm:text-5xl">{m.name}</h3>
          <p className="mt-1 font-sans text-base font-semibold text-impact-blue/60">
            {m.school} <span className="text-impact-blue/30">·</span> {m.firm}
          </p>
        </Reveal>

        <Reveal i={2}>
          <div className={cn("flex items-end justify-center gap-3 md:justify-start", flip && "md:justify-end")}>
            <span className="font-manrope text-8xl font-semibold leading-[0.8] tabular-nums text-impact-orange sm:text-9xl">100</span>
            <span className="pb-1 text-left font-sans text-sm font-bold uppercase leading-tight tracking-wider text-impact-blue">
              %ile
              <br />
              CAT’19
            </span>
          </div>
        </Reveal>

        <Reveal i={3}>
          <div className={cn("flex flex-wrap justify-center gap-2 md:justify-start", flip && "md:justify-end")}>
            {m.scores.map((s) => (
              <ScorePill key={s.section} {...s} tone="light" />
            ))}
          </div>
        </Reveal>

        <Reveal i={4}>
          <div className={cn("flex items-center justify-center gap-4 md:justify-start", flip && "md:flex-row-reverse md:justify-start")}>
            <Logos logos={m.logos} size="lg" />
            <a
              href={m.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "font-sans text-sm font-bold text-impact-blue underline decoration-impact-orange underline-offset-4",
                PRESS,
              )}
            >
              LinkedIn ↗
            </a>
          </div>
        </Reveal>
      </div>
    </article>
  );
}
