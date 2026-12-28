import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { IMPACT_AREAS, LINKS, SAMPLE_METRICS, YEARS, pageMeta, type AreaId, type Year } from "@/data/site";
import {
  Arrow,
  BarChart,
  btn,
  CtaBand,
  ExternalLink,
  Eyebrow,
  IllustrativeTag,
  MiniColumns,
  PageHero,
  Segmented,
  textLink,
  tile,
  VerifiedTag,
  wrap,
  type BarRow,
} from "@/components/site/bits";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/impact/")({
  head: () => ({
    meta: pageMeta(
      "Our Impact",
      "A concept for PHR’s impact dashboard: six areas of collective impact with year and focus-area filters. Chart values are illustrative.",
    ),
  }),
  component: ImpactPage,
});

type AreaFilter = AreaId | "all";

const AREA_OPTIONS: readonly { value: AreaFilter; label: string }[] = [
  { value: "all", label: "All areas" },
  ...IMPACT_AREAS.map((a) => ({ value: a.id, label: a.name })),
];
const YEAR_OPTIONS = YEARS.map((y) => ({ value: y, label: String(y) }));

function areaName(id: AreaId) {
  return IMPACT_AREAS.find((a) => a.id === id)?.name ?? id;
}

const DATA_NOTES = [
  ["Year", "Each measure is stored per reporting year, so visitors can compare like with like."],
  ["Source", "A short source line names who reported the figure and when."],
  ["Staff-managed", "PHR staff update values by hand or CSV upload — no developer needed."],
] as const;

