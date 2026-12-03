"use client";

import { Mail } from "lucide-react";
import { FaLinkedinIn } from "react-icons/fa";
import { FiInstagram, FiYoutube } from "react-icons/fi";
import Image from "next/image";
import Link from "next/link";
import { motion, stagger, useReducedMotion, type Variants } from "motion/react";

export interface Sections {
  label: string;
  href: string;
}

interface FooterProps {
  section: Sections[];
}

const pages = [
  { label: "Home", href: "/" },
  { label: "CAT 2027", href: "/courses/cat-2027" },
  { label: "WAT-PI 2026-27", href: "/courses/watpi-2026-27" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Contact us", href: "/contact" },
  { label: "Student Portal", href: "https://www.learn.iimpact.mba" },
];

const linkClass =
  "text-impact-blue font-sans text-sm hover:underline decoration-impact-orange underline-offset-4";

const headingClass =
  "text-neutral-400 font-sans text-xs uppercase tracking-widest font-semibold";

const socials = [
  { icon: <Mail size={24} />, href: "mailto:iimpact.mba@gmail.com", label: "Email Us" },
  { icon: <FaLinkedinIn size={24} />, href: "https://www.linkedin.com/company/mba-iimpact/", label: "LinkedIn" },
  { icon: <FiInstagram size={24} />, href: "https://www.instagram.com/iimpact.mba/", label: "Instagram" },
  { icon: <FiYoutube size={24} />, href: "https://www.youtube.com/@iimpactmba", label: "Youtube" },
];

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

/**
 * One-shot entrance when the footer scrolls into view: the columns stagger in left to right
 * (their items 40ms apart), the divider sweeps from the left, then the watermark rises.
 * About 1.3s end to end. Reduced motion: the same timing as fades only.
 */
function useFooterMotion() {
  const reduce = useReducedMotion();
  const item: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : 12 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: EASE_OUT } },
  };
  const column = (i: number): Variants => ({
    hidden: {},
    visible: { transition: { delayChildren: stagger(0.04, { startDelay: i * 0.08 }) } },
  });
  const row: Variants = {
    hidden: {},
    visible: { transition: { delayChildren: stagger(0.04) } },
  };
  const divider: Variants = {
    hidden: { opacity: 0, scaleX: reduce ? 1 : 0 },
    visible: { opacity: 1, scaleX: 1, transition: { duration: 0.5, ease: EASE_OUT, delay: 0.35 } },
  };
  const bottom: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.45, ease: EASE_OUT, delay: 0.5 } },
  };
  const watermark: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : 32 },
    visible: { opacity: 0.9, y: 0, transition: { duration: 0.7, ease: EASE_OUT, delay: 0.6 } },
  };
  return { item, column, row, divider, bottom, watermark };
}

const Footer: React.FC<FooterProps> = ({ section }) => {
  const v = useFooterMotion();

  return (
    <motion.footer
      className="relative bg-[#f6f4f0] pt-20 pb-0 px-12 overflow-hidden"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
    >
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between gap-12 pb-16">
        {/* Logo + tagline */}
        <motion.div className="flex flex-col gap-4 max-w-xs" variants={v.column(0)}>
          <motion.div variants={v.item}>
            <Image
              src="/main-logo.png"
              alt="IIMPact Logo"
              width={160}
              height={48}
              className="object-contain object-left"
            />
          </motion.div>
          <motion.p className="text-neutral-500 font-sans text-sm leading-relaxed" variants={v.item}>
            Learn from 100%ilers and crack CAT with a proven 3-phase system.
          </motion.p>
        </motion.div>

        {/* On this page */}
        <motion.div className="flex flex-col gap-3" variants={v.column(1)}>
          <motion.p className={headingClass} variants={v.item}>
            On this page
          </motion.p>
          {section.map((s) => (
            <motion.a key={s.href} href={s.href} className={linkClass} variants={v.item}>
              {s.label}
            </motion.a>
          ))}
        </motion.div>

        {/* Pages */}
        <motion.div className="flex flex-col gap-3" variants={v.column(2)}>
          <motion.p className={headingClass} variants={v.item}>
            Pages
          </motion.p>
          {pages.map((p) => (
            <motion.div key={p.href} variants={v.item}>
              <Link href={p.href} className={linkClass}>
                {p.label}
              </Link>
            </motion.div>
          ))}
        </motion.div>

        {/* Contact */}
        <motion.div className="flex flex-col gap-3 max-w-xs" variants={v.column(3)}>
          <motion.p className={headingClass} variants={v.item}>
            Get in touch
          </motion.p>
          <motion.a
            href="#contact-cta"
            className="mt-1 inline-block bg-impact-orange text-white text-sm font-bold font-sans px-5 py-2.5 rounded-full w-fit hover:bg-orange-500 transition-colors duration-200"
            variants={v.item}
          >
            Talk to us
          </motion.a>
          <motion.div
            className="flex w-full items-center justify-start mt-4 text-impact-orange/70 gap-5"
            variants={v.row}
          >
            {socials.map((item) => (
              <motion.a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={item.label}
                variants={v.item}
              >
                {item.icon}
              </motion.a>
            ))}
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        className="max-w-6xl mx-auto border-t border-neutral-300 origin-left"
        variants={v.divider}
      />

      <motion.div
        className="max-w-6xl mx-auto py-4 flex flex-col sm:flex-row items-center justify-between"
        variants={v.bottom}
      >
        <p className="text-neutral-400 font-sans text-xs">
          © {new Date().getFullYear()} IIMPact. All rights reserved.
        </p>
        <p className="text-neutral-400 font-sans text-xs">
          Built by toppers, designed by{" "}
          <a
            className="underline underline-offset-2"
            href="mailto:apurvwork13@gmail.com"
          >
            Apurv
          </a>
          .
        </p>
      </motion.div>

      {/* Watermark logo */}
      <motion.div
        className="flex justify-center -mb-20 pointer-events-none select-none"
        variants={v.watermark}
      >
        <Image
          src="/iimpact_logo.png"
          alt=""
          width={160}
          height={160}
          className="size-72 object-contain"
        />
      </motion.div>
    </motion.footer>
  );
};

export default Footer;
