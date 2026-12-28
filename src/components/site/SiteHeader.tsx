import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { NAV } from "@/data/site";
import { btn, wrap } from "./bits";
import { cn } from "@/lib/utils";

export function ConceptBar() {
  return (
    <div className="bg-foreground text-background">
      <p className={cn(wrap, "flex flex-wrap items-center gap-x-3 gap-y-1 py-2 text-[11px] font-medium tracking-wide")}>
        <span className="rounded-full bg-accent px-2 py-0.5 font-extrabold uppercase tracking-[0.12em] text-accent-foreground">
          Concept preview
        </span>
        <span>Independent redesign proposal by Crashdevils — not the official PHR website.</span>
      </p>
    </div>
  );
}

const navLink =
  "rounded-full px-4 py-2.5 text-sm font-bold text-foreground transition-colors duration-200 hover:bg-secondary";
const navActive = { className: "bg-secondary text-primary" };

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 px-3 pt-3 sm:px-4">
      <div className="relative mx-auto flex h-16 max-w-[1400px] items-center justify-between gap-3 rounded-full border border-border/80 bg-background/85 pl-5 pr-2 shadow-lg shadow-primary/5 backdrop-blur-md sm:pl-7">
        <Link to="/" onClick={close} className="flex items-center gap-3" aria-label="PHR — Park Heights Renaissance concept, home">
          <span className="display flex items-center text-2xl text-primary">
            PHR
            <span aria-hidden="true" className="ml-1 size-2.5 rounded-full bg-accent" />
          </span>
          <span className="hidden text-[11px] font-bold uppercase tracking-[0.16em] text-muted-foreground xl:inline">
            Park Heights Renaissance
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {NAV.map((item) => (
            <Link key={item.to} to={item.to} activeOptions={{ exact: true }} className={navLink} activeProps={navActive}>
              {item.label}
            </Link>
          ))}
          <Link to="/get-involved" activeOptions={{ exact: true }} className={navLink} activeProps={navActive}>
            Get Involved
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <Link to="/get-involved" hash="give" onClick={close} className={cn(btn.accent, "min-h-11 px-5")}>
            Donate
          </Link>
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-full bg-primary text-primary-foreground lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>

        {open ? (
          <nav
            id="mobile-menu"
            aria-label="Mobile"
            className="absolute inset-x-0 top-full mt-2 rounded-[1.75rem] border border-border bg-background p-3 shadow-2xl shadow-primary/15 lg:hidden"
          >
            <ul>
              {NAV.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    onClick={close}
                    activeOptions={{ exact: true }}
                    className="heading block rounded-2xl px-4 py-3.5 text-2xl text-foreground hover:bg-secondary"
                    activeProps={{ className: "bg-secondary text-primary" }}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li className="pt-2">
                <Link to="/get-involved" onClick={close} className={cn(btn.primary, "w-full")}>
                  Get Involved
                </Link>
              </li>
            </ul>
          </nav>
        ) : null}
      </div>
    </header>
  );
}
