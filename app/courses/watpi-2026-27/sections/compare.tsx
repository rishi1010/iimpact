import CatCompare, { type CompareRow } from "@/app/courses/cat-2027/sections/compare";

// Copy from the WAT-PI 2026-27 mockup.
const ROWS: CompareRow[] = [
  { label: "Mentors", us: "Tier-I B-school alums who converted", them: "Faculty who may never have faced an IIM panel" },
  { label: "Mock interviews", us: "Unlimited Expert + AI mocks*", them: "1–2 textbook mocks" },
  { label: "Your answers", us: "Rebuilt line by line, around your story", them: "Generic templates" },
  { label: "Feedback", us: "We tell you what NOT to say", them: "Diplomatic alumni talk" },
  { label: "Attention", us: "Small cohort, personal mentorship", them: "Mass webinars" },
  { label: "Support", us: "24×7 doubt support + weekly AMAs", them: "Limited doubt-solving, weak follow-up" },
  { label: "Material", us: "Real IIM interview experiences", them: "Recycled question sheets" },
];

/** Section 5: the CAT page's fanned comparison cards with WAT-PI rows. */
const Compare = () => <CatCompare h2Start="What sets IIMpact" h2Em="apart" rows={ROWS} note="*Basis calls & requirement" talk="Talk to a mentor" />;

export default Compare;
