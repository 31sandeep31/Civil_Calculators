'use client';

import Calculator, { fmt } from '@/components/Calculator';

export default function WaterHammer() {
  return (
    <Calculator
      title="Water Hammer Pressure — Joukowsky"
      category="Pumps & Pipes"
      description="Maximum pressure rise for rapid (sudden) valve closure. Wave celerity c is calculated for the pipe material; for slow closure (closure time > 2L/c) the surge will be less than this maximum."
      formula={<>Δ P = ρ · c · ΔV,&nbsp;&nbsp;c = √(K / (ρ · (1 + K·D / (E·t))))</>}
      inputs={[
        { type: 'number', id: 'dV', label: 'Velocity change, ΔV', unit: 'm/s', default: 1.5 },
        { type: 'number', id: 'L', label: 'Pipeline length, L', unit: 'm', default: 1000 },
        { type: 'number', id: 'tc', label: 'Valve closure time, tc', unit: 's', default: 2.0 },
        { type: 'number', id: 'D', label: 'Inside diameter, D', unit: 'mm', default: 150 },
        { type: 'number', id: 't', label: 'Wall thickness, t', unit: 'mm', default: 10 },
        {
          type: 'select',
          id: 'material',
          label: 'Pipe material (Young\'s modulus E)',
          default: 200e9,
          options: [
            { label: 'Steel — 200 GPa', value: 200e9 },
            { label: 'Cast iron — 100 GPa', value: 100e9 },
            { label: 'Ductile iron — 165 GPa', value: 165e9 },
            { label: 'Concrete — 25 GPa', value: 25e9 },
            { label: 'PVC — 3 GPa', value: 3e9 },
            { label: 'HDPE (PE 100) — 0.9 GPa', value: 0.9e9 },
            { label: 'Rigid (no expansion)', value: 1e15 },
          ],
        },
      ]}
      compute={(v) => {
        const dV = +v.dV, L = +v.L, tc = +v.tc;
        const D = +v.D / 1000, t = +v.t / 1000;
        const E = +v.material;
        const K = 2.2e9;             // bulk modulus of water (Pa)
        const rho = 1000;
        const g = 9.81;

        const c = Math.sqrt(K / (rho * (1 + (K * D) / (E * t))));
        const dP_max = rho * c * dV;
        const head_max = dP_max / (rho * g);

        const critTime = (2 * L) / c;
        const sudden = tc <= critTime;
        // For slow closure use Michaud: ΔP = ρ·L·ΔV / tc (linear)
        const dP_slow = (rho * L * dV) / tc;
        const head_slow = dP_slow / (rho * g);

        return [
          { label: 'Wave celerity, c', value: fmt(c, 4), unit: 'm/s' },
          { label: 'Critical time, 2L/c', value: fmt(critTime, 4), unit: 's' },
          { label: 'Closure classed as', value: sudden ? 'SUDDEN (use Joukowsky)' : 'SLOW (use Michaud)', highlight: true },
          { label: 'Joukowsky ΔP (sudden)', value: fmt(dP_max / 1000, 4), unit: 'kPa' },
          { label: 'Joukowsky head rise', value: fmt(head_max, 4), unit: 'm of water', highlight: sudden },
          { label: 'Michaud ΔP (slow closure)', value: fmt(dP_slow / 1000, 4), unit: 'kPa' },
          { label: 'Michaud head rise', value: fmt(head_slow, 4), unit: 'm of water', highlight: !sudden },
        ];
      }}
      reference="Joukowsky's equation for instantaneous closure; Michaud's linear approximation for slow closure (tc > 2L/c). Bulk modulus of water K = 2.2 GPa."
    />
  );
}
