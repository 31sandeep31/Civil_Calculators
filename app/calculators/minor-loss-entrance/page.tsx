'use client';

import Calculator, { fmt } from '@/components/Calculator';

export default function MinorLossEntrance() {
  return (
    <Calculator
      title="Minor Loss — Pipe Entrance"
      category="Minor Losses"
      description="Head loss as water enters a pipe from a reservoir or tank."
      formula={<>h<sub>L</sub> = K · V² / (2g)</>}
      inputs={[
        {
          type: 'select',
          id: 'type',
          label: 'Entrance type',
          default: 0.5,
          options: [
            { label: 'Sharp-edged (flush) — K = 0.50', value: 0.5 },
            { label: 'Slightly rounded — K = 0.25', value: 0.25 },
            { label: 'Well rounded (r/D ≥ 0.15) — K = 0.04', value: 0.04 },
            { label: 'Bell-mouth — K = 0.05', value: 0.05 },
            { label: 'Re-entrant / Borda — K = 1.00', value: 1.0 },
          ],
        },
        { type: 'number', id: 'V', label: 'Velocity in pipe, V', unit: 'm/s', default: 1.5 },
      ]}
      compute={(v) => {
        const K = +v.type, V = +v.V;
        const hL = K * V * V / (2 * 9.81);
        return [
          { label: 'Loss coefficient, K', value: K.toFixed(2) },
          { label: 'Velocity head, V²/2g', value: fmt(V * V / 19.62, 4), unit: 'm' },
          { label: 'Entrance head loss, hL', value: fmt(hL, 4), unit: 'm', highlight: true },
        ];
      }}
      reference="Typical K values from standard hydraulics references (e.g. Idelchik, Mays)."
    />
  );
}
