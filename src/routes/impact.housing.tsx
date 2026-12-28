import { createFileRoute, Link } from "@tanstack/react-router";
import { LINKS, PHOTOS, pageMeta } from "@/data/site";
import { Arrow, btn, CtaBand, ExternalLink, Eyebrow, Figure, lift, textLink, tile, VerifiedTag, wrap } from "@/components/site/bits";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/impact/housing")({
  head: () => ({
    meta: pageMeta(
      "Housing",
      "How Park Heights Renaissance approaches neighborhood development, housing opportunities and development partnerships.",
    ),
  }),
  component: HousingPage,
});

const PILLARS = [
  {
    title: "Neighborhood development",
    body: "PHR was established in 2007 to manage the housing, economic development and human services components of the Park Heights Master Plan, and to monitor how implementation is going.",
  },
  {
    title: "Housing opportunities",
    body: "Park Heights is an established community with a growing range of new homes. PHR points renters and buyers to current listings and affordable options.",
  },
  {
    title: "Development partnerships",
    body: "PHR works with residents and public and private partners, and acts as a bridge between residents, elected officials, investors and the City.",
  },
] as const;

const FOCUS = [
  { title: "Affordable rental homes", body: "Multi-family homes for renters across a range of household sizes." },
  { title: "Homeownership pathways", body: "Single-family homeownership alongside rental options." },
  { title: "Housing for older adults", body: "Homes designed so long-time residents can stay in the neighborhood." },
  { title: "Mixed-income development", body: "New development planned for households at different income levels." },
  { title: "Design standards", body: "A qualified developers pool and shared standards for quality." },
  { title: "Community benefit", body: "Development that leverages funding and puts community benefit first." },
] as const;

const FOCUS_TONES = [
  "bg-accent text-accent-foreground lg:col-span-2",
  "border border-border bg-card",
  "border border-border bg-card",
  "border border-border bg-card",
  "border border-border bg-card",
  "bg-primary text-primary-foreground lg:col-span-2",
] as const;

const housingLink =
  "group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 rounded-[1.5rem] border-2 border-primary p-6 transition-colors duration-300 hover:bg-primary hover:text-primary-foreground";

