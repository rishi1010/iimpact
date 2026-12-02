"use client";

import { Plus } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useId, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

// Questions and answers from the CAT 2027 Batch 1 brochure.
const FAQS = [
  {
    question: "When does Batch 1 start?",
    answer: "Batch 1 starts on 15 December 2026, with seats capped at 100.",
  },
  {
    question: "Which exams are covered under the IIMpact CAT programs?",
    answer:
      "Both plans prepare you for CAT, XAT, NMAT and SNAP. The CAT'27 Full Course + WATPI plan also takes you through the WAT-PI process for every college that sends you an interview call.",
  },
  {
    question: "What is the mode of classes?",
    answer:
      "Every class is live on Zoom, with your audio enabled: we want you to stop us and ask your doubt the moment it comes up. The recording of each class is available right after it ends and stays available until exam day.",
  },
  {
    question: "How are doubts solved?",
    answer:
      "You have three ways to clear a doubt. Join our office hours for free-flowing doubt solving directly with our 100%iler mentors. Stay back after any live class to discuss it with the mentor. Or post it in the 24×7 WhatsApp group, any time.",
  },
  {
    question: "What level of personal attention can students expect?",
    answer:
      "We believe in a mentor-mentee relationship that lasts well beyond CAT: through your MBA admit, placements and your corporate career. That is why Rishi and Divyansh stay closely involved, hands-on, throughout your preparation.",
  },
];
type Faq = (typeof FAQS)[number];


const EASE_OUT = [0.23, 1, 0.32, 1] as const;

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
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, ease: EASE_OUT, delay: Math.min(i, 8) * 0.05 }}
    >
      {children}
    </motion.div>
  );
}

/** The home FAQ heading. */
function HomeHeading({ align = "center", className }: { align?: "center" | "left"; className?: string }) {
  return (
    <div className={cn("flex flex-col", align === "center" ? "items-center text-center" : "items-start text-left", className)}>
      <p className="font-mono text-lg text-impact-orange sm:text-2xl">FAQ</p>
      <h2 className="font-poppins text-4xl font-bold text-impact-blue sm:text-5xl lg:text-6xl">
        Got Questions?
        <br />
        We&apos;ve Got <span className="font-playfair italic underline decoration-impact-orange">Answers</span>
      </h2>
    </div>
  );
}

/** The home card's orange corner brackets. */
function Corners({ className }: { className?: string }) {
  const c = "pointer-events-none absolute size-4 border-impact-orange";
  return (
    <span aria-hidden className={className}>
      <span className={cn(c, "left-0 top-0 border-l border-t")} />
      <span className={cn(c, "right-0 top-0 border-r border-t")} />
      <span className={cn(c, "bottom-0 left-0 border-b border-l")} />
      <span className={cn(c, "bottom-0 right-0 border-b border-r")} />
    </span>
  );
}

/**
 * The home FAQ card, controlled so a parent can run one-open-at-a-time.
 * Height animates (the accordion exception), 250ms strong ease-out.
 */
function FaqItem({
  faq,
  open,
  onToggle,
  className,
}: {
  faq: Faq;
  open: boolean;
  onToggle: () => void;
  className?: string;
}) {
  const id = useId();
  const reduce = useReducedMotion();
  return (
    <div className={cn("relative flex w-full flex-col px-4 py-4", className)}>
      <Corners />
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        aria-controls={id}
        className="flex w-full items-center justify-between gap-3 text-left"
      >
        <h3 className="font-manrope text-base tracking-wide text-neutral-900 sm:text-lg lg:text-xl">{faq.question}</h3>
        <span
          className={cn(
            "flex size-6 shrink-0 items-center justify-center rounded-full bg-impact-orange text-impact-blue",
            "transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)]",
            open && "rotate-45",
          )}
        >
          <Plus size={16} aria-hidden />
        </span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={id}
            key="answer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.25, ease: EASE_OUT }}
            className="overflow-hidden"
          >
            <p className="whitespace-pre-line pt-4 font-sans text-sm tracking-tight text-neutral-500 sm:text-base lg:text-lg">{faq.answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/** Section 9: the home page FAQ (heading, corner-bracket cards, orange plus) with the brochure's five questions. */
export default function Faq() {
  const [open, setOpen] = useState<Set<number>>(new Set());
  const toggle = (i: number) =>
    setOpen((s) => {
      const n = new Set(s);
      if (n.has(i)) n.delete(i);
      else n.add(i);
      return n;
    });

  return (
    <section id="faq" className="w-full bg-[#F6F4F0] px-6 py-16 sm:px-10 lg:px-12 lg:py-20">
      <div className="flex flex-col items-center gap-12 lg:gap-20">
        <Reveal>
          <HomeHeading />
        </Reveal>
        <div className="flex w-full flex-col items-center gap-1">
          {FAQS.map((f, i) => (
            <Reveal key={f.question} i={i} className="flex w-full justify-center">
              <FaqItem faq={f} open={open.has(i)} onToggle={() => toggle(i)} className="sm:w-3/4 lg:w-1/2" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
