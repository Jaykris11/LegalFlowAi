import * as React from "react";
import { cn, initials } from "@/lib/utils";

export function Avatar({
  name,
  color = "#0b1f3a",
  size = 40,
  className,
}: {
  name: string;
  color?: string;
  size?: number;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full font-semibold text-white",
        className,
      )}
      style={{
        width: size,
        height: size,
        background: color,
        fontSize: size * 0.36,
      }}
      aria-hidden
    >
      {initials(name)}
    </span>
  );
}

export function EmptyState({
  icon,
  title,
  description,
  action,
}: {
  icon?: React.ReactNode;
  title: string;
  description?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-ivory/40 px-6 py-14 text-center">
      {icon && <div className="mb-3 text-slate-light">{icon}</div>}
      <p className="font-display text-lg font-semibold text-navy">{title}</p>
      {description && (
        <p className="mt-1 max-w-sm text-sm text-slate-light">{description}</p>
      )}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}

export function Tabs<T extends string>({
  tabs,
  value,
  onChange,
  className,
}: {
  tabs: { value: T; label: string; count?: number }[];
  value: T;
  onChange: (v: T) => void;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-wrap gap-1 border-b border-border", className)}>
      {tabs.map((t) => (
        <button
          key={t.value}
          onClick={() => onChange(t.value)}
          className={cn(
            "relative px-3.5 py-2 text-sm font-medium transition-colors -mb-px border-b-2",
            value === t.value
              ? "border-gold text-navy"
              : "border-transparent text-slate-light hover:text-navy",
          )}
        >
          {t.label}
          {typeof t.count === "number" && (
            <span className="ml-1.5 rounded-full bg-navy/8 px-1.5 py-0.5 text-[10px] font-semibold text-slate">
              {t.count}
            </span>
          )}
        </button>
      ))}
    </div>
  );
}

export function ProgressBar({ value, className }: { value: number; className?: string }) {
  return (
    <div className={cn("h-2 w-full overflow-hidden rounded-full bg-ivory-dim", className)}>
      <div
        className="h-full rounded-full bg-gold transition-all duration-500"
        style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
      />
    </div>
  );
}