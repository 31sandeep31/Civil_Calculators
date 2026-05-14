'use client';

import Calculator, { fmt } from '@/components/Calculator';

export default function ManningsPage() {
  return (
    <Calculator
      title="Manning's Open Channel Flow"
      category="Open Channel"
      description="Steady uniform flow in an open channel. Select a section shape and the calculator computes hydraulic radius, velocity, and discharge."
      formula={<>V = (1/n) · R^(2/3) · S^(1/2),&nbsp;&nbsp;Q = A · V</>}
      inputs={[
        {
          type: 'select',
          id: 'shape',
          label: 'Channel shape',
          default: 'rect',
          options: [
            { label: 'Rectangular', value: 'rect' },
            { label: 'Trapezoidal', value: 'trap' },
            { label: 'Circular (full)', value: 'circ' },
          ],
        },
        {
          type: 'select',
          id: 'n',
          label: "Manning's n",
          default: 0.013,
          options: [
            { label: 'Smooth concrete — 0.013', value: 0.013 },
            { label: 'Rough concrete — 0.017', value: 0.017 },
            { label: 'Stone masonry — 0.025', value: 0.025 },
            { label: 'Earth, clean — 0.022', value: 0.022 },
            { label: 'Earth, weedy — 0.035', value: 0.035 },
            { label: 'HDPE/PVC pipe — 0.009', value: 0.009 },
            { label: 'RCC pipe — 0.013', value: 0.013 },
          ],
        },
        { type: 'number', id: 'S', label: 'Bed slope, S', unit: 'm/m', default: 0.001, step: 0.0001 },

        { type: 'section', title: 'Geometry', note: 'Use the inputs that match your selected shape.' },
        { type: 'number', id: 'b', label: 'Base width, b (rect/trap)', unit: 'm', default: 1.0 },
        { type: 'number', id: 'y', label: 'Flow depth, y (rect/trap)', unit: 'm', default: 0.6 },
        { type: 'number', id: 'z', label: 'Side slope z (trap, H:V)', unit: 'H per 1V', default: 1.0 },
        { type: 'number', id: 'D', label: 'Diameter, D (circ. flowing full)', unit: 'm', default: 0.5 },
      ]}
      compute={(v) => {
        const n = +v.n, S = +v.S;
        let A = 0, P = 0;
        const shape = String(v.shape);
        if (shape === 'rect') {
          const b = +v.b, y = +v.y;
          A = b * y;
          P = b + 2 * y;
        } else if (shape === 'trap') {
          const b = +v.b, y = +v.y, z = +v.z;
          A = (b + z * y) * y;
          P = b + 2 * y * Math.sqrt(1 + z * z);
        } else {
          const D = +v.D;
          A = Math.PI * D * D / 4;
          P = Math.PI * D;
        }
        const R = A / P;
        const V = (1 / n) * Math.pow(R, 2 / 3) * Math.sqrt(S);
        const Q = A * V;

        const warnings: string[] = [];
        if (S <= 0) warnings.push('Slope must be positive for flow.');

        return {
          results: [
            { label: 'Area, A', value: fmt(A, 4), unit: 'm²' },
            { label: 'Wetted perimeter, P', value: fmt(P, 4), unit: 'm' },
            { label: 'Hydraulic radius, R', value: fmt(R, 4), unit: 'm' },
            { label: 'Velocity, V', value: fmt(V, 4), unit: 'm/s', highlight: true },
            { label: 'Discharge, Q', value: fmt(Q, 4), unit: 'm³/s', highlight: true },
            { label: 'Discharge, Q (L/s)', value: fmt(Q * 1000, 4), unit: 'L/s' },
          ],
          warnings,
        };
      }}
      reference="Manning's equation (SI units). For circular pipe flowing partially full, use a depth-ratio chart or solve geometrically."
    />
  );
}
