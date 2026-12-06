"use client";

import Image from "next/image";
import Link from "next/link";
import { Testimonials_data } from "@/app/data";
import { cn } from "@/lib/utils";
import { TalkButton } from "@/app/courses/components/talk-button";

// Copy from the CAT 2027 Batch 1 brochure.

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

// The six faces plus the rest of the CAT 2025 toppers make 15.
const TOTAL_TOPPERS = 15;
const MORE_COUNT = TOTAL_TOPPERS - FEATURED.length;

const PRESS =
  "transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97]";

/** Section 3: "1 in 4" as a big navy headline tile, the other three stats beside it, then the faces. */
const Results = () => {
  const [top, lead, half, ninety] = STATS;
  const rest = [top, half, ninety];

  return (
    <section id="results" className="w-full bg-[#F6F4F0]">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-6 py-20 sm:px-10 lg:gap-14 lg:px-12 lg:py-28">
        <h2 className="mx-auto max-w-4xl text-balance text-center font-manrope text-4xl font-semibold tracking-tight text-impact-blue sm:text-5xl lg:text-6xl">
          Prepare smarter, and the{" "}
          <span className="font-playfair font-normal italic text-impact-orange">99+%iles</span> follow.
        </h2>

        <div className="grid gap-3 sm:gap-4 lg:grid-cols-5">
          <div className="flex min-h-72 flex-col justify-center rounded-3xl bg-impact-blue p-7 text-white sm:p-9 lg:col-span-3">
            <p className="font-manrope text-8xl font-semibold tabular-nums tracking-tight text-impact-orange sm:text-9xl">
              {lead.ratio}
            </p>
            <p className="mt-2 font-sans text-lg text-white/80">
              IIMpactors scored <span className="font-bold text-white">{lead.bar}</span> in CAT 2025
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 sm:gap-4 lg:col-span-2 lg:grid-cols-1">
            {rest.map((s) => (
              <div
                key={s.ratio}
                className="flex h-full flex-col justify-center gap-1 rounded-2xl bg-white p-4 ring-1 ring-impact-blue/10 sm:p-5 lg:flex-row lg:items-baseline lg:justify-between"
              >
                <p className="font-manrope text-3xl font-semibold tabular-nums tracking-tight text-impact-blue sm:text-4xl">
                  {s.ratio}
                </p>
                <p className="font-sans text-xs text-impact-blue/65 sm:text-sm">
                  scored <span className="font-bold text-impact-orange">{s.bar}</span>
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col items-center gap-5">
          <ul className="flex flex-wrap items-start justify-center gap-x-4 gap-y-6 sm:gap-x-6">
            {FEATURED.map((s) => (
              <li key={s.name} className="flex w-32 flex-col items-center text-center">
                <Avatar s={s} size={64} className="mb-2 shadow-md ring-2 ring-white" />
                {/* One line per name, so every percentile sits on the same line. */}
                <span className="whitespace-nowrap font-sans text-xs font-bold leading-tight text-impact-blue">{s.name}</span>
                <span className="mt-0.5 font-sans text-xs font-semibold tabular-nums text-impact-orange">{s.percentile}</span>
              </li>
            ))}
            <li className="flex w-32 flex-col items-center text-center">
              <span className="mb-2 flex size-16 items-center justify-center rounded-full bg-impact-blue font-manrope text-lg font-semibold tabular-nums text-white shadow-md ring-2 ring-white">
                +{MORE_COUNT}
              </span>
              <span className="whitespace-nowrap font-sans text-xs font-bold leading-tight text-impact-blue">and many more</span>
            </li>
          </ul>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-4">
            <TalkButton label="Talk to a 100%iler" />
            <Link
              href="/testimonials"
              className={cn(
                "inline-flex items-center gap-1 font-sans text-sm font-bold text-impact-blue underline decoration-impact-orange underline-offset-4",
                PRESS,
              )}
            >
              See all results
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Results;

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
