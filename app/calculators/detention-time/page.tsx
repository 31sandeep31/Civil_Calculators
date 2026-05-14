'use client';

import Calculator, { fmt } from '@/components/Calculator';

export default function DetentionTime() {
  return (
    <Calculator
      title="Detention Time"
      category="Water Supply"
      description="Hydraulic detention (retention) time in a tank or basin. Used to size sedimentation tanks, contact tanks, and balancing reservoirs."
      formula={<>t = V / Q</>}
      inputs={[
        {
          type: 'select',
          id: 'mode',
          label: 'I want to',
          default: 't',
          options: [
            { label: 'Solve for detention time t', value: 't' },
            { label: 'Solve for volume V', value: 'V' },
            { label: 'Solve for flow Q', value: 'Q' },
          ],
        },
        { type: 'number', id: 'V', label: 'Tank volume, V', unit: 'm³', default: 100 },
        { type: 'number', id: 'Q', label: 'Flow, Q', unit: 'L/s', default: 10 },
        { type: 'number', id: 't', label: 'Detention time, t', unit: 'hours', default: 4 },
      ]}
      compute={(v) => {
        const mode = String(v.mode);
        const V = +v.V;
        const Q = +v.Q / 1000;        // m³/s
        const t = +v.t * 3600;        // s

        let outV = V, outQ = Q, outT = t;
        if (mode === 't') outT = V / Q;
        else if (mode === 'V') outV = Q * t;
        else outQ = V / t;

        return [
          { label: 'Volume, V', value: fmt(outV, 4), unit: 'm³' },
          { label: 'Flow, Q', value: fmt(outQ * 1000, 4), unit: 'L/s' },
          { label: 'Flow, Q', value: fmt(outQ * 3600, 4), unit: 'm³/hr' },
          { label: 'Detention time', value: fmt(outT / 3600, 4), unit: 'hours', highlight: true },
          { label: 'Detention time', value: fmt(outT / 60, 4), unit: 'minutes' },
        ];
      }}
      reference="Plug-flow hydraulic retention time. Real tanks show short-circuiting; actual mean residence time can be 50–80% of theoretical."
    />
  );
}