function HousingPage() {
  return (
    <>
      <section className="px-3 pt-3 sm:px-4">
        <div className="relative isolate mx-auto flex min-h-[600px] max-w-[1400px] flex-col justify-end overflow-hidden rounded-[2rem] bg-primary text-primary-foreground lg:min-h-[720px]">
          <img
            src={PHOTOS.aerial.src}
            alt={PHOTOS.aerial.alt}
            fetchPriority="high"
            decoding="async"
            className="hero-zoom absolute inset-0 -z-20 h-full w-full object-cover"
          />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-t from-primary via-primary/70 to-primary/10" />
          <p className="absolute right-3 top-3 max-w-[calc(100%-1.5rem)] rounded-2xl bg-foreground/75 px-3 py-1.5 text-[10px] leading-snug text-background backdrop-blur-sm sm:max-w-md">
            {PHOTOS.aerial.caption}
          </p>
          <div className="p-6 pt-24 sm:p-10 sm:pt-24 lg:p-14">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary-foreground/85">
              <Link to="/impact" className="underline decoration-accent decoration-2 underline-offset-4 hover:text-accent">
                Our Impact
              </Link>{" "}
              / Housing
            </p>
            <h1 className="display mt-6 text-[clamp(3rem,9vw,8.5rem)]">
              Housing is a
              <br />
              <span className="text-accent">human right.</span>
            </h1>
            <div className="mt-8 grid gap-6 lg:grid-cols-12 lg:items-end">
              <p className="text-lg font-medium leading-relaxed text-primary-foreground/95 lg:col-span-6">
                PHR works with residents and public and private partners to facilitate successful, sustainable
                housing for renters and homeowners alike.
              </p>
              <div className="flex flex-wrap gap-3 lg:col-span-6 lg:justify-end">
                <a href="#opportunities" className={btn.accent}>
                  Find housing
                </a>
                <Link to="/community" className={btn.outlineLight}>
                  Community Hub
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={cn(wrap, "grid gap-4 py-16 lg:grid-cols-12 lg:py-28")}>
        <div className={cn("reveal bg-secondary lg:sticky lg:top-28 lg:col-span-5 lg:self-start lg:p-12", tile)}>
          <Eyebrow>The Master Plan area</Eyebrow>
          <p className="heading mt-8 text-[clamp(1.6rem,2.8vw,2.5rem)] leading-[1.12]">
            At <span className="rounded-xl bg-accent px-2 text-accent-foreground">1,500 acres</span>, PHR describes the
            Park Heights Master Plan area as the largest redevelopment effort in Maryland’s history.
          </p>
          <p className="mt-6 text-base leading-relaxed text-muted-foreground">
            Its boundaries: Northern Parkway to the north, Greenspring Avenue to the east, Wabash Avenue to the west
            and Druid Park Drive to the south.
          </p>
          <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-muted-foreground">
            <VerifiedTag />
            <span>
              Source: <ExternalLink href={LINKS.housing}>PHR Housing Development</ExternalLink>
            </span>
          </p>
        </div>
        <ol className="space-y-4 lg:col-span-7">
          {PILLARS.map((p, i) => (
            <li key={p.title} className={cn("reveal grid gap-4 border border-border bg-card sm:grid-cols-[5rem_minmax(0,1fr)] lg:p-10", tile)}>
              <span className="inline-flex size-14 shrink-0 items-center justify-center rounded-full bg-accent text-xl text-accent-foreground heading">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h2 className="heading text-2xl text-primary sm:text-3xl">{p.title}</h2>
                <p className="mt-3 text-base leading-relaxed">{p.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className={cn(wrap, "pb-16 lg:pb-28")}>
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Eyebrow>Focus areas</Eyebrow>
            <h2 className="display mt-6 text-[clamp(2.25rem,5vw,4.5rem)] text-primary">What housing work covers.</h2>
          </div>
          <p className="text-base leading-relaxed text-muted-foreground lg:col-span-4">
            These are themes, not a list of completed projects. For current projects, see PHR’s own page.
          </p>
        </div>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {FOCUS.map((f, i) => (
            <li key={f.title} className={cn("reveal flex min-h-56 flex-col justify-between gap-10", tile, lift, FOCUS_TONES[i])}>
              <span className="heading text-sm opacity-70">
                {String(i + 1).padStart(2, "0")}
                <span className="sr-only"> of {FOCUS.length}</span>
              </span>
              <div>
                <h3 className="heading text-2xl leading-tight sm:text-3xl">{f.title}</h3>
                <p className="mt-3 max-w-md text-sm leading-relaxed opacity-85">{f.body}</p>
              </div>
            </li>
          ))}
        </ul>
        <ExternalLink href={LINKS.housing} className={cn(textLink, "mt-6 inline-block text-sm")}>
          See PHR’s housing development projects
        </ExternalLink>
      </section>

      <section id="opportunities" className={cn(wrap, "grid gap-8 pb-8 lg:grid-cols-12 lg:items-center lg:gap-14")}>
        <Figure photo={PHOTOS.groundbreaking} className="reveal h-[320px] rounded-[2rem] sm:h-[440px] lg:col-span-6 lg:h-[600px]" />
        <div className="lg:col-span-6">
          <Eyebrow>Housing opportunities</Eyebrow>
          <h2 className="display mt-6 text-[clamp(2.25rem,4vw,3.75rem)] leading-[1.02] text-primary">
            Looking to rent or buy in Park Heights?
          </h2>
          <p className="mt-6 max-w-md text-base leading-relaxed">
            PHR links to two outside search tools for the 21215 area. They open on their own sites.
          </p>
          <ul className="mt-8 space-y-3">
            <li>
              <a href={LINKS.rentals} target="_blank" rel="noopener noreferrer" className={housingLink}>
                <span>
                  <span className="heading block text-2xl">Find available rental housing</span>
                  <span className="block text-sm opacity-75">MyHousingSearch</span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </span>
                <Arrow />
              </a>
            </li>
            <li>
              <a href={LINKS.homesForSale} target="_blank" rel="noopener noreferrer" className={housingLink}>
                <span>
                  <span className="heading block text-2xl">Find homes for sale</span>
                  <span className="block text-sm opacity-75">Redfin</span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </span>
                <Arrow />
              </a>
            </li>
          </ul>
        </div>
      </section>

      <CtaBand title={<>Help make room for everyone.</>} body="Find housing resources in the Community Hub, or support the work as a donor, volunteer or partner.">
        <Link to="/community" className={btn.accent}>
          Community Hub
        </Link>
        <Link to="/get-involved" className={btn.outlineLight}>
          Get Involved
        </Link>
      </CtaBand>
    </>
  );
}
