'use client';

import Calculator, { fmt } from '@/components/Calculator';

export default function PE100Cost() {
  return (
    <Calculator
      title="PE 100 Pipe Cost"
      category="Pumps & Pipes"
      description="Estimate the material cost of HDPE PE 100 pipe from outer diameter, pressure rating (PN), length, and current market rate per kilogram. Wall thickness is calculated from the SDR for the chosen PN."
      formula={<>m/L = π · (D − t) · t · ρ;&nbsp;&nbsp;Cost = m · rate</>}
      inputs={[
        {
          type: 'select',
          id: 'OD',
          label: 'Outer diameter, OD',
          default: 110,
          options: [20, 25, 32, 40, 50, 63, 75, 90, 110, 125, 140, 160, 180, 200, 225, 250, 280, 315, 355, 400, 450, 500].map((d) => ({
            label: `${d} mm`,
            value: d,
          })),
        },
        {
          type: 'select',
          id: 'PN',
          label: 'Pressure rating (PN) → SDR',
          default: 10,
          options: [
            { label: 'PN 6 (SDR 26)', value: 26 },
            { label: 'PN 8 (SDR 21)', value: 21 },
            { label: 'PN 10 (SDR 17)', value: 17 },
            { label: 'PN 12.5 (SDR 13.6)', value: 13.6 },
            { label: 'PN 16 (SDR 11)', value: 11 },
            { label: 'PN 20 (SDR 9)', value: 9 },
            { label: 'PN 25 (SDR 7.4)', value: 7.4 },
          ],
        },
        { type: 'number', id: 'L', label: 'Length required', unit: 'm', default: 100 },
        { type: 'number', id: 'rate', label: 'Market rate', unit: 'NPR / kg', default: 280, help: 'Typical Nepal rate is NPR 250–350 per kg; check with the supplier.' },
        { type: 'number', id: 'rho', label: 'PE 100 density, ρ', unit: 'g/cm³', default: 0.96 },
        { type: 'number', id: 'wastage', label: 'Wastage / cutting allowance', unit: '%', default: 3 },
      ]}
      compute={(v) => {
        const OD = +v.OD;
        const SDR = +v.PN;
        const t = OD / SDR;                 // min wall, mm
        const ID = OD - 2 * t;
        const rho = +v.rho * 1000;          // kg/m³
        const L = +v.L;
        const rate = +v.rate;
        const wastage = +v.wastage / 100;

        const A_section = Math.PI * (OD * OD - ID * ID) / 4;   // mm²
        const mass_per_m = (A_section * 1e-6) * rho;            // kg/m
        const totalLength = L * (1 + wastage);
        const totalMass = mass_per_m * totalLength;
        const totalCost = totalMass * rate;

        return [
          { label: 'Wall thickness, t', value: fmt(t, 4), unit: 'mm' },
          { label: 'Inside diameter, ID', value: fmt(ID, 4), unit: 'mm' },
          { label: 'Mass per metre', value: fmt(mass_per_m, 4), unit: 'kg/m' },
          { label: 'Effective length (incl. wastage)', value: fmt(totalLength, 4), unit: 'm' },
          { label: 'Total mass', value: fmt(totalMass, 4), unit: 'kg' },
          { label: 'Total material cost', value: 'NPR ' + Math.round(totalCost).toLocaleString('en-IN'), highlight: true },
          { label: 'Cost per metre', value: 'NPR ' + Math.round(mass_per_m * rate).toLocaleString('en-IN') + ' / m' },
        ];
      }}
      reference="Wall thickness from SDR = OD / t per ISO 4427-2 / IS 4984. Density of PE 100 ≈ 0.95–0.965 g/cm³. Rates exclude transport, fittings, VAT, and installation."
      notes={
        <p>
          Update the rate per kg to match the supplier&apos;s current Nepal price. This calculator
          gives material cost only — fittings (elbows, tees, flanges), transport, jointing labour
          (butt-fusion / electrofusion), VAT, and excavation are extra.
        </p>
      }
    />
  );
}
