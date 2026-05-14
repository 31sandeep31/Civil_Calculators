'use client';

import Calculator, { fmt } from '@/components/Calculator';

export default function MinorLossExit() {
  return (
    <Calculator
      title="Minor Loss — Pipe Exit"
      category="Minor Losses"
      description="Head loss as water discharges from a pipe into a reservoir, where the entire velocity head is dissipated. K is always 1.0 regardless of exit geometry."
      formula={<>h<sub>L</sub> = V² / (2g)</>}
      inputs={[
        { type: 'number', id: 'V', label: 'Velocity in pipe, V', unit: 'm/s', default: 1.5 },
      ]}
      compute={(v) => {
        const V = +v.V;
        const hL = V * V / (2 * 9.81);
        return [
          { label: 'Loss coefficient, K', value: '1.00' },
          { label: 'Velocity head, V²/2g', value: fmt(hL, 4), unit: 'm' },
          { label: 'Exit head loss, hL', value: fmt(hL, 4), unit: 'm', highlight: true },
        ];
      }}
      reference="Submerged-exit boundary condition: full velocity head is dissipated as turbulent kinetic energy in the reservoir."
    />
  );
}