function ImpactPage() {
  const [year, setYear] = useState<Year>(2026);
  const [area, setArea] = useState<AreaFilter>("all");

  const metrics = area === "all" ? SAMPLE_METRICS : SAMPLE_METRICS.filter((m) => m.areaId === area);

  // All areas: one headline indicator per area for the chosen year.
  // One area: each indicator across all years, with the chosen year emphasised.
  const rows: BarRow[] =
    area === "all"
      ? IMPACT_AREAS.flatMap((a) => {
          const m = SAMPLE_METRICS.find((x) => x.areaId === a.id);
          return m
            ? [{ key: m.id, label: `${a.name} — ${m.label.toLowerCase()}`, value: m.values[year], unit: m.unit, muted: false }]
            : [];
        })
      : metrics.flatMap((m) =>
          YEARS.map((y) => ({
            key: `${m.id}-${y}`,
            label: `${m.label}, ${y}`,
            value: m.values[y],
            unit: m.unit,
            muted: y !== year,
          })),
        );

  const prevYear = YEARS[YEARS.indexOf(year) - 1];

  return (
    <>
      <PageHero
        eyebrow="Our Impact"
        title={
          <>
            Progress you can
            <br />
            <span className="text-accent">read at a glance.</span>
          </>
        }
        lede="Six areas of collective impact, one place to follow them. This page shows how PHR could publish outcomes by year and focus area."
      >
        <IllustrativeTag>Layout concept — no PHR results shown</IllustrativeTag>
      </PageHero>

      <section className={cn(wrap, "py-14 lg:py-20")} aria-labelledby="dash-title">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-4">
            <Eyebrow>Dashboard</Eyebrow>
            <h2 id="dash-title" className="display mt-5 text-[clamp(2.25rem,4vw,3.5rem)] text-primary">
              Impact dashboard
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              Choose a year and a focus area. The chart and cards update together.
            </p>
            <ul className="mt-6 space-y-3 text-sm leading-snug">
              <li className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                <VerifiedTag>Verified</VerifiedTag>
                <span>The six areas and their team names, from PHR’s site.</span>
              </li>
              <li className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                <IllustrativeTag>Illustrative</IllustrativeTag>
                <span>Every number, chart and metric card on this page.</span>
              </li>
            </ul>
          </div>
          <div className="space-y-5 lg:col-span-8">
            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em]">Year</p>
              <Segmented label="Year" options={YEAR_OPTIONS} value={year} onChange={setYear} />
            </div>
            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em]">Focus area</p>
              <Segmented label="Focus area" options={AREA_OPTIONS} value={area} onChange={setArea} />
            </div>
          </div>
        </div>

        <div className="mt-10" aria-live="polite">
          <div className="relative isolate overflow-hidden rounded-[2rem] bg-primary p-6 text-primary-foreground sm:p-10 lg:p-14">
            <span aria-hidden="true" className="absolute -right-32 -top-32 -z-10 size-[30rem] rounded-full border border-primary-foreground/10" />
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h3 className="display text-3xl sm:text-4xl">
                {area === "all" ? `Headline indicators, ${year}` : `${areaName(area)}, 2024–2026`}
              </h3>
              <IllustrativeTag />
            </div>
            <div className="mt-10">
              <BarChart
                columns={area === "all" ? 2 : 3}
                rows={rows}
                caption={
                  area === "all"
                    ? "Each bar is one sample indicator per area. Indicators use different units and are not directly comparable. Sample values only."
                    : `Gold bars show ${year}. Lighter bars show other years for context. Sample values only.`
                }
              />
            </div>
          </div>

          <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {metrics.map((m) => {
              const value = m.values[year];
              const prev = prevYear === undefined ? undefined : m.values[prevYear];
              return (
                <li key={m.id} className={cn("flex flex-col border border-border bg-card", tile)}>
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
                    {areaName(m.areaId)}
                  </p>
                  <div className="mt-5 grid grid-cols-[minmax(0,1fr)_6.5rem] items-end gap-4">
                    <p className="display text-6xl tabular-nums text-primary">{value}</p>
                    <MiniColumns points={YEARS.map((y) => ({ label: String(y), value: m.values[y] }))} activeLabel={String(year)} />
                  </div>
                  <p className="mt-3 text-base font-bold leading-snug">{m.label}</p>
                  <dl className="mt-5 space-y-1.5 border-t border-border pt-4 text-xs text-muted-foreground">
                    <div className="flex gap-2">
                      <dt className="font-bold text-foreground">Year</dt>
                      <dd>{year}</dd>
                    </div>
                    <div className="flex gap-2">
                      <dt className="font-bold text-foreground">Change</dt>
                      <dd>
                        {prev === undefined
                          ? "First year shown"
                          : `${value - prev >= 0 ? "+" : ""}${value - prev} ${m.unit} vs ${prevYear}`}
                      </dd>
                    </div>
                    <div className="flex gap-2">
                      <dt className="font-bold text-foreground">Source</dt>
                      <dd>{m.source}</dd>
                    </div>
                  </dl>
                  <p className="mt-auto pt-4 text-[11px] font-bold uppercase tracking-[0.1em] text-foreground">
                    <span className="rounded-full bg-accent/60 px-2.5 py-1">Illustrative — not a PHR result</span>
                  </p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className={cn(wrap, "py-10 lg:py-16")}>
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Eyebrow>The six areas</Eyebrow>
            <h2 className="display mt-6 text-[clamp(2.25rem,5vw,4.5rem)] text-primary">
              Six teams, working from the same plan.
            </h2>
          </div>
        </div>
        <ol className="mt-10 space-y-3">
          {IMPACT_AREAS.map((a, i) => (
            <li
              key={a.id}
              className="reveal grid gap-4 rounded-[1.75rem] border border-border bg-card p-6 transition-colors duration-300 hover:border-primary sm:p-8 lg:grid-cols-12 lg:items-center lg:gap-8"
            >
              <span className="lg:col-span-1"><span className="inline-flex size-14 shrink-0 items-center justify-center rounded-full bg-accent text-xl text-accent-foreground heading">{String(i + 1).padStart(2, "0")}</span></span>
              <div className="lg:col-span-4">
                <h3 className="heading text-2xl leading-tight">{a.name}</h3>
                <p className="mt-1 text-xs font-bold uppercase tracking-[0.12em] text-muted-foreground">{a.team}</p>
              </div>
              <p className="text-base leading-relaxed lg:col-span-5">{a.summary}</p>
              <div className="lg:col-span-2 lg:text-right">
                {a.id === "housing" ? (
                  <Link to="/impact/housing" className={cn(textLink, "text-sm")}>
                    Housing in depth
                  </Link>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setArea(a.id);
                      document.getElementById("dash-title")?.scrollIntoView();
                    }}
                    className={cn(textLink, "text-sm")}
                  >
                    Show in dashboard
                  </button>
                )}
              </div>
            </li>
          ))}
        </ol>
        <p className="mt-4 text-xs text-muted-foreground">
          Area descriptions summarised from PHR’s <ExternalLink href={LINKS.collectiveImpact}>Collective Impact</ExternalLink> page.
        </p>
      </section>

      <section className={cn(wrap, "py-10 lg:py-16")}>
        <div className="grid gap-4 lg:grid-cols-12">
          <div className={cn("reveal bg-secondary lg:col-span-5 lg:p-12", tile)}>
            <Eyebrow>How the data would work</Eyebrow>
            <h2 className="display mt-6 text-[clamp(2rem,3.4vw,3rem)] leading-[1.02] text-primary">
              Every number carries its year and its source.
            </h2>
            <Link to="/admin-demo" className={cn("group mt-10", btn.primary)}>
              Try the Impact Data Manager demo
            </Link>
          </div>
          <ul className="grid gap-4 sm:grid-cols-3 lg:col-span-7">
            {DATA_NOTES.map(([t, d], i) => (
              <li key={t} className={cn("reveal flex flex-col justify-between gap-10 border border-border bg-card", tile)}>
                <span className="inline-flex size-14 shrink-0 items-center justify-center rounded-full bg-accent text-xl text-accent-foreground heading">{String(i + 1).padStart(2, "0")}</span>
                <span>
                  <span className="heading block text-xl">{t}</span>
                  <span className="mt-2 block text-sm leading-relaxed text-muted-foreground">{d}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand title={<>Be part of the next chapter.</>} body="Impact in Park Heights is collective. Add your time, your support or your organization.">
        <Link to="/get-involved" className={btn.accent}>
          Get Involved
        </Link>
        <Link to="/impact/housing" className={btn.outlineLight}>
          Explore housing
        </Link>
      </CtaBand>
    </>
  );
}
