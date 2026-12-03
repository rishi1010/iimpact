"use client";

import Image from "next/image";
import type { ReactNode } from "react";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { FaLinkedinIn } from "react-icons/fa";
import { cn } from "@/lib/utils";

// Copy from the CAT 2027 Batch 1 brochure; logos and links from the home Teams section.
const H2 = "Taught directly by";
const H2_EM = "100%ilers.";
const PROOF = "Mentored multiple 99.9x%ilers";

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

/**
 * Section 2: one full row per mentor, magazine-style, alternating sides.
 * Defaults are the CAT 2027 copy; other course pages pass their own heading, photo tags, proof line and extras.
 */
const Mentors = ({
  h2 = H2,
  h2Em = H2_EM,
  proof = PROOF,
  tags,
  children,
}: {
  h2?: string;
  h2Em?: string;
  proof?: string;
  /** Photo tag per mentor name; defaults to "Teaches …". */
  tags?: Record<string, string>;
  /** Rendered after the proof line. */
  children?: ReactNode;
}) => (
  <section id="mentors" className="relative w-full bg-[#F6F4F0]">
    <div className="mx-auto flex max-w-6xl flex-col gap-16 px-6 py-20 sm:px-10 lg:gap-24 lg:px-12 lg:py-28">
      <h2 className="text-center font-playfair text-4xl italic text-impact-blue sm:text-6xl lg:text-7xl">
        {h2} <span className="text-impact-orange">{h2Em}</span>
      </h2>

      {MENTORS.map((m, i) => (
        <Profile key={m.name} m={m} tag={tags?.[m.name] ?? `Teaches ${m.teaches}`} flip={i % 2 === 1} />
      ))}

      <p className="text-center font-sans text-base font-semibold text-impact-orange sm:text-lg">
        {proof}
      </p>
      {children}
    </div>
  </section>
);

export default Mentors;

function Profile({ m, tag, flip }: { m: Mentor; tag: string; flip: boolean }) {
  return (
    <article className={cn("flex flex-col items-center gap-8 md:flex-row md:gap-14", flip && "md:flex-row-reverse")}>
      <div className="w-full max-w-sm shrink-0 md:w-2/5">
        <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-[#4959BE]/30 shadow-2xl">
          <Image src={m.photo} alt={m.name} fill sizes="(min-width: 768px) 384px, 90vw" className="object-cover object-top" />
          <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 font-sans text-xs font-bold uppercase tracking-wider text-impact-blue backdrop-blur">
            {tag}
          </span>
        </div>
      </div>

      <div className={cn("flex w-full flex-col gap-5 text-center md:text-left", flip && "md:items-end md:text-right")}>
        <div>
          <h3 className="font-manrope text-4xl font-semibold tracking-tight text-impact-blue sm:text-5xl">{m.name}</h3>
          <p className="mt-1 font-sans text-base font-semibold text-impact-blue/60">
            {m.school} <span className="text-impact-blue/30">·</span> {m.firm}
          </p>
        </div>

        <div className={cn("flex items-end justify-center gap-3 md:justify-start", flip && "md:justify-end")}>
          <span className="font-manrope text-8xl font-semibold leading-[0.8] tabular-nums text-impact-orange sm:text-9xl">100</span>
          <span className="pb-1 text-left font-sans text-sm font-bold uppercase leading-tight tracking-wider text-impact-blue">
            %ile
            <br />
            CAT’19
          </span>
        </div>

        <div className={cn("flex flex-wrap justify-center gap-2 md:justify-start", flip && "md:justify-end")}>
          {m.scores.map((s) => (
            <ScorePill key={s.section} {...s} tone="light" />
          ))}
        </div>

        <div className={cn("flex items-center justify-center gap-1.5 md:justify-start", flip && "md:flex-row-reverse md:justify-start")}>
          <Logos logos={m.logos} size="lg" />
          <span aria-hidden className="mx-1.5 h-6 w-px bg-impact-blue/15" />
          {/* Same size as the logo tiles, orange mark on white, so it sits in the row but reads as the link. */}
          <a
            href={m.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${m.name} on LinkedIn`}
            className={cn(
              "flex size-9 shrink-0 items-center justify-center rounded-md bg-white text-impact-orange ring-1 ring-black/5",
              "transition-[transform,box-shadow] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97]",
              "[@media(hover:hover)_and_(pointer:fine)]:hover:ring-impact-orange/50",
            )}
          >
            <FaLinkedinIn size={18} />
          </a>
        </div>
      </div>
    </article>
  );
}
