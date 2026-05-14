'use client';

import Calculator, { fmt } from '@/components/Calculator';

export default function GradualContraction() {
  return (
    <Calculator
      title="Minor Loss — Gradual Contraction"
      category="Minor Losses"
      description="Head loss in a conical reducer where the pipe contracts gradually over a cone angle θ (total included angle). Losses are small for well-shaped reducers."
      formula={<>h<sub>L</sub> = K(θ) · V<sub>2</sub>² / (2g)</>}
      inputs={[
        {
          type: 'select',
          id: 'theta',
          label: 'Total cone angle, θ',
          default: 30,
          options: [
            { label: '≤ 22.5°  →  K ≈ 0.04', value: 22.5 },
            { label: '30°  →  K ≈ 0.05', value: 30 },
            { label: '45°  →  K ≈ 0.06', value: 45 },
            { label: '60°  →  K ≈ 0.07', value: 60 },
            { label: '90°  →  K ≈ 0.12', value: 90 },
            { label: '180° (sudden)  →  use sudden contraction', value: 180 },
          ],
        },
        { type: 'number', id: 'V2', label: 'Velocity downstream, V2', unit: 'm/s', default: 2.0 },
      ]}
      compute={(v) => {
        const theta = +v.theta;
        const V2 = +v.V2;
        const table: [number, number][] = [
          [22.5, 0.04], [30, 0.05], [45, 0.06], [60, 0.07], [90, 0.12], [180, 0.5],
        ];
        let K = 0.05;
        for (const [t, k] of table) if (Math.abs(t - theta) < 1e-3) K = k;
        const hL = K * V2 * V2 / (2 * 9.81);
        return [
          { label: 'Loss coefficient, K', value: K.toFixed(3) },
          { label: 'Head loss, hL', value: fmt(hL, 4), unit: 'm', highlight: true },
        ];
      }}
      reference="Typical reducer K values; gradual reducers produce small losses compared with sudden contractions."
    />
  );
}
