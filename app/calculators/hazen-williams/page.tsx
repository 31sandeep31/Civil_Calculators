'use client';

import Calculator, { fmt } from '@/components/Calculator';

export default function HazenWilliamsPage() {
  return (
    <Calculator
      title="Hazen–Williams Head Loss"
      category="Pipe Flow"
      description="Empirical head loss formula for water in pipes. Widely used in water-supply design. Valid for turbulent flow of water at ordinary temperatures."
      formula={<>h<sub>f</sub> = 10.67 · L · Q^1.852 / (C^1.852 · D^4.87)</>}
      inputs={[
        { type: 'number', id: 'Q', label: 'Discharge, Q', unit: 'L/s', default: 30 },
        { type: 'number', id: 'D', label: 'Internal diameter, D', unit: 'mm', default: 150 },
        { type: 'number', id: 'L', label: 'Pipe length, L', unit: 'm', default: 500 },
        {
          type: 'select',
          id: 'C',
          label: 'Hazen–Williams coefficient, C',
          default: 140,
          options: [
            { label: 'HDPE (PE 80 / PE 100) — 140–150', value: 140 },
            { label: 'PVC — 150', value: 150 },
            { label: 'New cast iron — 130', value: 130 },
            { label: 'Old cast iron — 100', value: 100 },
            { label: 'GI (new) — 120', value: 120 },
            { label: 'GI (old) — 100', value: 100 },
            { label: 'Concrete — 120', value: 120 },
            { label: 'Riveted steel — 110', value: 110 },
          ],
        },
      ]}
      compute={(v) => {
        const Q = +v.Q / 1000;       // m³/s
        const D = +v.D / 1000;       // m
        const L = +v.L;
        const C = +v.C;
        const g = 9.81;

        const A = Math.PI * D * D / 4;
        const V = Q / A;

        const hf = (10.67 * L * Math.pow(Q, 1.852)) / (Math.pow(C, 1.852) * Math.pow(D, 4.87));
        const slope = hf / L;

        return [
          { label: 'Velocity, V', value: fmt(V, 4), unit: 'm/s' },
          { label: 'Head loss, hf', value: fmt(hf, 4), unit: 'm', highlight: true },
          { label: 'Hydraulic slope, S = hf/L', value: (slope * 1000).toFixed(3), unit: 'm per km', highlight: true },
          { label: 'Velocity head, V²/2g', value: fmt(V * V / (2 * g), 4), unit: 'm' },
        ];
      }}
      reference="SI form of the Hazen–Williams equation with Q in m³/s, D in m, L in m, hf in m."
    />
  );
}
