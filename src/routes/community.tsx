import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { LINKS, PHOTOS, RESOURCE_CATEGORIES, RESOURCES, SUMMIT, pageMeta, type ResourceCategory } from "@/data/site";
import { btn, CtaBand, ExternalLink, Eyebrow, Figure, lift, PageHero, Segmented, textLink, tile, wrap } from "@/components/site/bits";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/community")({
  head: () => ({
    meta: pageMeta(
      "Community Hub",
      "Find Park Heights resources by category — housing, education, employment and wellness — plus the Park Heights Impact Summit, January 28–29, 2027.",
    ),
  }),
  component: CommunityPage,
});

type Filter = ResourceCategory | "all";
const FILTERS: readonly { value: Filter; label: string }[] = [
  { value: "all", label: "All" },
  ...RESOURCE_CATEGORIES.map((c) => ({ value: c.id, label: c.label })),
];

function CommunityPage() {
  const [category, setCategory] = useState<Filter>("all");
  const [query, setQuery] = useState("");

  const q = query.trim().toLowerCase();
  const results = RESOURCES.filter(
    (r) =>
      (category === "all" || r.category === category) &&
      (q === "" || `${r.title} ${r.description} ${r.category}`.toLowerCase().includes(q)),
  );
  const labelFor = (id: ResourceCategory) => RESOURCE_CATEGORIES.find((c) => c.id === id)?.label ?? id;

  return (
    <>
      <PageHero
        tone="sand"
        eyebrow="Community Hub"
        title={
          <>
            Resources and events,
            <br />
            <span className="text-primary">in one place.</span>
          </>
        }
        lede="Search by need. Verified entries link to their source. Example entries are marked illustrative."
      >
        <a href="#events" className={btn.primary}>
          Jump to events
        </a>
      </PageHero>

      <section id="resources" className={cn(wrap, "scroll-mt-28 py-14 lg:py-20")}>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {RESOURCE_CATEGORIES.map((c) => {
            const active = category === c.id;
            return (
              <li key={c.id}>
                <button
                  type="button"
                  aria-pressed={active}
                  onClick={() => setCategory(active ? "all" : c.id)}
                  className={cn(
                    "flex h-full min-h-48 w-full flex-col justify-between text-left",
                    tile,
                    lift,
                    active ? "bg-primary text-primary-foreground" : "border border-border bg-card hover:border-primary",
                  )}
                >
                  <span className="flex items-start justify-between gap-4">
                    <span className={cn("display text-5xl", active ? "text-accent" : "text-primary")}>
                      {RESOURCES.filter((r) => r.category === c.id).length}
                    </span>
                    <span className="text-xs font-bold uppercase tracking-[0.14em] opacity-75">entries</span>
                  </span>
                  <span className="mt-8 block">
                    <span className="heading block text-2xl sm:text-3xl">{c.label}</span>
                    <span className="mt-1 block text-sm opacity-80">{c.blurb}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>

        <div className={cn("mt-4 grid gap-6 bg-secondary lg:grid-cols-12 lg:items-end", tile)}>
          <div className="lg:col-span-5">
            <label htmlFor="resource-search" className="text-xs font-bold uppercase tracking-[0.16em]">
              Search resources
            </label>
            <input
              id="resource-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Try “rental” or “training”"
              className="mt-2 block h-14 w-full rounded-full border-2 border-transparent bg-background px-6 text-base font-medium transition-colors placeholder:text-muted-foreground focus:border-primary"
            />
          </div>
          <div className="lg:col-span-7">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em]">Category</p>
            <div className="[&>div]:bg-background">
              <Segmented label="Resource category" options={FILTERS} value={category} onChange={setCategory} />
            </div>
          </div>
        </div>

        <p role="status" className="mt-8 text-sm font-semibold text-muted-foreground">
          Showing {results.length} of {RESOURCES.length} entries
        </p>

        {results.length === 0 ? (
          <div className={cn("mt-4 border border-border bg-card", tile)}>
            <p className="heading text-2xl">Nothing matches that search.</p>
            <button
              type="button"
              className={cn(textLink, "mt-3 text-sm")}
              onClick={() => {
                setQuery("");
                setCategory("all");
              }}
            >
              Clear search and filters
            </button>
          </div>
        ) : (
          <ul className="mt-4 space-y-3">
            {results.map((r) => (
              <li
                key={r.id}
                className="grid gap-4 rounded-[1.5rem] border border-border bg-card p-6 transition-colors duration-300 hover:border-primary lg:grid-cols-12 lg:items-center lg:gap-8 lg:px-8"
              >
                <p className="lg:col-span-2">
                  <span className="rounded-full bg-secondary px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em]">
                    {labelFor(r.category)}
                  </span>
                </p>
                <div className="lg:col-span-6">
                  <h3 className="heading text-xl leading-snug sm:text-2xl">{r.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{r.description}</p>
                </div>
                <div className="text-sm lg:col-span-4 lg:text-right">
                  {r.kind === "verified" && r.href ? (
                    <>
                      <ExternalLink href={r.href}>Open source</ExternalLink>
                      <p className="mt-1.5 text-xs text-muted-foreground">Verified link · {r.sourceLabel}</p>
                    </>
                  ) : (
                    <span className="inline-block rounded-full bg-accent/60 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.1em]">
                      Illustrative entry — not a real listing
                    </span>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section id="events" className="scroll-mt-24 px-3 sm:px-4">
        <div className="mx-auto grid max-w-[1400px] gap-3 overflow-hidden rounded-[2rem] bg-primary p-3 text-primary-foreground lg:grid-cols-12">
          <div className="p-5 sm:p-8 lg:col-span-7 lg:p-12">
            <div className="flex flex-wrap items-center gap-3">
              <Eyebrow light>Featured event</Eyebrow>
              <span className="inline-flex items-center rounded-full bg-primary-foreground/15 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.1em]">Verified from PHR’s summit page</span>
            </div>
            <p className="display mt-10 text-[clamp(3.5rem,9vw,8rem)] text-accent">
              {SUMMIT.shortDates}
              <span className="ml-3 text-3xl text-primary-foreground/80">{SUMMIT.year}</span>
            </p>
            <h2 className="display mt-6 text-4xl sm:text-5xl">{SUMMIT.title}</h2>
            <p className="mt-4 max-w-lg text-lg leading-relaxed text-primary-foreground/90">{SUMMIT.tagline}.</p>
            <dl className="mt-8 grid max-w-2xl gap-3 text-sm sm:grid-cols-2">
              {[
                ["When", `${SUMMIT.dates} · ${SUMMIT.time}`],
                ["Where", SUMMIT.venue],
              ].map(([t, d]) => (
                <div key={t} className="rounded-2xl bg-primary-foreground/10 p-5">
                  <dt className="text-xs font-bold uppercase tracking-[0.16em] text-accent">{t}</dt>
                  <dd className="mt-2 font-medium leading-relaxed">{d}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-8 flex flex-wrap gap-3">
              <ExternalLink href={SUMMIT.href} className={btn.accent}>
                Details and registration on PHR’s page
              </ExternalLink>
              <ExternalLink href={LINKS.events} className={btn.outlineLight}>
                All PHR events
              </ExternalLink>
            </div>
            <p className="mt-6 max-w-lg text-xs leading-relaxed text-primary-foreground/75">
              Event details from the official summit page. This prototype does not run the event or take
              registrations.
            </p>
          </div>
          <Figure photo={PHOTOS.announcement} className="h-[300px] rounded-[1.5rem] sm:h-[420px] lg:col-span-5 lg:h-auto" />
        </div>
      </section>

      <CtaBand title={<>Know a resource we should list?</>} body="Community knowledge keeps this hub useful. Get involved, or see how each area of work connects.">
        <Link to="/get-involved" className={btn.accent}>
          Get Involved
        </Link>
        <Link to="/impact" className={btn.outlineLight}>
          Explore Our Impact
        </Link>
      </CtaBand>
    </>
  );
}
