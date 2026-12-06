import Link from "next/link";
import { cn } from "@/lib/utils";

/**
 * The home hero's white pill, pointed at the contact page. The course pages put it in the hero,
 * the closing CTA, and after each section that makes the case for joining.
 */
export function TalkButton({ label, size = "md", className }: { label: string; size?: "md" | "lg"; className?: string }) {
  return (
    <Link
      href="/contact"
      className={cn(
        "inline-flex w-fit rounded-full bg-linear-to-br from-white to-[#cdcdcd] p-0.75 shadow-xl",
        "transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97]",
        className,
      )}
    >
      <span
        className={cn(
          "flex h-[42px] items-center rounded-full bg-linear-to-b from-white to-[#e3e3e3] px-6 font-sans text-base font-bold text-neutral-800",
          size === "lg" && "sm:h-[50px]",
        )}
      >
        {label}
      </span>
    </Link>
  );
}
