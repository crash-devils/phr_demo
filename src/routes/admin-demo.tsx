import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { IMPACT_AREAS, SAMPLE_METRICS, YEARS, pageMeta, type AreaId, type Metric, type Year } from "@/data/site";
import { BarChart, btn, Eyebrow, IllustrativeTag, Segmented, textLink, tile, wrap } from "@/components/site/bits";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/admin-demo")({
  head: () => ({
    meta: pageMeta(
      "Concept Admin — Impact Data Manager",
      "Local-only demo of how PHR staff could update impact measures. All values are samples and nothing is saved.",
    ),
  }),
  component: AdminDemo,
});

const AREA_OPTIONS = IMPACT_AREAS.map((a) => ({ value: a.id, label: a.name }));
const YEAR_OPTIONS = YEARS.map((y) => ({ value: y, label: String(y) }));
const seed = (): Metric[] => SAMPLE_METRICS.map((m) => ({ ...m, values: { ...m.values } }));
const isYear = (n: number): n is Year => (YEARS as readonly number[]).includes(n);

function toCsv(metrics: Metric[]) {
  const lines = ["metric_id,area,label,year,value"];
  for (const m of metrics) for (const y of YEARS) lines.push(`${m.id},${m.areaId},${m.label},${y},${m.values[y]}`);
  return lines.join("\n");
}

