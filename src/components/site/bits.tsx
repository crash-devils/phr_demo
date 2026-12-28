import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Photo } from "@/data/site";

export const wrap = "mx-auto w-full max-w-[1400px] px-4 sm:px-6 lg:px-10";

const base =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-bold transition-[transform,background-color,color,box-shadow] duration-200 hover:-translate-y-0.5 active:translate-y-0";

export const btn = {
  accent: `${base} bg-accent text-accent-foreground hover:shadow-lg hover:shadow-accent/40`,
  primary: `${base} bg-primary text-primary-foreground hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/25`,
  outline: `${base} border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground`,
  outlineLight: `${base} border-2 border-primary-foreground/50 text-primary-foreground hover:bg-primary-foreground hover:text-primary`,
} as const;

/** Shared tile shape and hover lift for bento layouts. */
export const tile = "rounded-[1.75rem] p-6 sm:p-8";
export const lift =
  "transition-[transform,box-shadow,background-color,color] duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/10";

export const textLink =
  "font-bold underline decoration-accent decoration-[3px] underline-offset-4 transition-colors hover:decoration-current";

export function Arrow({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-current transition-transform duration-300 group-hover:rotate-45",
        className,
      )}
    >
      <ArrowUpRight className="size-5" />
    </span>
  );
}

export function Eyebrow({
  children,
  light = false,
  onGold = false,
}: {
  children: ReactNode;
  light?: boolean;
  onGold?: boolean;
}) {
  return (
    <p
      className={cn(
        "inline-flex w-fit items-center gap-2 rounded-full border px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em]",
        light ? "border-primary-foreground/30 text-primary-foreground" : "border-primary/25 text-primary",
        onGold && "border-accent-foreground/30 text-accent-foreground",
      )}
    >
      <span aria-hidden="true" className={cn("size-2 rounded-full", onGold ? "bg-accent-foreground" : "bg-accent")} />
      {children}
    </p>
  );
}

export function ExternalLink({
  href,
  children,
  className,
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className ?? textLink}>
      {children}
      <span aria-hidden="true"> ↗</span>
      <span className="sr-only"> (official site, opens in a new tab)</span>
    </a>
  );
}

export function VerifiedTag({ children = "Verified from PHR sources" }: { children?: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full bg-primary px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.1em] text-primary-foreground">
      <Check aria-hidden="true" className="size-3.5 text-accent" />
      {children}
    </span>
  );
}

export function IllustrativeTag({ children = "Illustrative data — not PHR results" }: { children?: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full bg-accent px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.1em] text-accent-foreground">
      <span aria-hidden="true" className="size-1.5 rounded-full bg-accent-foreground" />
      {children}
    </span>
  );
}

export function Figure({
  photo,
  className,
  imgClassName,
  priority = false,
}: {
  photo: Photo;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
}) {
  return (
    <figure className={cn("group/fig relative overflow-hidden bg-secondary", className)}>
      <img
        src={photo.src}
        alt={photo.alt}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
        className={cn(
          "absolute inset-0 h-full w-full object-cover transition-transform duration-1000 ease-out group-hover/fig:scale-[1.04]",
          imgClassName,
        )}
      />
      <figcaption className="absolute bottom-3 left-3 max-w-[calc(100%-1.5rem)] rounded-2xl bg-foreground/80 px-3 py-1.5 text-[10px] leading-snug text-background backdrop-blur-sm">
        {photo.caption}
      </figcaption>
    </figure>
  );
}

const HERO_TONES = {
  forest: "bg-primary text-primary-foreground",
  gold: "bg-accent text-accent-foreground",
  sand: "bg-secondary text-foreground",
} as const;

export function PageHero({
  eyebrow,
  title,
  lede,
  tone = "forest",
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  lede: string;
  tone?: keyof typeof HERO_TONES;
  children?: ReactNode;
}) {
  return (
    <section className="px-3 pt-3 sm:px-4">
      <div
        className={cn(
          "relative isolate mx-auto flex max-w-[1400px] flex-col justify-end overflow-hidden rounded-[2rem] p-6 pt-20 sm:p-10 sm:pt-24 lg:min-h-[540px] lg:p-16",
          HERO_TONES[tone],
        )}
      >
        <span aria-hidden="true" className="absolute -right-24 -top-24 -z-10 size-[26rem] rounded-full border border-current opacity-15" />
        <span aria-hidden="true" className="absolute -right-8 -top-40 -z-10 size-[34rem] rounded-full border border-current opacity-10" />
        <Eyebrow light={tone === "forest"} onGold={tone === "gold"}>
          {eyebrow}
        </Eyebrow>
        <h1 className="display mt-6 text-[clamp(2.75rem,8vw,7.5rem)]">{title}</h1>
        <div className="mt-8 grid gap-6 lg:grid-cols-12 lg:items-end">
          <p className="text-lg font-medium leading-relaxed sm:text-xl lg:col-span-6">{lede}</p>
          {children ? <div className="lg:col-span-5 lg:col-start-8 lg:justify-self-end">{children}</div> : null}
        </div>
      </div>
    </section>
  );
}

