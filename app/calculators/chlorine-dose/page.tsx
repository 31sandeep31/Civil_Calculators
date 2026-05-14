'use client';

import Calculator, { fmt } from '@/components/Calculator';

export default function ChlorineDose() {
  return (
    <Calculator
      title="Chlorine Dose"
      category="Water Supply"
      description="Mass of chlorine — and equivalent bleaching powder — required per day for disinfection."
      formula={<>Mass = Q · Dose,&nbsp;&nbsp;Bleaching powder = Mass / (% available Cl)</>}
      inputs={[
        { type: 'number', id: 'Q', label: 'Design flow, Q', unit: 'm³/day', default: 1500 },
        { type: 'number', id: 'dose', label: 'Applied chlorine dose', unit: 'mg/L', default: 2.0, step: 0.1, help: 'Typical residual at consumer end: 0.2–0.5 mg/L; applied dose: 1–3 mg/L plus chlorine demand.' },
        { type: 'number', id: 'avail', label: 'Available chlorine in bleaching powder', unit: '%', default: 30, help: 'Fresh bleaching powder (CaOCl₂) ≈ 30–35%; high-test calcium hypochlorite (HTH) ≈ 65–70%.' },
      ]}
      compute={(v) => {
        const Q = +v.Q, dose = +v.dose, avail = +v.avail / 100;
        const massCl = (Q * dose) / 1000;              // kg Cl / day
        const bleach = massCl / avail;                  // kg bleaching powder / day
        const stockSolution = bleach * 1000 / 50;       // L/day @ 5% stock solution

        return [
          { label: 'Pure chlorine required', value: fmt(massCl, 4), unit: 'kg/day', highlight: true },
          { label: 'Bleaching powder required', value: fmt(bleach, 4), unit: 'kg/day', highlight: true },
          { label: 'Stock solution (5%) volume', value: fmt(stockSolution, 4), unit: 'L/day', note: 'If feeding chlorine as a 5%-by-mass stock solution.' },
          { label: 'Per month (≈ 30 days)', value: fmt(bleach * 30, 4), unit: 'kg', note: 'Bleaching powder consumption.' },
        ];
      }}
      reference="Mass balance for chlorination. Stock-solution volume assumes 5% w/w (50 g/L) preparation."
    />
  );
}
