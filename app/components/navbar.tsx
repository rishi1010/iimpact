"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu, X, ChevronDown } from "lucide-react";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { WhatsAppCommunityPopup } from "./popup";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

// Listed under "Our Courses".
const courses = [
  { label: "CAT 2027", meta: "Batch 1 · Starts 15 Dec", href: "/courses/cat-2027" },
  { label: "WATPI 2026-27", meta: "Interview prep · Starts 15 Dec", href: "/courses/watpi-2026-27" },
];

const Navbar = ({
  pyq = false,
  tone = "light",
}: {
  pyq?: boolean;
  /** "dark" for pages with a dark hero: white text and logo. */
  tone?: "light" | "dark";
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [resourcesOpen, setResourcesOpen] = useState(false);
  const [coursesOpen, setCoursesOpen] = useState(false);
  const onCoursePage = usePathname()?.startsWith("/courses") ?? false;

  const dark = tone === "dark";
  const textColor = dark ? "text-white" : "text-impact-blue";
  const stripColor = pyq
    ? "bg-white/80"
    : dark
      ? "bg-white/[0.06]"
      : "bg-white/10";
  const positioning = pyq
    ? "sticky top-4"
    : "absolute top-8 left-1/2 -translate-x-1/2";

  const linksAfterCourses = [
    { label: "Testimonials", href: "/testimonials" },
    { label: "Contact Us", href: "/contact" },
  ];
  const linkClass = `${textColor} font-bold hover:underline decoration-impact-orange`;

  return (
    <>
      <nav
        className={`${positioning} z-50 w-[90%] mx-auto backdrop-blur-md ${stripColor} rounded-2xl border border-white/20`}
      >
        <div className="flex items-center justify-between px-4 md:px-10 py-4">
          <Link href="/">
            <Image
              src="/iimpact_logo.png"
              alt="iImpact Logo"
              width={25}
              height={42}
              className={dark ? "brightness-0 invert" : undefined}
            />
          </Link>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/" className={linkClass}>
              Home
            </Link>

            {/* Our Courses dropdown — same panel styling as Free Resources */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  className={`${linkClass} group flex items-center gap-1 outline-none ${onCoursePage ? "underline underline-offset-4" : ""}`}
                >
                  Our Courses
                  <ChevronDown className="h-3.5 w-3.5 mt-0.5 transition-transform duration-200 group-data-[state=open]:rotate-180" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="center"
                className="bg-white/80 backdrop-blur-md border border-white/30 rounded-xl shadow-lg p-1 min-w-52"
              >
                {courses.map((course) => (
                  <DropdownMenuItem key={course.href} asChild>
                    <a
                      href={course.href}
                      className="flex flex-col items-start gap-0.5 text-impact-blue font-bold cursor-pointer rounded-lg px-3 py-2 hover:bg-white/50 focus:bg-white/50"
                    >
                      <span>{course.label}</span>
                      <span className="text-xs font-medium text-neutral-500">
                        {course.meta}
                      </span>
                    </a>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            {linksAfterCourses.map((link) => (
              <a key={link.href} href={link.href} className={linkClass}>
                {link.label}
              </a>
            ))}

            {/* Free Resources dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className={`${linkClass} flex items-center gap-1 outline-none`}>
                  Free Resources
                  <ChevronDown className="h-3.5 w-3.5 mt-0.5" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="center"
                className="bg-white/80 backdrop-blur-md border border-white/30 rounded-xl shadow-lg p-1 min-w-36"
              >
                <DropdownMenuItem asChild>
                  <a
                    href="/pyqs"
                    className="text-impact-blue font-bold cursor-pointer rounded-lg px-3 py-2 hover:bg-white/50 focus:bg-white/50"
                  >
                    PYQs
                  </a>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <a
                    href="/blogs"
                    className="text-impact-blue font-bold cursor-pointer rounded-lg px-3 py-2 hover:bg-white/50 focus:bg-white/50"
                  >
                    Blogs
                  </a>
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => setSheetOpen(true)}
                  className="text-impact-blue font-bold cursor-pointer rounded-lg px-3 py-2 hover:bg-white/50 focus:bg-white/50"
                >
                  Free Community
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <button
              onClick={() =>
                window.open("https://www.learn.iimpact.mba", "_blank")
              }
              className={linkClass}
            >
              Student Portal
            </button>
          </div>

          {/* Hamburger */}
          <button
            className={`md:hidden ${textColor}`}
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile dropdown */}
        {isOpen && (
          <div className="md:hidden flex flex-col items-start gap-4 px-10 pb-6">
            <Link href="/" onClick={() => setIsOpen(false)} className={linkClass}>
              Home
            </Link>

            {/* Mobile our courses — inline expand */}
            <button
              onClick={() => setCoursesOpen((o) => !o)}
              aria-expanded={coursesOpen}
              aria-controls="mobile-courses"
              className={`${linkClass} flex items-center gap-1`}
            >
              Our Courses
              <ChevronDown
                className={`h-3.5 w-3.5 mt-0.5 transition-transform ${coursesOpen ? "rotate-180" : ""}`}
              />
            </button>

            {coursesOpen && (
              <div
                id="mobile-courses"
                className="flex flex-col gap-3 pl-4 border-l border-impact-orange/30"
              >
                {courses.map((course) => (
                  <a
                    key={course.href}
                    href={course.href}
                    onClick={() => setIsOpen(false)}
                    className="flex flex-col"
                  >
                    <span className={`${textColor} font-bold`}>{course.label}</span>
                    <span className={`text-xs ${dark ? "text-white/60" : "text-neutral-500"}`}>
                      {course.meta}
                    </span>
                  </a>
                ))}
              </div>
            )}

            {linksAfterCourses.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={linkClass}
              >
                {link.label}
              </a>
            ))}

            {/* Mobile free resources — inline expand */}
            <button
              onClick={() => setResourcesOpen((o) => !o)}
              className={`${linkClass} flex items-center gap-1`}
            >
              Free Resources
              <ChevronDown
                className={`h-3.5 w-3.5 mt-0.5 transition-transform ${resourcesOpen ? "rotate-180" : ""}`}
              />
            </button>

            {resourcesOpen && (
              <div className="flex flex-col gap-3 pl-4 border-l border-impact-orange/30">
                <a
                  href="/pyqs"
                  onClick={() => setIsOpen(false)}
                  className={linkClass}
                >
                  PYQs
                </a>
                <a
                  href="/blogs"
                  onClick={() => setIsOpen(false)}
                  className={linkClass}
                >
                  Blogs
                </a>
                <button
                  onClick={() => {
                    setSheetOpen(true);
                    setIsOpen(false);
                  }}
                  className={`${linkClass} text-left`}
                >
                  Free Community
                </button>
              </div>
            )}

            <button
              onClick={() =>
                window.open("https://www.learn.iimpact.mba", "_blank")
              }
              className={linkClass}
            >
              Student Portal
            </button>
          </div>
        )}
      </nav>

      <WhatsAppCommunityPopup open={sheetOpen} onOpenChange={setSheetOpen} />
    </>
  );
};

export default Navbar;
