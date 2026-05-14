'use client';

import Calculator, { fmt } from '@/components/Calculator';

export default function RapidSandFilter() {
  return (
    <Calculator
      title="Rapid Sand Filter Area"
      category="Water Supply"
      description="Filter bed area for a rapid (gravity) sand filter. Includes the conventional rule-of-thumb for number of units N ≈ 1.2·√Q (Q in MLD)."
      formula={<>A = Q / v;&nbsp;&nbsp;N ≈ 1.2 · √Q (Q in MLD)</>}
      inputs={[
        { type: 'number', id: 'Q', label: 'Design flow, Q', unit: 'm³/day', default: 4000 },
        { type: 'number', id: 'v', label: 'Filtration rate, v', unit: 'm/hr', default: 5, step: 0.5, help: 'Typical RSF rate: 4–7 m/hr; up to 10 m/hr for high-rate filters.' },
        { type: 'number', id: 'backwash_pct', label: 'Backwash water (% of throughput)', unit: '%', default: 4 },
      ]}
      compute={(v) => {
        const Q_day = +v.Q;
        const Q_hr = Q_day / 24;
        const filtRate = +v.v;

        const A_total = Q_hr / filtRate;
        const Q_MLD = Q_day / 1000;
        const N_min = Math.max(2, Math.ceil(1.2 * Math.sqrt(Q_MLD)));
        const A_each = A_total / N_min;
        const W = Math.sqrt(A_each / 1.25);     // typical L:W = 1.25
        const L = 1.25 * W;
        const backwash = Q_day * (+v.backwash_pct) / 100;

        return [
          { label: 'Total filter area, A', value: fmt(A_total, 4), unit: 'm²', highlight: true },
          { label: 'Recommended no. of units', value: String(N_min) },
          { label: 'Area per unit', value: fmt(A_each, 4), unit: 'm²' },
          { label: 'Bed dimensions (≈ L × W)', value: `${L.toFixed(2)} × ${W.toFixed(2)}`, unit: 'm' },
          { label: 'Backwash water demand', value: fmt(backwash, 4), unit: 'm³/day' },
        ];
      }}
      reference="Conventional design: filtration rate 4–7 m/hr (CPHEEO Manual). N ≈ 1.2·√Q (Q in MLD) per common practice."
    />
  );
}
