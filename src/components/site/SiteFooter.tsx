import { Link } from "@tanstack/react-router";
import { LINKS, NAV } from "@/data/site";
import { ExternalLink } from "./bits";

const light = "font-bold underline decoration-accent decoration-2 underline-offset-4 hover:text-accent";
const item = "transition-colors hover:text-accent";

export function SiteFooter() {
  return (
    <footer className="px-3 pb-3 sm:px-4">
      <div className="mx-auto max-w-[1400px] overflow-hidden rounded-[2rem] bg-foreground text-background">
        <div className="grid gap-12 p-8 sm:p-12 lg:grid-cols-12 lg:p-16">
          <div className="lg:col-span-6">
            <p className="max-w-md text-xl font-semibold leading-snug">
              Independent website redesign concept by Crashdevils. Not the official PHR website.
            </p>
            <p className="mt-5 text-sm">
              Reference: <ExternalLink href={LINKS.official} className={light}>boldnewheights.org</ExternalLink>
              {" · "}
              <ExternalLink href={LINKS.rfp} className={light}>Website RFP</ExternalLink>
            </p>
          </div>
          <nav aria-label="Footer" className="lg:col-span-3">
            <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-accent">Explore</h2>
            <ul className="mt-4 space-y-2.5 text-sm font-medium">
              {NAV.map((n) => (
                <li key={n.to}>
                  <Link to={n.to} className={item}>{n.label}</Link>
                </li>
              ))}
              <li><Link to="/get-involved" className={item}>Get Involved</Link></li>
            </ul>
          </nav>
          <div className="lg:col-span-3">
            <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-accent">Official PHR links</h2>
            <ul className="mt-4 space-y-2.5 text-sm font-medium">
              <li><ExternalLink href={LINKS.contact} className={item}>Contact PHR</ExternalLink></li>
              <li><ExternalLink href={LINKS.donate} className={item}>Donate (Network for Good)</ExternalLink></li>
              <li><ExternalLink href={LINKS.events} className={item}>Events calendar</ExternalLink></li>
            </ul>
          </div>
        </div>
        <svg aria-hidden="true" viewBox="0 0 330 100" className="block h-auto w-full max-w-4xl px-6 text-background/10 sm:px-10">
          <text x="0" y="92" className="display" fontSize="128" fill="currentColor">
            PHR
          </text>
        </svg>
        <div className="flex flex-col gap-4 border-t border-background/15 p-6 text-xs text-background/80 sm:px-12 lg:flex-row lg:items-center lg:justify-between lg:px-16">
          <p className="max-w-3xl leading-relaxed">
            Photographs are PHR’s own, taken from boldnewheights.org and shown only to preview this proposal.
            Verified facts link to their source; sample data is labeled illustrative wherever it appears.
          </p>
          <Link to="/admin-demo" className="shrink-0 font-bold underline underline-offset-4 hover:text-accent">
            Concept Admin
          </Link>
        </div>
      </div>
    </footer>
  );
}
