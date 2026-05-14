'use client';

import Calculator, { fmt } from '@/components/Calculator';

export default function HeadLossPage() {
  return (
    <Calculator
      title="Head Loss — Darcy–Weisbach"
      category="Pipe Flow"
      description="Friction head loss in a full pipe. Friction factor f is computed from the Swamee–Jain explicit approximation of the Colebrook equation."
      formula={<>h<sub>f</sub> = f · (L/D) · V² / (2g)</>}
      inputs={[
        { type: 'number', id: 'Q', label: 'Discharge, Q', unit: 'L/s', default: 30 },
        { type: 'number', id: 'D', label: 'Internal diameter, D', unit: 'mm', default: 150 },
        { type: 'number', id: 'L', label: 'Pipe length, L', unit: 'm', default: 500 },
        {
          type: 'select',
          id: 'eps',
          label: 'Pipe roughness, ε',
          default: 0.0015,
          options: [
            { label: 'HDPE / PVC — 0.0015 mm', value: 0.0015 },
            { label: 'Drawn tubing — 0.0015 mm', value: 0.0015 },
            { label: 'Commercial steel — 0.045 mm', value: 0.045 },
            { label: 'Galvanised iron — 0.15 mm', value: 0.15 },
            { label: 'Cast iron — 0.26 mm', value: 0.26 },
            { label: 'Concrete (smooth) — 0.3 mm', value: 0.3 },
            { label: 'Concrete (rough) — 3.0 mm', value: 3.0 },
          ],
        },
        { type: 'number', id: 'nu', label: 'Kinematic viscosity, ν (×10⁻⁶ m²/s)', unit: '×10⁻⁶ m²/s', default: 1.004, help: 'Water at 20 °C ≈ 1.004' },
      ]}
      compute={(v) => {
        const Q = +v.Q / 1000;        // m³/s
        const D = +v.D / 1000;        // m
        const L = +v.L;
        const eps = +v.eps / 1000;    // mm → m
        const nu = +v.nu * 1e-6;
        const g = 9.81;

        const A = Math.PI * D * D / 4;
        const V = Q / A;
        const Re = (V * D) / nu;

        let f: number;
        if (Re < 2000) {
          f = 64 / Re;
        } else {
          const arg = eps / (3.7 * D) + 5.74 / Math.pow(Re, 0.9);
          f = 0.25 / Math.pow(Math.log10(arg), 2);
        }

        const hf = (f * L / D) * (V * V) / (2 * g);
        const slope = hf / L;

        return [
          { label: 'Velocity, V', value: fmt(V, 4), unit: 'm/s' },
          { label: 'Reynolds number, Re', value: fmt(Re, 4) },
          { label: 'Relative roughness, ε/D', value: (eps / D).toExponential(3) },
          { label: 'Friction factor, f', value: fmt(f, 4) },
          { label: 'Head loss, hf', value: fmt(hf, 4), unit: 'm', highlight: true },
          { label: 'Hydraulic slope, S = hf/L', value: (slope * 1000).toFixed(3), unit: 'm per km', highlight: true },
        ];
      }}
      reference="Darcy–Weisbach with Swamee–Jain (1976) friction factor. Laminar region uses f = 64/Re."
    />
  );
}
