// ============================================================
// Marketing copy + demo data (fictional)
// ============================================================

import type { PracticeAreaSlug } from "@/lib/types";

export const stats = [
  { value: "25+", label: "Years of family law experience" },
  { value: "1,200+", label: "Families helped" },
  { value: "96%", label: "Client satisfaction rate" },
  { value: "24/7", label: "Virtual receptionist availability" },
];

export const testimonials = [
  {
    quote:
      "From our first consultation to the final judgment, the team was patient, prepared, and genuinely invested in getting the result our children needed.",
    name: "Jordan W.",
    caseType: "Divorce & Custody",
  },
  {
    quote:
      "They walked me through every option in plain language and never rushed me. I finally felt in control of the process.",
    name: "Simone A.",
    caseType: "Child Custody",
  },
  {
    quote:
      "Calm, thorough, and compassionate. They turned a chaotic situation into a clear, fair plan.",
    name: "Trevor N.",
    caseType: "Property Division",
  },
];

export const whyChooseUs = [
  {
    title: "Mediation-first",
    body: "We prioritize solutions that preserve relationships and reduce the time, cost, and conflict of litigation whenever feasible.",
    icon: "heart",
  },
  {
    title: "Plain-language guidance",
    body: "You deserve to understand your situation. We explain every step without legal jargon, so you can make informed decisions.",
    icon: "scale",
  },
  {
    title: "Compassionate team",
    body: "Our attorneys and paralegals combine decades of trial experience with a calm, client-first mindset.",
    icon: "users",
  },
  {
    title: "Integrated technology",
    body: "AI-assisted intake and a secure client portal keep you informed and documents organized — 24/7.",
    icon: "shield",
  },
];

// Blog-style FAQ content for homepage teaser
export const homeFaqs = [
  {
    q: "What should I do if I'm being abused at home?",
    a: "Your safety comes first. If you are in immediate danger, call 911. The National Domestic Violence Hotline (1-800-799-7233) is available 24/7. Our team can also help you explore protective order options.",
    icon: "shield",
  },
  {
    q: "How long does a divorce take?",
    a: "California requires a minimum six-month waiting period. The full timeline depends on the complexity of your case and whether it is contested.",
    icon: "clock",
  },
  {
    q: "How is child support calculated?",
    a: "California uses a guideline formula based on each parent's income, the time each parent spends with the child, and other statutory factors.",
    icon: "clock",
  },
  {
    q: "What is included in a consultation?",
    a: "A consultation is a private meeting to review your situation, explain your legal options, and outline a realistic plan. Fees vary by matter type and are discussed upfront.",
    icon: "scale",
  },
];

export type PracticeAreaIconMap = Record<
  PracticeAreaSlug | "general",
  "scale" | "shield" | "heart" | "clock" | "document" | "home"
>;

export const practiceAreaIcons: PracticeAreaIconMap = {
  "divorce-separation": "scale",
  "child-custody": "heart",
  "child-support": "clock",
  "spousal-support": "clock",
  "property-division": "home",
  "parenting-arrangements": "document",
  "domestic-violence": "shield",
  general: "scale",
};

export const editorialImages = {
  hero: "/images/hero-sanctuary.jpg",
  consultation: "/images/practice-consultation.jpg",
  mediation: "/images/practice-mediation.jpg",
} as const;

export const attorneyPortraits: Record<string, string> = {
  stf_victoria: "/images/attorney-victoria.jpg",
  stf_marcus: "/images/attorney-marcus.jpg",
  stf_alana: "/images/attorney-alana.jpg",
};

export const legalCredentials = [
  "State Bar of California",
  "American Academy of Matrimonial Lawyers",
  "Northern California Super Lawyers",
  "Chambers High Net Worth Guide",
  "Bar Association of San Francisco",
];

export const representativeOutcomes = [
  {
    matter: "High-Asset Marital Estate & Equity Division",
    jurisdiction: "San Francisco Superior Court",
    outcome: "$14.2M Preserved",
    summary:
      "Structured a tax-advantaged buyout of founder equity and pre-IPO RSUs through private mediation without trial.",
  },
  {
    matter: "Interstate Child Custody & Relocation",
    jurisdiction: "Marin County Family Court",
    outcome: "Primary Custody Secured",
    summary:
      "Obtained favorable parenting schedule and educational decision-making authority while preserving co-parenting harmony.",
  },
  {
    matter: "Executive Spousal Support Modification",
    jurisdiction: "Santa Clara Superior Court",
    outcome: "90-Day Resolution",
    summary:
      "Negotiated a structured step-down support agreement reflecting variable compensation and retirement milestones.",
  },
  {
    matter: "Emergency Protective & Restraining Order",
    jurisdiction: "Alameda County Superior Court",
    outcome: "Full Order Granted",
    summary:
      "Secured immediate temporary and permanent protective orders alongside exclusive residence use within 48 hours.",
  },
];

export const jurisdictionsServed = [
  "San Francisco County",
  "Marin County",
  "San Mateo County",
  "Santa Clara County",
  "Alameda County",
  "Contra Costa County",
];