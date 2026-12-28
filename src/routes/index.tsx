import { createFileRoute, Link } from "@tanstack/react-router";
import { IMPACT_AREAS, LINKS, NEWS, PHOTOS, RESOURCE_CATEGORIES, SUMMIT, pageMeta } from "@/data/site";
import { Arrow, btn, CtaBand, ExternalLink, Eyebrow, Figure, lift, textLink, tile, VerifiedTag, wrap } from "@/components/site/bits";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: pageMeta(
      "Building a stronger Park Heights, together",
      "A redesign concept for Park Heights Renaissance: six areas of collective impact, housing, community resources and ways to get involved.",
    ),
  }),
  component: Home,
});

function Home() {
  return (
    <>
      {/* Immersive hero */}
      <section className="px-3 pt-3 sm:px-4">
        <div className="relative isolate mx-auto flex min-h-[640px] max-w-[1400px] flex-col justify-end overflow-hidden rounded-[2rem] bg-primary text-primary-foreground lg:min-h-[min(calc(100svh_-_8.5rem),860px)]">
          <img
            src={PHOTOS.community.src}
            alt={PHOTOS.community.alt}
            fetchPriority="high"
            decoding="async"
            className="hero-zoom absolute inset-0 -z-20 h-full w-full object-cover object-[50%_62%]"
          />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-t from-primary via-primary/75 to-primary/20" />
          <p className="absolute right-3 top-3 max-w-[calc(100%-1.5rem)] rounded-2xl bg-foreground/75 px-3 py-1.5 text-[10px] leading-snug text-background backdrop-blur-sm sm:max-w-md">
            {PHOTOS.community.caption}
          </p>
          <div className="p-6 pt-24 sm:p-10 sm:pt-24 lg:p-14">
            <Eyebrow light>Park Heights · Baltimore, Maryland</Eyebrow>
            <h1 className="display mt-6 text-[clamp(2.9rem,7.6vw,7.5rem)]">
              Building a stronger
              <br />
              <span className="text-accent">Park Heights,</span> together.
            </h1>
            <div className="mt-8 grid gap-6 lg:grid-cols-12 lg:items-end">
              <p className="text-lg font-medium leading-relaxed text-primary-foreground/95 lg:col-span-5">
                Park Heights Renaissance convenes residents, partners and institutions to align resources and
                revitalize Park Heights — guided by the community’s own Master Plan.
              </p>
              <div className="flex flex-wrap gap-3 lg:col-span-4">
                <Link to="/impact" className={btn.accent}>
                  Explore Our Impact
                </Link>
                <Link to="/get-involved" className={btn.outlineLight}>
                  Get Involved
                </Link>
              </div>
              <Link
                to="/community"
                hash="events"
                className="group flex items-center justify-between gap-4 rounded-[1.5rem] border border-primary-foreground/25 bg-primary-foreground/10 p-5 backdrop-blur-md transition-colors duration-300 hover:bg-primary-foreground/20 lg:col-span-3"
              >
                <span>
                  <span className="block text-[11px] font-bold uppercase tracking-[0.16em] text-accent">Next up</span>
                  <span className="heading mt-1 block text-lg leading-tight">{SUMMIT.title}</span>
                  <span className="block text-sm text-primary-foreground/85">
                    {SUMMIT.shortDates}, {SUMMIT.year}
                  </span>
                </span>
                <Arrow />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Role + verified facts — bento */}
      <section className={cn(wrap, "py-16 lg:py-28")}>
        <div className="grid gap-4 lg:grid-cols-12">
          <div className={cn("reveal border border-border bg-card lg:col-span-7 lg:row-span-2 lg:p-14", tile)}>
            <Eyebrow>The community quarterback</Eyebrow>
            <p className="heading mt-8 text-[clamp(1.6rem,3.1vw,2.9rem)] leading-[1.12] text-foreground">
              PHR brings residents, community organizations, businesses, institutions and government to the same
              table — turning the priorities in the Park Heights Master Plan into{" "}
              <span className="rounded-xl bg-accent px-2 text-accent-foreground">coordinated action</span>.
            </p>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground">
              Community voice leads the way. Partnership helps make it possible.
            </p>
          </div>
          <div className={cn("reveal flex flex-col justify-between gap-8 bg-accent text-accent-foreground lg:col-span-5", tile)}>
            <p className="text-xs font-bold uppercase tracking-[0.16em]">Established</p>
            <p>
              <span className="display block text-[clamp(4.5rem,10vw,9rem)]">2007</span>
              <span className="mt-2 block max-w-xs text-sm font-semibold">
                Year PHR was established as a community development corporation
              </span>
            </p>
          </div>
          <div className={cn("reveal flex flex-col justify-between gap-6 bg-primary text-primary-foreground lg:col-span-3", tile)}>
            <span className="display text-[clamp(3.5rem,6vw,5.5rem)] text-accent">1,500</span>
            <span className="text-sm font-semibold">Acres in the Park Heights Master Plan area</span>
          </div>
          <div className={cn("reveal flex flex-col justify-between gap-6 bg-secondary lg:col-span-2", tile)}>
            <span className="display text-[clamp(3.5rem,6vw,5.5rem)] text-primary">6</span>
            <span className="text-sm font-semibold">Cross-sector teams, one collective impact model</span>
          </div>
        </div>
        <p className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-muted-foreground">
          <VerifiedTag />
          <span>
            These three figures come from PHR’s <ExternalLink href={LINKS.housing}>housing</ExternalLink> and{" "}
            <ExternalLink href={LINKS.collectiveImpact}>collective impact</ExternalLink> pages.
          </span>
        </p>
      </section>

      {/* Six areas — bento */}
      <section className={cn(wrap, "pb-16 lg:pb-28")}>
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Eyebrow>Collective impact</Eyebrow>
            <h2 className="display mt-6 text-[clamp(2.5rem,6.4vw,6rem)] text-primary">
              Six areas.
              <br />
              One shared plan.
            </h2>
          </div>
          <p className="text-lg leading-relaxed lg:col-span-4">
            Each area is led by a cross-sector team. They are interconnected by design: progress in one supports the
            others.
          </p>
        </div>
        <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {IMPACT_AREAS.map((area, i) => (
            <li key={area.id} className={cn("reveal", (i === 0 || i === 5) && "lg:col-span-2")}>
              <Link
                to={area.id === "housing" ? "/impact/housing" : "/impact"}
                className={cn(
                  "group flex h-full min-h-64 flex-col justify-between border border-border bg-card hover:border-primary hover:bg-primary hover:text-primary-foreground",
                  tile,
                  lift,
                )}
              >
                <span className="flex items-start justify-between gap-4">
                  <span className="heading text-sm text-muted-foreground transition-colors group-hover:text-accent">
                    {String(i + 1).padStart(2, "0")} / 06
                  </span>
                  <Arrow />
                </span>
                <span className="mt-10 block">
                  <span className="heading block text-2xl leading-tight sm:text-3xl">{area.name}</span>
                  <span className="mt-3 block max-w-md text-sm leading-relaxed text-muted-foreground transition-colors group-hover:text-primary-foreground/85">
                    {area.summary}
                  </span>
                  <span className="mt-5 block text-xs font-bold uppercase tracking-[0.14em]">
                    {area.id === "housing" ? "Housing in depth" : "See this area"}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ol>
        <p className="mt-4 text-xs text-muted-foreground">
          Six areas verified from PHR’s <ExternalLink href={LINKS.collectiveImpact}>Collective Impact</ExternalLink> page.
        </p>
      </section>

      {/* Housing story — asymmetric overlap */}
      <section className={cn(wrap, "pb-16 lg:pb-28")}>
        <div className="grid lg:grid-cols-12 lg:items-end">
          <Figure
            photo={PHOTOS.groundbreaking}
            className="reveal h-[320px] rounded-[2rem] sm:h-[460px] lg:col-span-9 lg:col-start-1 lg:row-start-1 lg:h-[660px]"
          />
          <div className="reveal relative z-10 -mt-10 mx-3 rounded-[2rem] bg-background p-8 shadow-2xl shadow-primary/15 sm:mx-8 sm:p-10 lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:mx-0 lg:mb-12 lg:mt-0 lg:p-12">
            <Eyebrow>Housing</Eyebrow>
            <h2 className="display mt-6 text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.02] text-primary">
              A community where people want to live, work, play and stay.
            </h2>
            <p className="mt-6 text-base leading-relaxed">
              PHR works with residents and public and private partners to facilitate housing for renters and
              homeowners alike.
            </p>
            <Link to="/impact/housing" className={cn(btn.primary, "mt-8")}>
              Read the housing story
            </Link>
          </div>
        </div>
      </section>

      {/* Event + resources */}
      <section className={cn(wrap, "grid gap-4 pb-16 lg:grid-cols-12 lg:pb-28")}>
        <article className={cn("reveal relative isolate overflow-hidden bg-primary text-primary-foreground lg:col-span-7 lg:p-14", tile)}>
          <span aria-hidden="true" className="absolute -bottom-40 -right-28 -z-10 size-[28rem] rounded-full border border-primary-foreground/15" />
          <Eyebrow light>Featured event</Eyebrow>
          <p className="display mt-10 text-[clamp(3.5rem,9vw,8rem)] text-accent">
            {SUMMIT.shortDates}
            <span className="ml-3 text-3xl text-primary-foreground/80">{SUMMIT.year}</span>
          </p>
          <h2 className="heading mt-6 text-3xl leading-tight sm:text-4xl">{SUMMIT.title}</h2>
          <p className="mt-3 max-w-lg text-base leading-relaxed text-primary-foreground/85">{SUMMIT.tagline}.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/community" hash="events" className={btn.accent}>
              Event details
            </Link>
            <ExternalLink href={SUMMIT.href} className={btn.outlineLight}>
              Official summit page
            </ExternalLink>
          </div>
        </article>
        <div className={cn("reveal bg-secondary lg:col-span-5 lg:p-12", tile)}>
          <Eyebrow>Community Hub</Eyebrow>
          <h2 className="display mt-6 text-[clamp(2rem,3.4vw,3rem)] leading-[1.02] text-primary">
            Find what you need, close to home.
          </h2>
          <ul className="mt-8 space-y-2">
            {RESOURCE_CATEGORIES.map((c) => (
              <li key={c.id}>
                <Link
                  to="/community"
                  hash="resources"
                  className="group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 rounded-2xl bg-background px-5 py-4 transition-colors duration-200 hover:bg-primary hover:text-primary-foreground"
                >
                  <span className="min-w-0">
                    <span className="heading block text-xl">{c.label}</span>
                    <span className="block text-sm opacity-75">{c.blurb}</span>
                  </span>
                  <Arrow className="size-9" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Stories — verified headlines only */}
      <section className={cn(wrap, "grid gap-10 pb-8 lg:grid-cols-12 lg:gap-12")}>
        <div className="lg:col-span-4">
          <Eyebrow>Community stories</Eyebrow>
          <h2 className="display mt-6 text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.02] text-primary">
            Told by Park Heights, not about it.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground">
            These are real headlines from PHR’s news feed. Each opens on the official site.
          </p>
          <ExternalLink href={LINKS.news} className={cn(textLink, "mt-6 inline-block text-sm")}>
            All PHR news
          </ExternalLink>
          <Figure photo={PHOTOS.mural} className="reveal mt-10 h-[260px] rounded-[1.75rem] sm:h-[320px] lg:h-[340px]" imgClassName="object-[42%_50%]" />
        </div>
        <ul className="space-y-4 lg:col-span-8">
          {NEWS.map((n) => (
            <li key={n.href} className="reveal">
              <a
                href={n.href}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-6 border border-border bg-card hover:border-primary hover:bg-primary hover:text-primary-foreground lg:p-10",
                  tile,
                  lift,
                )}
              >
                <span className="min-w-0">
                  <span className="block text-xs font-bold uppercase tracking-[0.14em] opacity-70">
                    {n.date} · {n.tag}
                  </span>
                  <span className="heading mt-3 block text-2xl leading-tight sm:text-3xl">{n.title}</span>
                  <span className="sr-only"> (official site, opens in a new tab)</span>
                </span>
                <Arrow />
              </a>
            </li>
          ))}
        </ul>
      </section>

      <CtaBand
        title={
          <>
            You live here.
            <br />
            You know what you want to see.
          </>
        }
        body="Give, volunteer, sponsor or partner. There is a place for you in the work."
      >
        <Link to="/get-involved" className={btn.accent}>
          Get Involved
        </Link>
        <Link to="/community" className={btn.outlineLight}>
          Visit the Community Hub
        </Link>
      </CtaBand>
    </>
  );
}
