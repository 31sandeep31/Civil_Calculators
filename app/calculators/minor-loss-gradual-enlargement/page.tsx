'use client';

import Calculator, { fmt } from '@/components/Calculator';

export default function GradualEnlargement() {
  return (
    <Calculator
      title="Minor Loss — Gradual Enlargement (Diffuser)"
      category="Minor Losses"
      description="Head loss in a conical diffuser. The Cl factor depends on the cone angle; the loss is then expressed using the Borda–Carnot velocity-difference term."
      formula={<>h<sub>L</sub> = C<sub>l</sub>(θ) · (V<sub>1</sub> − V<sub>2</sub>)² / (2g)</>}
      inputs={[
        {
          type: 'select',
          id: 'theta',
          label: 'Total cone angle, θ',
          default: 20,
          options: [
            { label: '5°  →  Cl ≈ 0.14', value: 5 },
            { label: '10°  →  Cl ≈ 0.22', value: 10 },
            { label: '15°  →  Cl ≈ 0.30', value: 15 },
            { label: '20°  →  Cl ≈ 0.42', value: 20 },
            { label: '30°  →  Cl ≈ 0.70', value: 30 },
            { label: '40°  →  Cl ≈ 0.88', value: 40 },
            { label: '60°  →  Cl ≈ 1.02', value: 60 },
            { label: '180° (sudden)  →  Cl = 1.00', value: 180 },
          ],
        },
        { type: 'number', id: 'D1', label: 'Upstream diameter, D1', unit: 'mm', default: 100 },
        { type: 'number', id: 'D2', label: 'Downstream diameter, D2', unit: 'mm', default: 200 },
        { type: 'number', id: 'V1', label: 'Velocity upstream, V1', unit: 'm/s', default: 2.5 },
      ]}
      compute={(v) => {
        const tbl: Record<number, number> = {
          5: 0.14, 10: 0.22, 15: 0.30, 20: 0.42, 30: 0.70, 40: 0.88, 60: 1.02, 180: 1.0,
        };
        const Cl = tbl[+v.theta] ?? 0.5;
        const D1 = +v.D1 / 1000, D2 = +v.D2 / 1000;
        const A1 = Math.PI * D1 * D1 / 4, A2 = Math.PI * D2 * D2 / 4;
        const V1 = +v.V1, V2 = V1 * A1 / A2;
        const hL = Cl * Math.pow(V1 - V2, 2) / (2 * 9.81);
        return [
          { label: 'V2 (from continuity)', value: fmt(V2, 4), unit: 'm/s' },
          { label: 'Cl(θ)', value: Cl.toFixed(2) },
          { label: 'Head loss, hL', value: fmt(hL, 4), unit: 'm', highlight: true },
        ];
      }}
      reference="Gibson's diffuser loss coefficients (Idelchik). Best efficiency around θ ≈ 7–8°."
    />
  );
}