/** Closing call to action: page-specific panel plus always-on Donate and Partner tiles. */
export function CtaBand({
  title,
  body,
  children,
}: {
  title: ReactNode;
  body: string;
  children: ReactNode;
}) {
  return (
    <section className={cn(wrap, "py-16 lg:py-24")}>
      <div className="grid gap-4 lg:grid-cols-12">
        <div className="reveal rounded-[2rem] bg-primary p-8 text-primary-foreground sm:p-12 lg:col-span-8 lg:p-16">
          <Eyebrow light>Take part</Eyebrow>
          <h2 className="display mt-6 text-[clamp(2.25rem,5.4vw,4.75rem)]">{title}</h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-primary-foreground/85">{body}</p>
          <div className="mt-8 flex flex-wrap gap-3">{children}</div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-4 lg:grid-cols-1">
          <Link
            to="/get-involved"
            hash="give"
            className={cn("group reveal flex min-h-44 flex-col justify-between bg-accent text-accent-foreground", tile, lift)}
          >
            <span className="flex items-start justify-between gap-4">
              <span className="text-xs font-bold uppercase tracking-[0.16em]">Give</span>
              <Arrow />
            </span>
            <span className="display text-4xl sm:text-5xl">Donate</span>
          </Link>
          <Link
            to="/get-involved"
            hash="partner"
            className={cn("group reveal flex min-h-44 flex-col justify-between bg-foreground text-background", tile, lift)}
          >
            <span className="flex items-start justify-between gap-4">
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-accent">Organizations</span>
              <Arrow />
            </span>
            <span className="display text-4xl sm:text-5xl">Partner with PHR</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

export function Segmented<T extends string | number>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: readonly { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
}) {
  return (
    <div role="group" aria-label={label} className="inline-flex flex-wrap gap-1.5 rounded-[1.6rem] bg-secondary p-1.5 text-foreground">
      {options.map((o) => {
        const active = o.value === value;
        return (
          <button
            key={String(o.value)}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(o.value)}
            className={cn(
              "min-h-11 rounded-full px-4 py-2 text-sm font-bold transition-colors duration-200",
              active ? "bg-primary text-primary-foreground shadow-md" : "hover:bg-background",
            )}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}

export type BarRow = { key: string; label: string; value: number; unit: string; muted: boolean };

/** Accessible bar chart for dark panels: every value is also printed as text. */
export function BarChart({ rows, caption, columns = 1 }: { rows: BarRow[]; caption: string; columns?: 1 | 2 | 3 }) {
  const max = Math.max(1, ...rows.map((r) => r.value));
  return (
    <figure>
      <ul className={cn("grid gap-x-10 gap-y-7", columns === 2 && "lg:grid-cols-2", columns === 3 && "md:grid-cols-3")}>
        {rows.map((r) => (
          <li key={r.key}>
            <div className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-4">
              <span className={cn("min-w-0 text-sm font-semibold", r.muted && "text-primary-foreground/80")}>{r.label}</span>
              <span className={cn("display text-3xl tabular-nums", r.muted ? "text-primary-foreground/80" : "text-accent")}>
                {r.value.toLocaleString("en-US")}
                <span className="ml-1.5 font-sans text-xs font-semibold tracking-normal text-primary-foreground/85">{r.unit}</span>
              </span>
            </div>
            <div aria-hidden="true" className="mt-2.5 h-3.5 overflow-hidden rounded-full bg-primary-foreground/12">
              <div
                className={cn(
                  "h-full rounded-full transition-[width] duration-700 ease-out",
                  r.muted ? "bg-primary-foreground/35" : "bg-accent",
                )}
                style={{ width: `${Math.max(3, (r.value / max) * 100)}%` }}
              />
            </div>
          </li>
        ))}
      </ul>
      <figcaption className="mt-8 text-xs leading-relaxed text-primary-foreground/75">{caption}</figcaption>
    </figure>
  );
}

/** Three-year mini column chart for metric tiles. */
export function MiniColumns({
  points,
  activeLabel,
}: {
  points: readonly { label: string; value: number }[];
  activeLabel: string;
}) {
  const max = Math.max(1, ...points.map((p) => p.value));
  return (
    <div aria-hidden="true" className="flex h-20 items-end gap-2">
      {points.map((p) => (
        <div key={p.label} className="flex h-full flex-1 flex-col justify-end gap-1.5">
          <div
            className={cn(
              "rounded-t-lg transition-[height,background-color] duration-500 ease-out",
              p.label === activeLabel ? "bg-accent" : "bg-primary/15",
            )}
            style={{ height: `${Math.max(8, (p.value / max) * 100)}%` }}
          />
          <span className={cn("text-center text-[10px] font-bold", p.label === activeLabel ? "text-foreground" : "text-muted-foreground")}>
            {p.label}
          </span>
        </div>
      ))}
    </div>
  );
}
