'use client';

import Calculator, { fmt } from '@/components/Calculator';

export default function SuddenContraction() {
  return (
    <Calculator
      title="Minor Loss — Sudden Contraction"
      category="Minor Losses"
      description="Head loss when a pipe contracts abruptly from D1 to D2. The downstream velocity V2 is used."
      formula={<>h<sub>L</sub> = K<sub>c</sub> · V<sub>2</sub>² / (2g)</>}
      inputs={[
        { type: 'number', id: 'D1', label: 'Upstream diameter, D1', unit: 'mm', default: 200 },
        { type: 'number', id: 'D2', label: 'Downstream diameter, D2', unit: 'mm', default: 100 },
        { type: 'number', id: 'V2', label: 'Velocity downstream, V2', unit: 'm/s', default: 2.0 },
      ]}
      compute={(v) => {
        const D1 = +v.D1, D2 = +v.D2, V2 = +v.V2;
        const warnings: string[] = [];
        if (D2 >= D1) warnings.push('D2 should be smaller than D1 for a contraction.');

        const ratio = (D2 / D1) ** 2;       // A2/A1
        // Weisbach table values for Kc as function of A2/A1
        const tbl: [number, number][] = [
          [0.0, 0.50], [0.1, 0.46], [0.2, 0.41], [0.3, 0.36],
          [0.4, 0.30], [0.5, 0.24], [0.6, 0.18], [0.7, 0.12],
          [0.8, 0.06], [0.9, 0.02], [1.0, 0.00],
        ];
        const r = Math.max(0, Math.min(1, ratio));
        let Kc = 0;
        for (let i = 0; i < tbl.length - 1; i++) {
          const [r1, k1] = tbl[i], [r2, k2] = tbl[i + 1];
          if (r >= r1 && r <= r2) {
            Kc = k1 + ((k2 - k1) * (r - r1)) / (r2 - r1);
            break;
          }
        }

        const hL = Kc * V2 * V2 / (2 * 9.81);
        return {
          results: [
            { label: 'Area ratio, A2/A1', value: ratio.toFixed(3) },
            { label: 'Loss coefficient, Kc', value: Kc.toFixed(3) },
            { label: 'Velocity head, V2²/2g', value: fmt(V2 * V2 / 19.62, 4), unit: 'm' },
            { label: 'Head loss, hL', value: fmt(hL, 4), unit: 'm', highlight: true },
          ],
          warnings,
        };
      }}
      reference="Weisbach's coefficient table for sudden contraction (table interpolated linearly)."
    />
  );
}
