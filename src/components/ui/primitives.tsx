import { ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionIntroProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  kicker?: string;
};

export function SectionIntro({
  eyebrow,
  title,
  description,
  align = "left",
  kicker,
}: SectionIntroProps) {
  return (
    <div
      className={cn(
        "space-y-4",
        align === "center" && "text-center mx-auto max-w-3xl"
      )}
    >
      {kicker ? (
        <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-slate-200">
          {kicker}
        </div>
      ) : null}
      {eyebrow ? (
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-200">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="font-display text-3xl leading-tight text-slate-50 sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {description ? (
        <p className="text-base text-slate-300 sm:text-lg">{description}</p>
      ) : null}
    </div>
  );
}

type StatCardProps = {
  label: string;
  value: string;
  detail?: string;
  accent?: string;
};

export function StatCard({ label, value, detail, accent }: StatCardProps) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-[0_0_50px_rgba(110,78,255,0.15)]">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
        {label}
      </p>
      <div className="mt-3 flex items-baseline gap-2">
        <span className="font-display text-3xl text-white">{value}</span>
        {accent ? (
          <span className="text-sm font-semibold text-emerald-300">{accent}</span>
        ) : null}
      </div>
      {detail ? <p className="mt-2 text-sm text-slate-400">{detail}</p> : null}
    </div>
  );
}

type PillTagProps = {
  children: ReactNode;
  icon?: ReactNode;
  variant?: "primary" | "muted";
};

export function PillTag({ children, icon, variant = "primary" }: PillTagProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full px-4 py-1 text-sm font-medium",
        variant === "primary"
          ? "bg-white/10 text-white"
          : "bg-white/5 text-slate-200"
      )}
    >
      {icon}
      {children}
    </span>
  );
}

type TimelineCardProps = {
  step: string;
  duration?: string;
  title: string;
  description: string;
  bullets?: string[];
};

export function TimelineCard({
  step,
  duration,
  title,
  description,
  bullets,
}: TimelineCardProps) {
  return (
    <div className="relative rounded-3xl border border-white/10 bg-gradient-to-b from-white/8 to-white/2 p-6">
      <div className="flex items-center gap-3 text-sm font-semibold text-slate-300">
        <span className="rounded-full bg-white/10 px-3 py-1 text-white">{step}</span>
        {duration ? <span className="text-slate-400">{duration}</span> : null}
      </div>
      <h3 className="mt-4 font-display text-2xl text-white">{title}</h3>
      <p className="mt-2 text-sm text-slate-300">{description}</p>
      {bullets ? (
        <ul className="mt-4 space-y-2 text-sm text-slate-300">
          {bullets.map((bullet) => (
            <li key={bullet} className="flex items-start gap-2">
              <span className="mt-1 h-1.5 w-1.5 rounded-full bg-emerald-300" />
              {bullet}
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
