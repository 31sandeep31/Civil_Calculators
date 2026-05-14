'use client';

import Calculator, { fmt } from '@/components/Calculator';

export default function ReynoldsPage() {
  return (
    <Calculator
      title="Reynolds Number"
      category="Pipe Flow"
      description="Classify flow as laminar, transitional, or turbulent in a full pipe."
      formula={<>Re = V·D / ν</>}
      inputs={[
        { type: 'number', id: 'V', label: 'Velocity, V', unit: 'm/s', default: 1.2 },
        { type: 'number', id: 'D', label: 'Internal diameter, D', unit: 'mm', default: 150 },
        { type: 'number', id: 'nu', label: 'Kinematic viscosity, ν (×10⁻⁶ m²/s)', unit: '×10⁻⁶ m²/s', default: 1.004, help: 'Water at 20 °C ≈ 1.004' },
      ]}
      compute={(v) => {
        const V = +v.V, D = +v.D / 1000, nu = +v.nu * 1e-6;
        const Re = (V * D) / nu;
        let regime = 'Turbulent';
        if (Re < 2000) regime = 'Laminar';
        else if (Re < 4000) regime = 'Transitional';
        return [
          { label: 'Reynolds number, Re', value: fmt(Re, 4), highlight: true },
          { label: 'Flow regime', value: regime, highlight: true, note: 'Re < 2000 laminar; 2000–4000 transitional; > 4000 turbulent.' },
        ];
      }}
    />
  );
}
