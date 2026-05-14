'use client';

import Calculator, { fmt } from '@/components/Calculator';

export default function SlowSandFilter() {
  return (
    <Calculator
      title="Slow Sand Filter Area"
      category="Water Supply"
      description="Filter bed area for a slow sand filter (SSF) given design flow and filtration rate. Recommends two or more beds for continuity during cleaning."
      formula={<>A = Q / v</>}
      inputs={[
        { type: 'number', id: 'Q', label: 'Design flow, Q', unit: 'm³/day', default: 600 },
        { type: 'number', id: 'v', label: 'Filtration rate, v', unit: 'm/hr', default: 0.15, step: 0.01, help: 'Typical SSF rate: 0.1–0.2 m/hr (i.e. 0.1–0.2 m³/m²/hr).' },
        { type: 'number', id: 'n', label: 'Number of beds (≥ 2 recommended)', unit: '', default: 2, min: 1, step: 1 },
        { type: 'number', id: 'LtoW', label: 'Bed length-to-width ratio', unit: 'L : W', default: 2, step: 0.1 },
      ]}
      compute={(v) => {
        const Q_hr = +v.Q / 24;                            // m³/hr
        const filtRate = +v.v;                              // m/hr
        const n = Math.max(1, Math.round(+v.n));
        const LtoW = +v.LtoW;

        const A_total = Q_hr / filtRate;                    // m²
        const A_each = A_total / n;
        const W = Math.sqrt(A_each / LtoW);
        const L = LtoW * W;

        const warnings: string[] = [];
        if (filtRate > 0.3) warnings.push('Filtration rate above 0.3 m/hr is high for an SSF; consider a rapid sand filter.');
        if (n < 2) warnings.push('At least two beds are recommended so one can be cleaned without interrupting supply.');

        return {
          results: [
            { label: 'Total filter area, A', value: fmt(A_total, 4), unit: 'm²', highlight: true },
            { label: 'Area per bed (n beds)', value: fmt(A_each, 4), unit: 'm²' },
            { label: 'Width of each bed', value: fmt(W, 4), unit: 'm' },
            { label: 'Length of each bed', value: fmt(L, 4), unit: 'm' },
          ],
          warnings,
        };
      }}
      reference="WHO / IRC guidelines for slow sand filters. Sand: ES 0.15–0.35 mm, UC ≤ 3; bed depth 0.8–1.2 m; under-drain layer 0.3 m."
    />
  );
}
