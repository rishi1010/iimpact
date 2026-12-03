"use client";

import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

// Defaults: copy from the CAT 2027 Batch 1 brochure. Other course pages pass their own.
export type Fact = { label: string; value: string };
const FACTS: Fact[] = [
  { label: "Course commences", value: "15th Dec '26" },
  { label: "Batch 1 size", value: "Only 100 seats" },
];

const PRESS =
  "transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97]";

/**
 * Closing CTA, after the home "Lets Talk" section: hero gradient, huge Manrope, black pill.
 * id="contact-cta" so the footer's "Talk to us" link lands here.
 * "Download brochure" goes in place of the second button once the PDF is in /public.
 */
const ClosingCta = ({
  facts = FACTS,
  talk = "Talk to a 100%iler",
}: {
  facts?: Fact[];
  talk?: string;
} = {}) => (
  <section
    id="contact-cta"
    className="relative isolate flex min-h-[30rem] w-full flex-col items-center justify-center gap-6 px-6 py-20 text-center sm:gap-8 sm:px-12 lg:min-h-[36rem] lg:px-20"
  >
    <Image src="/hero-bg.png" alt="" fill quality={100} sizes="100vw" className="-z-10 object-cover" />
    <h2 className="text-balance font-manrope text-5xl font-semibold text-neutral-900 sm:text-6xl lg:text-8xl">
      Enrollment is now open
    </h2>
    <ul className="flex flex-col items-center gap-1 font-manrope text-base font-medium text-neutral-600 sm:flex-row sm:gap-0 sm:text-xl lg:text-2xl">
      {facts.map((f, i) => (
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
    <div className="flex flex-wrap items-center justify-center gap-3">
      {/* Back up to the plans to pick one. */}
      <Link href="#plans" className={cn("inline-flex rounded-full", PRESS)}>
        <span className="flex h-12 items-center justify-center rounded-full bg-linear-to-b from-black to-[#333] px-8 font-sans text-base font-bold text-neutral-100 inset-shadow-xs inset-shadow-white sm:h-14 lg:text-lg">
          Enrol now
        </span>
      </Link>
      {/* The white pill from the home hero. */}
      <Link href="/contact" className={cn("inline-flex rounded-full bg-linear-to-br from-white to-[#cdcdcd] p-0.75 shadow-xl", PRESS)}>
        <span className="flex h-[42px] items-center rounded-full bg-linear-to-b from-white to-[#e3e3e3] px-6 font-sans text-base font-bold text-neutral-800 sm:h-[50px]">
          {talk}
        </span>
      </Link>
    </div>
  </section>
);

export default ClosingCta;

