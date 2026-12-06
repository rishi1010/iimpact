"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

const DIGITS = "0123456789";
const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

/**
 * Split-flap text, used by the hero board: every letter or digit cycles, then they settle left to right, two ticks apart.
 * Punctuation and spaces show at once. One interval per instance, cleared when the last character lands.
 */
export function FlapText({
  text,
  start,
  accent,
  size = "md",
  className,
}: {
  text: string;
  start: number;
  accent?: boolean;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const reduce = useReducedMotion();
  const [tick, setTick] = useState(0);
  const chars = text.split("");
  const last = 6 + chars.length * 2;
  useEffect(() => {
    if (reduce) return;
    let id: ReturnType<typeof setInterval> | undefined;
    const t = setTimeout(() => {
      id = setInterval(() => {
        setTick((n) => {
          if (n >= last && id) clearInterval(id);
          return n + 1;
        });
      }, 50);
    }, start * 1000);
    return () => {
      clearTimeout(t);
      if (id) clearInterval(id);
    };
  }, [reduce, start, last]);

  const cell = {
    sm: "h-7 min-w-5 text-sm rounded",
    md: "h-10 min-w-7 text-2xl rounded-md",
    lg: "h-14 min-w-9 text-4xl rounded-md sm:h-16 sm:min-w-10 sm:text-5xl",
  }[size];

  return (
    <span className={cn("inline-flex gap-[3px]", className)} aria-label={text} role="img">
      {chars.map((c, i) => {
        const digit = /\d/.test(c);
        const letter = /[A-Za-z]/.test(c);
        const settled = reduce || tick > 6 + i * 2 || !(digit || letter);
        const set = digit ? DIGITS : LETTERS;
        const shown = settled ? c : set[(tick * 7 + i * 5) % set.length];
        const space = c === " ";
        return (
          <span
            key={i}
            aria-hidden
            className={cn(
              "relative flex items-center justify-center px-0.5 font-manrope font-semibold uppercase tabular-nums",
              cell,
              space ? "min-w-2 bg-transparent" : "bg-white/10",
              accent && settled ? "text-impact-orange" : "text-white",
            )}
          >
            {shown}
            {!space && <span className="absolute inset-x-0 top-1/2 h-px bg-impact-blue/70" />}
          </span>
        );
      })}
    </span>
  );
}
