import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { LINKS, pageMeta } from "@/data/site";
import { btn, CtaBand, ExternalLink, Eyebrow, PageHero, Segmented, tile, wrap } from "@/components/site/bits";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/get-involved")({
  head: () => ({
    meta: pageMeta(
      "Get Involved",
      "Ways to support Park Heights Renaissance: giving, monthly donations, volunteering, sponsorship and partnerships. Donation flow is a demo.",
    ),
  }),
  component: GetInvolvedPage,
});

type Frequency = "once" | "monthly";
const AMOUNTS = [25, 50, 100, 250] as const;
const FREQ_OPTIONS: readonly { value: Frequency; label: string }[] = [
  { value: "once", label: "One-time" },
  { value: "monthly", label: "Monthly" },
];

function DonationDemo() {
  const [frequency, setFrequency] = useState<Frequency>("monthly");
  const [amount, setAmount] = useState<number>(50);
  const [confirmed, setConfirmed] = useState(false);

  const summary = `$${amount} ${frequency === "monthly" ? "every month" : "one time"}`;

  return (
    <div className="reveal relative isolate overflow-hidden rounded-[2rem] bg-primary p-6 text-primary-foreground shadow-2xl shadow-primary/20 sm:p-10 lg:p-12">
      <span aria-hidden="true" className="absolute -right-28 -top-28 -z-10 size-[24rem] rounded-full border border-primary-foreground/10" />
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="display text-3xl sm:text-4xl">Giving journey</h2>
        <span className="rounded-full bg-accent px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.1em] text-accent-foreground">
          Demo — no payment taken
        </span>
      </div>

      {confirmed ? (
        <div role="status" className="mt-10">
          <p className="display text-[clamp(2.25rem,5vw,4rem)] text-accent">You chose {summary}.</p>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-primary-foreground/90">
            This is where the demo ends. Nothing was charged and nothing was saved. On a live site, this step would
            hand you to PHR’s secure donation platform.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ExternalLink href={LINKS.donate} className={btn.accent}>
              Give on PHR’s official page
            </ExternalLink>
            <button type="button" className={btn.outlineLight} onClick={() => setConfirmed(false)}>
              Change my choice
            </button>
          </div>
        </div>
      ) : (
        <div className="mt-10 space-y-8">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-primary-foreground/80">1. How often</p>
            <Segmented label="Gift frequency" options={FREQ_OPTIONS} value={frequency} onChange={setFrequency} />
          </div>
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-primary-foreground/80">2. Amount</p>
            <div role="group" aria-label="Gift amount" className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {AMOUNTS.map((a) => (
                <button
                  key={a}
                  type="button"
                  aria-pressed={a === amount}
                  onClick={() => setAmount(a)}
                  className={cn(
                    "display rounded-[1.5rem] py-7 text-4xl transition-[transform,background-color,color] duration-200 hover:-translate-y-0.5",
                    a === amount
                      ? "bg-accent text-accent-foreground shadow-lg shadow-accent/30"
                      : "bg-primary-foreground/10 hover:bg-primary-foreground/20",
                  )}
                >
                  ${a}
                </button>
              ))}
            </div>
          </div>
          <div className="grid gap-5 rounded-[1.5rem] bg-primary-foreground/10 p-5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:p-6">
            <p className="min-w-0">
              <span className="block text-xs font-bold uppercase tracking-[0.16em] text-primary-foreground/75">Your gift</span>
              <span className="heading text-2xl sm:text-3xl">{summary}</span>
            </p>
            <button type="button" className={btn.accent} onClick={() => setConfirmed(true)}>
              Preview my gift
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

const WAYS = [
  {
    id: "volunteer",
    title: "Volunteer",
    body: "Join community cleanups, events and neighborhood projects.",
    intent: "A live site would open a short volunteer interest form here.",
  },
  {
    id: "sponsor",
    title: "Sponsor",
    body: "Back events and programs as a business or institutional sponsor.",
    intent: "A live site would open a sponsorship inquiry form here.",
  },
  {
    id: "partner",
    title: "Partner",
    body: "Bring your organization to the table alongside PHR’s cross-sector teams.",
    intent: "A live site would open a partnership inquiry form here.",
  },
] as const;

const WAY_TONES = {
  volunteer: { tile: "border border-border bg-card", button: btn.outline, panel: "bg-secondary" },
  sponsor: { tile: "bg-accent text-accent-foreground", button: btn.primary, panel: "bg-background/60" },
  partner: { tile: "bg-primary text-primary-foreground", button: btn.accent, panel: "bg-primary-foreground/10" },
} as const;

function WayCard({ way, index }: { way: (typeof WAYS)[number]; index: number }) {
  const [open, setOpen] = useState(false);
  const tone = WAY_TONES[way.id];
  return (
    <li id={way.id} className={cn("reveal flex scroll-mt-28 flex-col", tile, tone.tile)}>
      <span className="heading text-sm opacity-70">{String(index + 1).padStart(2, "0")} / 03</span>
      <h3 className="display mt-12 text-[clamp(2.5rem,4.4vw,4rem)]">{way.title}</h3>
      <p className="mt-4 text-lg leading-relaxed">{way.body}</p>
      <div className="mt-auto pt-8">
        <button type="button" aria-expanded={open} className={tone.button} onClick={() => setOpen((v) => !v)}>
          {open ? "Hide next step" : "I’m interested"}
        </button>
        {open ? (
          <div role="status" className={cn("mt-5 rounded-2xl p-5 text-sm leading-relaxed", tone.panel)}>
            <p>
              <span className="font-bold">Demo only.</span> {way.intent} This prototype collects no personal
              information.
            </p>
            <p className="mt-3">
              <ExternalLink href={LINKS.contact} className="font-bold underline decoration-2 underline-offset-4">
                Contact PHR on the official site
              </ExternalLink>
            </p>
          </div>
        ) : null}
      </div>
    </li>
  );
}

function GetInvolvedPage() {
  return (
    <>
      <PageHero
        tone="gold"
        eyebrow="Get Involved"
        title={
          <>
            Fuel the
            <br />
            Renaissance.
          </>
        }
        lede="Give once, give monthly, volunteer, sponsor or partner. Every pathway starts here."
      >
        <div className="flex flex-wrap gap-3">
          <a href="#give" className={btn.primary}>
            Start with a gift
          </a>
          <a href="#partner" className={cn(btn.outline, "border-accent-foreground text-accent-foreground hover:bg-accent-foreground hover:text-accent")}>
            Partner with PHR
          </a>
        </div>
      </PageHero>

      <section id="give" className={cn(wrap, "grid scroll-mt-28 gap-10 py-16 lg:grid-cols-12 lg:gap-14 lg:py-24")}>
        <div className="lg:col-span-5">
          <Eyebrow>Individual giving</Eyebrow>
          <h2 className="display mt-6 text-[clamp(2.25rem,4.2vw,3.75rem)] leading-[1.02] text-primary">
            Two steps to a gift. Monthly by default.
          </h2>
          <p className="mt-6 text-lg leading-relaxed">
            Recurring gifts give community work a steady footing. This concept puts the monthly option first and
            keeps the choice to two taps.
          </p>
          <div className={cn("mt-10 border-2 border-dashed border-primary/40", tile)}>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-muted-foreground">
              Official donation destination
            </p>
            <p className="mt-3 text-base leading-relaxed">
              Real donations to PHR are handled only on its Network for Good page, separate from this prototype.
            </p>
            <ExternalLink href={LINKS.donate} className={cn(btn.outline, "mt-5")}>
              Donate on Network for Good
            </ExternalLink>
          </div>
        </div>
        <div className="lg:col-span-7">
          <DonationDemo />
        </div>
      </section>

      <section className={cn(wrap, "pb-8")}>
        <Eyebrow>More ways to take part</Eyebrow>
        <h2 className="display mt-6 max-w-4xl text-[clamp(2.25rem,5vw,4.5rem)] text-primary">
          Time, sponsorship and partnership count too.
        </h2>
        <ul className="mt-10 grid gap-4 md:grid-cols-3">
          {WAYS.map((w, i) => (
            <WayCard key={w.id} way={w} index={i} />
          ))}
        </ul>
      </section>

      <CtaBand title={<>See where support goes.</>} body="Follow the six areas of collective impact, or find resources and events in the Community Hub.">
        <Link to="/impact" className={btn.accent}>
          Explore Our Impact
        </Link>
        <Link to="/community" className={btn.outlineLight}>
          Community Hub
        </Link>
      </CtaBand>
    </>
  );
}
