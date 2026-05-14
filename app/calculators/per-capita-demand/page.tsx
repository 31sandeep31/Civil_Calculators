'use client';

import Calculator, { fmt } from '@/components/Calculator';

export default function PerCapitaDemand() {
  return (
    <Calculator
      title="Per Capita Water Demand"
      category="Water Supply"
      description="Total design water demand for a settlement. Default per-capita demand follows Nepal Water Supply Sector practice (typically 65–135 LPCD depending on the service category)."
      formula={<>Demand = Pop × LPCD × (1 + losses)&nbsp;+ commercial / institutional / fire</>}
      inputs={[
        { type: 'section', title: 'Domestic' },
        { type: 'number', id: 'pop', label: 'Design population', unit: 'persons', default: 10000 },
        {
          type: 'select',
          id: 'lpcd',
          label: 'Per-capita demand (LPCD)',
          default: 135,
          options: [
            { label: 'Rural — 45 LPCD (basic)', value: 45 },
            { label: 'Rural — 65 LPCD (medium)', value: 65 },
            { label: 'Small town — 100 LPCD', value: 100 },
            { label: 'Urban — 135 LPCD (NWSSC)', value: 135 },
            { label: 'Metropolitan — 150 LPCD', value: 150 },
            { label: 'Metropolitan — 200 LPCD', value: 200 },
          ],
        },

        { type: 'section', title: 'Non-domestic' },
        { type: 'number', id: 'commercial', label: 'Commercial & institutional (% of domestic)', unit: '%', default: 15 },
        { type: 'number', id: 'industrial', label: 'Industrial (% of domestic)', unit: '%', default: 5 },
        { type: 'number', id: 'fire', label: 'Fire fighting (% of domestic)', unit: '%', default: 5 },

        { type: 'section', title: 'Losses & peaking' },
        { type: 'number', id: 'losses', label: 'UFW / leakage', unit: '%', default: 20 },
        { type: 'number', id: 'peakDay', label: 'Maximum daily factor', unit: '×', default: 1.5, step: 0.1 },
        { type: 'number', id: 'peakHour', label: 'Peak hour factor', unit: '×', default: 2.25, step: 0.05, help: 'Applied on top of average daily demand.' },
      ]}
      compute={(v) => {
        const pop = +v.pop, lpcd = +v.lpcd;
        const dom = (pop * lpcd) / 1000;                        // m³/day
        const comm = dom * (+v.commercial) / 100;
        const ind = dom * (+v.industrial) / 100;
        const fire = dom * (+v.fire) / 100;
        const subtotal = dom + comm + ind + fire;
        const total = subtotal * (1 + (+v.losses) / 100);
        const peakDay = total * +v.peakDay;
        const peakHour = total * +v.peakHour;
        const designLPS = total * 1000 / 86400;

        return [
          { label: 'Domestic demand', value: fmt(dom, 4), unit: 'm³/day' },
          { label: 'Commercial / institutional', value: fmt(comm, 4), unit: 'm³/day' },
          { label: 'Industrial', value: fmt(ind, 4), unit: 'm³/day' },
          { label: 'Fire fighting', value: fmt(fire, 4), unit: 'm³/day' },
          { label: 'Sub-total (before losses)', value: fmt(subtotal, 4), unit: 'm³/day' },
          { label: 'Total average daily demand', value: fmt(total, 4), unit: 'm³/day', highlight: true },
          { label: 'Total average daily demand', value: fmt(designLPS, 4), unit: 'L/s' },
          { label: 'Max-day demand', value: fmt(peakDay, 4), unit: 'm³/day', highlight: true },
          { label: 'Peak-hour demand', value: fmt(peakHour, 4), unit: 'm³/day', highlight: true },
        ];
      }}
      reference="Per Nepal NWSSC / DWSSM guidelines. Maximum daily and peak hour factors are standard rules of thumb; refer to local design code for the project."
    />
  );
}
