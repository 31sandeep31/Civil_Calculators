'use client';

import { useMemo, useState } from 'react';

type Row = { year: number; pop: number };

export default function PopulationForecast() {
  const [rows, setRows] = useState<Row[]>([
    { year: 1981, pop: 4500 },
    { year: 1991, pop: 5600 },
    { year: 2001, pop: 7100 },
    { year: 2011, pop: 8900 },
    { year: 2021, pop: 11200 },
  ]);
  const [target, setTarget] = useState<number>(2046);

  const sorted = useMemo(
    () =>
      [...rows]
        .filter((r) => Number.isFinite(r.year) && Number.isFinite(r.pop))
        .sort((a, b) => a.year - b.year),
    [rows]
  );

  const result = useMemo(() => {
    if (sorted.length < 2) return null;
    const last = sorted[sorted.length - 1];
    const n = target - last.year;
    if (n <= 0) return null;

    const increments: number[] = [];
    const rates: number[] = [];
    for (let i = 1; i < sorted.length; i++) {
      const dY = sorted[i].year - sorted[i - 1].year;
      increments.push((sorted[i].pop - sorted[i - 1].pop) / dY);
      const r = Math.pow(sorted[i].pop / sorted[i - 1].pop, 1 / dY) - 1;
      rates.push(r);
    }
    const Ia = increments.reduce((s, x) => s + x, 0) / increments.length;
    const rAvg = rates.reduce((s, x) => s + x, 0) / rates.length;

    let Ii = 0;
    if (increments.length >= 2) {
      const diffs: number[] = [];
      for (let i = 1; i < increments.length; i++) diffs.push(increments[i] - increments[i - 1]);
      Ii = diffs.reduce((s, x) => s + x, 0) / diffs.length;
    }

    const arithmetic = last.pop + n * Ia;
    const geometric = last.pop * Math.pow(1 + rAvg, n);
    const incremental = last.pop + n * Ia + (n * (n + 1) / 2) * Ii;

    return { last, n, Ia, rAvg, Ii, arithmetic, geometric, incremental };
  }, [sorted, target]);

  const addRow = () =>
    setRows((prev) => {
      const last = prev[prev.length - 1];
      return [...prev, { year: last ? last.year + 10 : 2031, pop: last ? Math.round(last.pop * 1.1) : 1000 }];
    });

  const removeRow = (i: number) => setRows((prev) => prev.filter((_, idx) => idx !== i));

  const updateRow = (i: number, key: 'year' | 'pop', val: number) =>
    setRows((prev) => prev.map((r, idx) => (idx === i ? { ...r, [key]: val } : r)));

  return (
    <article className="animate-fade-up">
      <div className="mb-7">
        <div className="smallcaps text-brand-600 dark:text-brand-400 mb-2">Water Supply</div>
        <h1 className="text-[28px] sm:text-[36px] font-bold tracking-[-0.025em] text-slate-900 dark:text-slate-50 leading-[1.1]">
          Population Forecast
        </h1>
        <p className="mt-3 text-slate-600 dark:text-slate-400 text-[14.5px] leading-relaxed max-w-2xl">
          Project the design population using arithmetic, geometric and incremental increase methods.
          Enter past census data and the design year.
        </p>
      </div>

      <div className="card p-5 sm:p-6 mb-6">
        <h3 className="text-[13px] font-semibold text-slate-900 dark:text-slate-100 mb-3">
          Past population data
        </h3>
        <div className="space-y-2">
          <div className="grid grid-cols-12 gap-2 text-[11px] font-medium text-slate-500 dark:text-slate-400 px-1">
            <div className="col-span-5">Year</div>
            <div className="col-span-6">Population</div>
            <div className="col-span-1"></div>
          </div>
          {rows.map((r, i) => (
            <div key={i} className="grid grid-cols-12 gap-2 items-center">
              <input
                type="number"
                className="input col-span-5"
                value={r.year}
                onChange={(e) => updateRow(i, 'year', Number(e.target.value))}
              />
              <input
                type="number"
                className="input col-span-6"
                value={r.pop}
                onChange={(e) => updateRow(i, 'pop', Number(e.target.value))}
              />
              <button
                onClick={() => removeRow(i)}
                className="col-span-1 text-slate-400 hover:text-red-600 dark:text-slate-500 dark:hover:text-red-400 text-lg leading-none disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                aria-label="Remove row"
                disabled={rows.length <= 2}
              >
                ×
              </button>
            </div>
          ))}
        </div>
        <button onClick={addRow} className="mt-3 btn-ghost">
          + Add row
        </button>

        <div className="mt-6 pt-5 border-t border-slate-100 dark:border-slate-800/60">
          <label className="label">Design year</label>
          <input
            type="number"
            className="input"
            value={target}
            onChange={(e) => setTarget(Number(e.target.value))}
          />
        </div>
      </div>

      <div className="card p-5 sm:p-6 mb-6 relative overflow-hidden
                      bg-gradient-to-br from-brand-50/60 via-white to-white
                      dark:from-brand-950/30 dark:via-slate-900/40 dark:to-slate-900/40
                      border-brand-100 dark:border-brand-900/40">
        <div className="flex items-center justify-between mb-3">
          <span className="smallcaps text-brand-600 dark:text-brand-400">Forecast Results</span>
          <span className="inline-flex items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse-soft" />
            live
          </span>
        </div>
        {!result ? (
          <p className="text-[13px] text-slate-600 dark:text-slate-400">
            Add at least two data points and choose a design year later than the last data point.
          </p>
        ) : (
          <>
            <dl className="divide-y divide-brand-100/60 dark:divide-brand-900/30">
              <Row label="Forecast period, n" value={`${result.n} years`} />
              <Row label="Average increment, Ia" value={Math.round(result.Ia).toLocaleString('en-IN') + ' / yr'} />
              <Row label="Average geometric rate, r" value={(result.rAvg * 100).toFixed(3) + ' %'} />
              <Row label="Incremental increase, Ii" value={Math.round(result.Ii).toLocaleString('en-IN') + ' /yr²'} />
              <Row label="Arithmetic Increase" value={Math.round(result.arithmetic).toLocaleString('en-IN')} highlight />
              <Row label="Geometric Increase" value={Math.round(result.geometric).toLocaleString('en-IN')} highlight />
              <Row label="Incremental Increase" value={Math.round(result.incremental).toLocaleString('en-IN')} highlight />
            </dl>
            <p className="mt-4 text-[12px] text-slate-500 dark:text-slate-400">
              Geometric tends to give the upper bound for fast-growing settlements; arithmetic gives
              the lower bound. The incremental-increase method is commonly used for urban water-supply
              design in Nepal.
            </p>
          </>
        )}
      </div>

      <div className="card p-5 text-[13px] text-slate-600 dark:text-slate-400">
        <p>
          <strong>Methods:</strong> Arithmetic: P<sub>n</sub> = P<sub>o</sub> + n·I<sub>a</sub>.
          Geometric: P<sub>n</sub> = P<sub>o</sub>·(1+r)<sup>n</sup>. Incremental: P<sub>n</sub> = P<sub>o</sub> +
          n·I<sub>a</sub> + n(n+1)/2 · I<sub>i</sub>.
        </p>
      </div>
    </article>
  );
}

function Row({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div className="py-2.5 flex items-baseline justify-between gap-4">
      <dt
        className={[
          'text-[13px]',
          highlight ? 'text-slate-800 dark:text-slate-200 font-medium' : 'text-slate-600 dark:text-slate-400',
        ].join(' ')}
      >
        {label}
      </dt>
      <dd
        className={[
          'text-right font-mono tabular-nums',
          highlight
            ? 'text-[20px] sm:text-[22px] text-brand-700 dark:text-brand-300 font-semibold tracking-tight'
            : 'text-[13px] text-slate-900 dark:text-slate-100',
        ].join(' ')}
      >
        {value}
      </dd>
    </div>
  );
}
