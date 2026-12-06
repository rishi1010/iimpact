"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { GraduationCap, Landmark, MailCheck } from "lucide-react";
import { FaLinkedinIn } from "react-icons/fa";
import { Testimonials_data } from "@/app/data";
import { cn } from "@/lib/utils";
import { TalkButton } from "@/app/courses/components/talk-button";

// Copy from the WAT-PI 2026-27 mockup.
const BLACKI_NOTE = "BLACKI: IIM Bangalore, Lucknow, Ahmedabad, Calcutta, Kozhikode and Indore";

const STATS = [
  { value: "96%", label: "BLACKI conversion", Icon: Landmark },
  { value: "84%", label: "Tier-I conversion", Icon: GraduationCap },
  { value: "2+", label: "Tier-I converts per IIMpactor", Icon: MailCheck },
];

// Ranked by converts. No photo on file yet for Shlok, so he shows initials.
const STORIES = [
  {
    name: "Arindam Kanoria",
    photo: "/testi-pics/Arindam.jpeg",
    converts: 8,
    schools: ["IIM A, B, C, L, K, I", "FMS", "ISB YL"],
    quote:
      "They made me rebuild every answer from scratch. By the time I sat in front of the IIM A panel, nothing I said sounded rehearsed, because all of it was mine.",
    joined: "IIM Calcutta",
    firm: "McKinsey",
  },
  {
    name: "Aryan Chaudhary",
    photo: "/testi-pics/Aryan.jpeg",
    converts: 6,
    schools: ["IIM L, I, Mumbai", "FMS", "SPJIMR", "ISB YL"],
    quote:
      "The mocks were tougher than my real interviews. Whenever a panel pushed back, I had already faced that question, and a harder version of it.",
    joined: "FMS Delhi",
    firm: "BCG",
  },
  {
    name: "Tushar Bajaj",
    photo: "/testi-pics/Tushar.jpeg",
    converts: 5,
    schools: ["IIM B, L, K, I", "MDI"],
    quote:
      "Every mock ended with a clear list of what to fix. No diplomatic feedback, just honesty. That is what carried me through five panels.",
    joined: "IIM Bangalore",
    firm: "BCG",
  },
  {
    name: "Shlok Uday Bhosale",
    photo: null,
    converts: 5,
    schools: ["IIM B, C, K, I, Mumbai"],
    quote:
      "My WAT essays went from rambling to structured within weeks. And they told me what NOT to say in a PI, which nobody else does.",
    joined: "IIM Calcutta",
    firm: "Bain",
  },
];
type Story = (typeof STORIES)[number];

// LinkedIn profiles come from the testimonials data, so there is one source for them. Shlok has none on file yet.
const linkedin = (name: string) => Testimonials_data.find((t) => t.name === name)?.linkedinUrl;

const PRESS =
  "transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97]";

