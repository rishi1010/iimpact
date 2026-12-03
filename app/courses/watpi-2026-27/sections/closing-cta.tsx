import CatClosingCta from "@/app/courses/cat-2027/sections/closing-cta";

// Copy from the WAT-PI 2026-27 mockup.
const FACTS = [
  { label: "Program starts", value: "15th Dec '26" },
  { label: "Batch size", value: "Only 50 seats" },
  { label: "Program fee", value: "₹12,500" },
];

/** Closing CTA: the CAT page's, with WAT-PI facts. "Talk to a mentor" matches the hero's second button. */
const ClosingCta = () => <CatClosingCta facts={FACTS} talk="Talk to a mentor" />;

export default ClosingCta;
