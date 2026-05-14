'use client';

import { useMemo, useState, ReactNode } from 'react';

export type NumberInput = {
  type: 'number';
  id: string;
  label: string;
  unit?: string;
  default: number;
  min?: number;
  max?: number;
  step?: number;
  help?: string;
};

export type SelectInput = {
  type: 'select';
  id: string;
  label: string;
  options: { label: string; value: string | number }[];
  default: string | number;
  help?: string;
};

export type SectionInput = {
  type: 'section';
  title: string;
  note?: string;
};

export type InputDef = NumberInput | SelectInput | SectionInput;

export type ResultItem = {
  label: string;
  value: string;
  unit?: string;
  highlight?: boolean;
  note?: string;
};

export type CalculatorProps = {
  title: string;
  category: string;
  description?: ReactNode;
  inputs: InputDef[];
  compute: (values: Record<string, number | string>) => ResultItem[] | { results: ResultItem[]; warnings?: string[] };
  formula?: ReactNode;
  reference?: ReactNode;
  notes?: ReactNode;
};

export default function Calculator({
  title,
  category,
  description,
  inputs,
  compute,
  formula,
  reference,
  notes,
}: CalculatorProps) {
  const initial = useMemo(() => {
    const v: Record<string, number | string> = {};
    for (const inp of inputs) {
      if (inp.type === 'number') v[inp.id] = inp.default;
      else if (inp.type === 'select') v[inp.id] = inp.default;
    }
    return v;
  }, [inputs]);

  const [values, setValues] = useState<Record<string, number | string>>(initial);

  const output = useMemo(() => {
    try {
      const r = compute(values);
      if (Array.isArray(r)) return { results: r, warnings: [] as string[] };
      return { results: r.results, warnings: r.warnings ?? [] };
    } catch (e) {
      return { results: [], warnings: [(e as Error).message || 'Invalid input'] };
    }
  }, [values, compute]);

  const setVal = (id: string, val: number | string) =>
    setValues((prev) => ({ ...prev, [id]: val }));

  const reset = () => setValues(initial);

  return (
    <article className="animate-fade-up">
      <div className="mb-7">
        <div className="smallcaps text-brand-600 dark:text-brand-400 mb-2">{category}</div>
        <h1 className="text-[28px] sm:text-[36px] font-bold tracking-[-0.025em] text-slate-900 dark:text-slate-50 leading-[1.1]">
          {title}
        </h1>
        {description && (
          <p className="mt-3 text-slate-600 dark:text-slate-400 text-[14.5px] leading-relaxed max-w-2xl">
            {description}
          </p>
        )}
      </div>

      {formula && (
        <div className="card p-4 mb-6 bg-slate-50/70 dark:bg-slate-900/30">
          <div className="smallcaps text-slate-500 dark:text-slate-400 mb-1.5">Formula</div>
          <div className="font-mono text-[13.5px] text-slate-800 dark:text-slate-200">{formula}</div>
        </div>
      )}

      <div className="card p-5 sm:p-6 mb-6">
        <div className="space-y-5">
          {inputs.map((inp, i) => {
            if (inp.type === 'section') {
              return (
                <div
                  key={`s-${i}`}
                  className="pt-3 first:pt-0 first:border-t-0 border-t border-slate-100 dark:border-slate-800/60"
                >
                  <h3 className="text-[13px] font-semibold text-slate-900 dark:text-slate-100">
                    {inp.title}
                  </h3>
                  {inp.note && (
                    <p className="text-[12px] text-slate-500 dark:text-slate-400 mt-0.5">{inp.note}</p>
                  )}
                </div>
              );
            }
            if (inp.type === 'number') {
              return (
                <div key={inp.id}>
                  <label className="label" htmlFor={inp.id}>
                    {inp.label}
                    {inp.unit && (
                      <span className="ml-1.5 text-slate-400 dark:text-slate-500 font-normal">
                        {inp.unit}
                      </span>
                    )}
                  </label>
                  <input
                    id={inp.id}
                    type="number"
                    className="input"
                    value={values[inp.id] as number}
                    min={inp.min}
                    max={inp.max}
                    step={inp.step ?? 'any'}
                    onChange={(e) =>
                      setVal(
                        inp.id,
                        e.target.value === '' ? ('' as unknown as number) : Number(e.target.value)
                      )
                    }
                  />
                  {inp.help && (
                    <p className="text-[12px] text-slate-500 dark:text-slate-400 mt-1.5">{inp.help}</p>
                  )}
                </div>
              );
            }
            return (
              <div key={inp.id}>
                <label className="label" htmlFor={inp.id}>
                  {inp.label}
                </label>
                <select
                  id={inp.id}
                  className="select"
                  value={String(values[inp.id])}
                  onChange={(e) => {
                    const raw = e.target.value;
                    const num = Number(raw);
                    setVal(
                      inp.id,
                      Number.isFinite(num) && raw.trim() !== '' && !isNaN(num) ? num : raw
                    );
                  }}
                >
                  {inp.options.map((opt) => (
                    <option key={String(opt.value)} value={String(opt.value)}>
                      {opt.label}
                    </option>
                  ))}
                </select>
                {inp.help && (
                  <p className="text-[12px] text-slate-500 dark:text-slate-400 mt-1.5">{inp.help}</p>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-6 pt-5 border-t border-slate-100 dark:border-slate-800/60 flex justify-end">
          <button onClick={reset} className="btn-ghost">
            Reset
          </button>
        </div>
      </div>

      {/* Result */}
      <div className="card p-5 sm:p-6 mb-6 relative overflow-hidden
                      bg-gradient-to-br from-brand-50/60 via-white to-white
                      dark:from-brand-950/30 dark:via-slate-900/40 dark:to-slate-900/40
                      border-brand-100 dark:border-brand-900/40">
        <div className="flex items-center justify-between mb-3">
          <span className="smallcaps text-brand-600 dark:text-brand-400">Result</span>
          <span className="inline-flex items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse-soft" />
            live
          </span>
        </div>
        {output.warnings.length > 0 && (
          <div className="mb-4 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200/60 dark:border-amber-900/40 px-3.5 py-2.5 text-[13px] text-amber-800 dark:text-amber-200">
            {output.warnings.map((w, i) => (
              <div key={i}>⚠ {w}</div>
            ))}
          </div>
        )}
        <dl className="divide-y divide-brand-100/60 dark:divide-brand-900/30">
          {output.results.map((r, i) => (
            <div
              key={i}
              className="py-2.5 flex items-baseline justify-between gap-4"
            >
              <dt
                className={[
                  'text-[13px]',
                  r.highlight
                    ? 'text-slate-800 dark:text-slate-200 font-medium'
                    : 'text-slate-600 dark:text-slate-400',
                ].join(' ')}
              >
                {r.label}
              </dt>
              <dd
                className={[
                  'text-right font-mono tabular-nums',
                  r.highlight
                    ? 'text-[20px] sm:text-[22px] text-brand-700 dark:text-brand-300 font-semibold tracking-tight'
                    : 'text-[13px] text-slate-900 dark:text-slate-100',
                ].join(' ')}
              >
                {r.value}
                {r.unit && (
                  <span className="ml-1.5 text-slate-400 dark:text-slate-500 font-sans text-[12px]">
                    {r.unit}
                  </span>
                )}
              </dd>
            </div>
          ))}
        </dl>
        {output.results.some((r) => r.note) && (
          <div className="mt-3 pt-3 border-t border-brand-100/60 dark:border-brand-900/30 text-[12px] text-slate-500 dark:text-slate-400 space-y-1.5">
            {output.results
              .filter((r) => r.note)
              .map((r, i) => (
                <div key={i}>
                  <span className="font-medium text-slate-700 dark:text-slate-300">{r.label}:</span>{' '}
                  {r.note}
                </div>
              ))}
          </div>
        )}
      </div>

      {(reference || notes) && (
        <div className="card p-5 text-[13px] text-slate-600 dark:text-slate-400 space-y-3 leading-relaxed">
          {notes && <div>{notes}</div>}
          {reference && (
            <div className="text-[12px]">
              <span className="font-semibold text-slate-700 dark:text-slate-300">Reference: </span>
              {reference}
            </div>
          )}
        </div>
      )}
    </article>
  );
}

export function fmt(n: number, digits = 3): string {
  if (!Number.isFinite(n)) return '—';
  if (n === 0) return '0';
  const abs = Math.abs(n);
  if (abs >= 10000 || abs < 0.001) return n.toExponential(digits);
  return Number(n.toPrecision(digits + 1)).toString();
}
