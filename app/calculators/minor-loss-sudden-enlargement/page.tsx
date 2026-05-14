'use client';

import Calculator, { fmt } from '@/components/Calculator';

export default function SuddenEnlargement() {
  return (
    <Calculator
      title="Minor Loss — Sudden Enlargement"
      category="Minor Losses"
      description="Borda–Carnot loss for an abrupt pipe enlargement. Loss is expressed directly in terms of upstream and downstream velocities."
      formula={<>h<sub>L</sub> = (V<sub>1</sub> − V<sub>2</sub>)² / (2g)</>}
      inputs={[
        { type: 'number', id: 'D1', label: 'Upstream diameter, D1', unit: 'mm', default: 100 },
        { type: 'number', id: 'D2', label: 'Downstream diameter, D2', unit: 'mm', default: 200 },
        {
          type: 'select',
          id: 'mode',
          label: 'I will provide',
          default: 'V1',
          options: [
            { label: 'Upstream velocity V1', value: 'V1' },
            { label: 'Discharge Q', value: 'Q' },
          ],
        },
        { type: 'number', id: 'V1', label: 'Velocity upstream, V1', unit: 'm/s', default: 2.5 },
        { type: 'number', id: 'Q', label: 'Discharge, Q', unit: 'L/s', default: 20 },
      ]}
      compute={(v) => {
        const D1 = +v.D1 / 1000, D2 = +v.D2 / 1000;
        const A1 = Math.PI * D1 * D1 / 4;
        const A2 = Math.PI * D2 * D2 / 4;
        const warnings: string[] = [];
        if (D2 <= D1) warnings.push('D2 should be larger than D1 for an enlargement.');

        let V1: number, V2: number;
        if (v.mode === 'V1') {
          V1 = +v.V1;
          V2 = (V1 * A1) / A2;
        } else {
          const Q = +v.Q / 1000;
          V1 = Q / A1;
          V2 = Q / A2;
        }

        const K = Math.pow(1 - A1 / A2, 2);    // applied to V1²/2g
        const hL = Math.pow(V1 - V2, 2) / (2 * 9.81);

        return {
          results: [
            { label: 'V1', value: fmt(V1, 4), unit: 'm/s' },
            { label: 'V2', value: fmt(V2, 4), unit: 'm/s' },
            { label: 'K = (1 − A1/A2)² (× V1²/2g)', value: K.toFixed(3) },
            { label: 'Head loss, hL', value: fmt(hL, 4), unit: 'm', highlight: true },
          ],
          warnings,
        };
      }}
      reference="Borda–Carnot equation; exact for steady, incompressible, abrupt-area-change flow."
    />
  );
}