/** Section 3: the three numbers, then the converts ranked by count; picking one fills the quote panel beside the list. */
export default function Results() {
  const [active, setActive] = useState(0);

  return (
    <section id="results" className="w-full bg-[#F6F4F0]">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-6 py-20 sm:px-10 lg:gap-14 lg:px-12 lg:py-28">
        <h2 className="mx-auto max-w-4xl text-balance text-center font-manrope text-4xl font-semibold tracking-tight text-impact-blue sm:text-5xl lg:text-6xl">
          Follow the system, and the <span className="font-playfair font-normal italic text-impact-orange">converts follow.</span>
        </h2>

        <div className="flex flex-col gap-3">
          <dl className="grid gap-3 sm:grid-cols-3 sm:gap-4">
            {STATS.map((x, j) => (
              <div
                key={x.label}
                className={cn(
                  "relative isolate flex items-baseline gap-3 overflow-hidden rounded-2xl p-5 sm:flex-col sm:gap-1 sm:p-6",
                  j === 0 ? "bg-impact-blue text-white" : "bg-white ring-1 ring-impact-blue/10",
                )}
              >
                {/* Watermark: a large, faint icon cropped by the bottom-right corner. */}
                <x.Icon
                  aria-hidden
                  strokeWidth={1.25}
                  className={cn(
                    "pointer-events-none absolute -bottom-8 -right-6 -z-10 size-36 sm:size-40",
                    j === 0 ? "text-white/[0.08]" : "text-impact-blue/[0.06]",
                  )}
                />
                <dd className={cn("font-manrope text-5xl font-semibold tracking-tight", j === 0 ? "text-impact-orange" : "text-impact-blue")}>
                  {x.value}
                </dd>
                <dt className={cn("font-sans text-sm", j === 0 ? "text-white/80" : "text-impact-blue/65")}>{x.label}</dt>
              </div>
            ))}
          </dl>
          <p className="font-sans text-xs text-impact-blue/50 sm:text-sm">{BLACKI_NOTE}</p>
        </div>

        <div className="flex flex-col gap-4">
          <h3 className="font-manrope text-2xl font-semibold tracking-tight text-impact-blue sm:text-3xl">One system, multiple converts</h3>
          <div className="grid gap-4 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-6">
            <ul role="tablist" aria-label="Converts" aria-orientation="vertical" className="flex flex-col gap-2">
              {STORIES.map((s, j) => (
                <li key={s.name}>
                  <button
                    role="tab"
                    id={`convert-tab-${j}`}
                    aria-selected={j === active}
                    aria-controls="convert-panel"
                    onClick={() => setActive(j)}
                    className={cn(
                      "flex w-full items-center gap-4 rounded-2xl p-3 text-left transition-colors duration-150 ease-out sm:p-4",
                      j === active ? "bg-white ring-1 ring-impact-blue/10" : "[@media(hover:hover)_and_(pointer:fine)]:hover:bg-white/60",
                    )}
                  >
                    <span
                      className={cn(
                        "w-10 font-manrope text-4xl font-semibold leading-none tabular-nums transition-colors duration-150",
                        j === active ? "text-impact-orange" : "text-impact-blue/25",
                      )}
                    >
                      {s.converts}
                      <span className="sr-only"> converts</span>
                    </span>
                    <Avatar s={s} size={40} />
                    <span className="font-sans text-base font-bold text-impact-blue">{s.name}</span>
                  </button>
                </li>
              ))}
            </ul>

            {/* Every story sits in the same grid cell, so the panel takes the tallest one's height and never jumps; only the picked one shows. */}
            <div
              id="convert-panel"
              role="tabpanel"
              aria-labelledby={`convert-tab-${active}`}
              className="grid rounded-3xl bg-impact-blue p-6 text-white sm:p-9"
            >
              {STORIES.map((s, j) => (
                <figure
                  key={s.name}
                  aria-hidden={j !== active}
                  className={cn(
                    "col-start-1 row-start-1 flex flex-col gap-5 transition-[opacity,transform] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transform-none",
                    j === active ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-2 opacity-0",
                  )}
                >
                  <blockquote className="font-playfair text-xl italic leading-snug sm:text-2xl">“{s.quote}”</blockquote>
                  <ul className="flex flex-wrap gap-1.5">
                    {s.schools.map((x) => (
                      <li key={x} className="rounded-full bg-white/10 px-2.5 py-0.5 font-sans text-xs font-semibold text-white/80">
                        {x}
                      </li>
                    ))}
                  </ul>
                  <figcaption className="font-sans text-sm text-white/70">
                    {s.name}. Joined <span className="font-bold">{s.joined}</span>, then <span className="font-bold">{s.firm}</span>
                    <LinkedIn name={s.name} url={linkedin(s.name)} focusable={j === active} />
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
            <TalkButton label="Talk to a mentor" />
            <Link
              href="/testimonials"
              className={cn("inline-flex w-fit font-sans text-sm font-bold text-impact-blue underline decoration-impact-orange underline-offset-4", PRESS)}
            >
              See all results
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Photo if we have one; otherwise initials on a soft tint. */
function Avatar({ s, size }: { s: Story; size: number }) {
  const w = s.name.split(" ");
  return (
    <span
      className="relative flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-impact-blue/[0.07]"
      style={{ width: size, height: size }}
    >
      {s.photo ? (
        <Image src={s.photo} alt="" fill sizes={`${size * 2}px`} className="object-cover object-top" />
      ) : (
        <span aria-hidden className="font-manrope font-semibold text-impact-blue/45" style={{ fontSize: size * 0.34 }}>
          {w[0][0] + w[w.length - 1][0]}
        </span>
      )}
    </span>
  );
}

/** LinkedIn tile at the end of the caption, in a new tab, when we have a profile. Hidden panels keep it out of the tab order. */
function LinkedIn({ name, url, focusable }: { name: string; url?: string; focusable: boolean }) {
  if (!url) return null;
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      tabIndex={focusable ? 0 : -1}
      aria-label={`${name} on LinkedIn`}
      className="ml-2 inline-flex size-6 translate-y-[-1px] items-center justify-center rounded-md bg-white align-middle text-impact-orange ring-1 ring-black/5 transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97]"
    >
      <FaLinkedinIn size={14} />
    </a>
  );
}
