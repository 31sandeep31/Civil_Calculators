'use client';

import Calculator, { fmt } from '@/components/Calculator';

export default function FlowPage() {
  return (
    <Calculator
      title="Flow Calculator (Continuity)"
      category="Pipe Flow"
      description="Apply Q = A·V to a full circular pipe. Enter pipe diameter and either discharge or velocity, and the calculator gives the other."
      formula={<>Q = (π·D² / 4) · V</>}
      inputs={[
        { type: 'number', id: 'D', label: 'Internal diameter, D', unit: 'mm', default: 150 },
        {
          type: 'select',
          id: 'mode',
          label: 'I will provide',
          default: 'Q',
          options: [
            { label: 'Discharge Q (compute V)', value: 'Q' },
            { label: 'Velocity V (compute Q)', value: 'V' },
          ],
        },
        { type: 'number', id: 'Q', label: 'Discharge, Q', unit: 'L/s', default: 25, help: 'Used only when mode is Q.' },
        { type: 'number', id: 'V', label: 'Velocity, V', unit: 'm/s', default: 1.2, help: 'Used only when mode is V.' },
      ]}
      compute={(v) => {
        const D = +v.D / 1000;            // mm → m
        const A = Math.PI * D * D / 4;
        const mode = String(v.mode);

        let Q: number, V: number;
        if (mode === 'Q') {
          Q = +v.Q / 1000;                 // L/s → m³/s
          V = Q / A;
        } else {
          V = +v.V;
          Q = A * V;
        }

        const warnings: string[] = [];
        if (V < 0.3) warnings.push('Velocity below 0.3 m/s — may allow sedimentation.');
        if (V > 3) warnings.push('Velocity above 3 m/s — risk of erosion / noise / surge.');

        return {
          results: [
            { label: 'Cross-sectional area, A', value: fmt(A * 1e4, 4), unit: 'cm²' },
            { label: 'Velocity, V', value: fmt(V, 4), unit: 'm/s', highlight: true },
            { label: 'Discharge, Q', value: fmt(Q * 1000, 4), unit: 'L/s', highlight: true },
            { label: 'Discharge (m³/hr)', value: fmt(Q * 3600, 4), unit: 'm³/hr' },
            { label: 'Discharge (m³/day)', value: fmt(Q * 86400, 4), unit: 'm³/day' },
          ],
          warnings,
        };
      }}
      reference="Continuity equation for steady, incompressible flow in a full pipe."
    />
  );
}