function AdminDemo() {
  const [metrics, setMetrics] = useState<Metric[]>(seed);
  const [year, setYear] = useState<Year>(2026);
  const [area, setArea] = useState<AreaId>("housing");
  const [status, setStatus] = useState("No file loaded. Edits stay in this browser tab only.");

  const visible = metrics.filter((m) => m.areaId === area);
  const csv = useMemo(() => toCsv(metrics), [metrics]);

  const setValue = (id: string, y: Year, value: number) =>
    setMetrics((ms) => ms.map((m) => (m.id === id ? { ...m, values: { ...m.values, [y]: value } } : m)));

  async function onFile(file: File | undefined) {
    if (!file) return;
    const text = await file.text();
    let applied = 0;
    let next = metrics;
    for (const line of text.split(/\r?\n/).slice(1)) {
      const cols = line.split(",");
      const id = cols[0]?.trim();
      const y = Number(cols[3]);
      const v = Number(cols[4]);
      if (!id || !isYear(y) || !Number.isFinite(v) || v < 0 || cols[4]?.trim() === "") continue;
      if (!next.some((m) => m.id === id)) continue;
      next = next.map((m) => (m.id === id ? { ...m, values: { ...m.values, [y]: Math.round(v) } } : m));
      applied += 1;
    }
    setMetrics(next);
    setStatus(
      applied > 0
        ? `Applied ${applied} ${applied === 1 ? "row" : "rows"} from “${file.name}” in this tab. Nothing was uploaded.`
        : `No matching rows found in “${file.name}”. Expected columns: metric_id, area, label, year, value.`,
    );
  }

  return (
    <div className={cn(wrap, "py-8 lg:py-12")}>
      <div className={cn("grid gap-6 bg-secondary lg:grid-cols-12 lg:items-end lg:p-14", tile)}>
        <div className="lg:col-span-8">
          <Eyebrow>Concept Admin · internal demo</Eyebrow>
          <h1 className="display mt-6 text-[clamp(2.5rem,6vw,5rem)] text-primary">Impact Data Manager</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed">
            A sketch of how staff could update impact measures without a developer. It runs in this browser tab
            only: no sign-in, no saving, no upload. Changes here do not alter the public pages.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
          <IllustrativeTag>All metrics are samples</IllustrativeTag>
        </div>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-3">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em]">Year</p>
          <Segmented label="Year" options={YEAR_OPTIONS} value={year} onChange={setYear} />
        </div>
        <div className="lg:col-span-9">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em]">Focus area</p>
          <Segmented label="Focus area" options={AREA_OPTIONS} value={area} onChange={setArea} />
        </div>
      </div>

      <div className="mt-8 grid gap-4 lg:grid-cols-12">
        <section aria-labelledby="edit-title" className={cn("border border-border bg-card lg:col-span-6 lg:p-10", tile)}>
          <h2 id="edit-title" className="heading text-2xl text-primary sm:text-3xl">
            Edit sample metrics, {year}
          </h2>
          <ul className="mt-6 space-y-3">
            {visible.map((m) => (
              <li key={m.id} className="grid grid-cols-[minmax(0,1fr)_8.5rem] items-center gap-4 rounded-2xl bg-secondary p-4 sm:p-5">
                <label htmlFor={`metric-${m.id}`} className="min-w-0">
                  <span className="block font-bold">{m.label}</span>
                  <span className="block text-xs text-muted-foreground">
                    Unit: {m.unit} · ID: {m.id} · Sample
                  </span>
                </label>
                <input
                  id={`metric-${m.id}`}
                  type="number"
                  min={0}
                  inputMode="numeric"
                  value={m.values[year]}
                  onChange={(e) => {
                    const v = Number(e.target.value);
                    setValue(m.id, year, Number.isFinite(v) && v >= 0 ? Math.round(v) : 0);
                  }}
                  className="display h-14 w-full rounded-xl border-2 border-transparent bg-background px-3 text-right text-3xl tabular-nums transition-colors focus:border-primary"
                />
              </li>
            ))}
          </ul>
          <button
            type="button"
            className={cn(btn.outline, "mt-6")}
            onClick={() => {
              setMetrics(seed());
              setStatus("Sample values restored.");
            }}
          >
            Reset sample values
          </button>
        </section>

        <section aria-labelledby="preview-title" className={cn("bg-primary text-primary-foreground lg:col-span-6 lg:p-10", tile)}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 id="preview-title" className="heading text-2xl sm:text-3xl">
              Preview chart
            </h2>
            <IllustrativeTag />
          </div>
          <div className="mt-8" aria-live="polite">
            <BarChart
              rows={visible.flatMap((m) =>
                YEARS.map((y) => ({ key: `${m.id}-${y}`, label: `${m.label}, ${y}`, value: m.values[y], unit: m.unit, muted: y !== year })),
              )}
              caption={`Gold bars show ${year}. This is how the public chart would look with these sample values.`}
            />
          </div>
        </section>
      </div>

      <section aria-labelledby="csv-title" className="mt-4 grid gap-4 lg:grid-cols-12">
        <div className={cn("border border-border bg-card lg:col-span-4", tile)}>
          <h2 id="csv-title" className="heading text-2xl text-primary">
            CSV preview and local import
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            The table on the right is the current data as CSV. Choose a CSV with the same columns to apply its
            values in this tab. The file is read by your browser and never sent anywhere.
          </p>
          <label htmlFor="csv-file" className="mt-6 block text-xs font-bold uppercase tracking-[0.16em]">
            Choose a CSV file
          </label>
          <input
            id="csv-file"
            type="file"
            accept=".csv,text/csv"
            onChange={(e) => {
              void onFile(e.target.files?.[0]);
              e.target.value = "";
            }}
            className="mt-2 block w-full rounded-2xl bg-secondary p-3 text-sm file:mr-4 file:rounded-full file:border-0 file:bg-primary file:px-4 file:py-2 file:text-sm file:font-bold file:text-primary-foreground"
          />
          <p role="status" className="mt-4 rounded-2xl bg-accent/40 p-4 text-sm font-medium">
            {status}
          </p>
        </div>
        <pre
          tabIndex={0}
          aria-label="Current sample data as CSV"
          className="max-h-[28rem] overflow-auto rounded-[1.75rem] bg-foreground p-6 text-xs leading-relaxed text-background lg:col-span-8"
        >
          {csv}
        </pre>
      </section>

      <p className="mt-10 text-sm">
        <Link to="/impact" className={textLink}>
          Back to the public impact page
        </Link>
      </p>
    </div>
  );
}
