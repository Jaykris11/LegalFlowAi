import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { InquiryStatus, Role, PracticeAreaSlug } from "@/lib/types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function slugify(name: string) {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export const inquiryStatusMeta: Record<
  InquiryStatus,
  { label: string; className: string; dot: string }
> = {
  new: { label: "New", className: "bg-info/10 text-info border-info/20", dot: "bg-info" },
  awaiting_review: {
    label: "Awaiting Review",
    className: "bg-warning/10 text-warning border-warning/20",
    dot: "bg-warning",
  },
  contacted: {
    label: "Contacted",
    className: "bg-navy/10 text-navy border-navy/20",
    dot: "bg-navy",
  },
  consultation_scheduled: {
    label: "Consultation Scheduled",
    className: "bg-gold/15 text-[#8a6d2f] border-gold/30",
    dot: "bg-gold",
  },
  converted: {
    label: "Converted",
    className: "bg-success/10 text-success border-success/20",
    dot: "bg-success",
  },
  closed: {
    label: "Closed",
    className: "bg-slate/10 text-slate border-slate/20",
    dot: "bg-slate",
  },
};

export const inquiryStatusOrder: InquiryStatus[] = [
  "new",
  "awaiting_review",
  "contacted",
  "consultation_scheduled",
  "converted",
  "closed",
];

export const roleLabels: Record<Role, string> = {
  owner: "Owner",
  administrator: "Administrator",
  attorney: "Attorney",
  paralegal: "Paralegal",
  receptionist: "Receptionist",
};

export const practiceAreaLabels: Record<PracticeAreaSlug | "general", string> = {
  "divorce-separation": "Divorce & Separation",
  "child-custody": "Child Custody",
  "child-support": "Child Support",
  "spousal-support": "Spousal Support",
  "property-division": "Property Division",
  "parenting-arrangements": "Parenting Arrangements",
  "domestic-violence": "Domestic Violence & Protective Orders",
  general: "General Inquiry",
};

export const leadSourceLabels: Record<string, string> = {
  website: "Website",
  ai_receptionist: "AI Receptionist",
  phone: "Phone",
  referral: "Referral",
  walk_in: "Walk-in",
  other: "Other",
};

export function formatDate(iso: string, opts?: Intl.DateTimeFormatOptions) {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    ...opts,
  });
}

export function formatDateTime(iso: string) {
  return new Date(iso).toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

export function formatTime(iso: string) {
  return new Date(iso).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
  });
}

export function relativeTime(iso: string, now?: number) {
  const current = now ?? 0;
  const diff = current - new Date(iso).getTime();
  const mins = Math.round(diff / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.round(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.round(hrs / 24);
  if (days < 30) return `${days}d ago`;
  return formatDate(iso);
}

export function initials(name: string) {
  return name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function toDateInputValue(iso: string) {
  return new Date(iso).toISOString().slice(0, 10);
}

export function toDateTimeInputValue(iso: string) {
  const d = new Date(iso);
  const off = d.getTimezoneOffset();
  const local = new Date(d.getTime() - off * 60000);
  return local.toISOString().slice(0, 16);
}

export function addMinutes(iso: string, minutes: number) {
  return new Date(new Date(iso).getTime() + minutes * 60000).toISOString();
}