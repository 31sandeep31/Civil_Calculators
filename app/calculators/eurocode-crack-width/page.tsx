'use client';

import Calculator, { fmt } from '@/components/Calculator';

export default function EurocodeCrackWidth() {
  return (
    <Calculator
      title="Eurocode 2 — Crack Width Check"
      category="Structural"
      description="Characteristic crack width wk for an RC section in bending under quasi-permanent loads, per EN 1992-1-1 §7.3.4."
      formula={
        <>
          w<sub>k</sub> = s<sub>r,max</sub> · (ε<sub>sm</sub> − ε<sub>cm</sub>)
        </>
      }
      inputs={[
        { type: 'section', title: 'Section geometry' },
        { type: 'number', id: 'b', label: 'Width, b', unit: 'mm', default: 1000 },
        { type: 'number', id: 'h', label: 'Overall depth, h', unit: 'mm', default: 300 },
        { type: 'number', id: 'c', label: 'Cover to main steel, c', unit: 'mm', default: 40 },

        { type: 'section', title: 'Reinforcement' },
        { type: 'number', id: 'phi', label: 'Bar diameter, φ', unit: 'mm', default: 16 },
        { type: 'number', id: 's', label: 'Bar spacing, s', unit: 'mm', default: 150 },

        { type: 'section', title: 'Materials & loading' },
        { type: 'number', id: 'fck', label: 'fck (cyl. strength)', unit: 'N/mm²', default: 30 },
        { type: 'number', id: 'Es', label: 'Es', unit: 'N/mm²', default: 200000 },
        { type: 'number', id: 'M', label: 'Quasi-permanent moment, M', unit: 'kN·m/m', default: 60 },
        {
          type: 'select',
          id: 'duration',
          label: 'Load duration',
          default: 0.4,
          options: [
            { label: 'Long term, kt = 0.4', value: 0.4 },
            { label: 'Short term, kt = 0.6', value: 0.6 },
          ],
        },
        {
          type: 'select',
          id: 'k1',
          label: 'Bond (k1)',
          default: 0.8,
          options: [
            { label: 'High bond bars, k1 = 0.8', value: 0.8 },
            { label: 'Plain bars, k1 = 1.6', value: 1.6 },
          ],
        },
        {
          type: 'select',
          id: 'limit',
          label: 'Allowable crack width',
          default: 0.3,
          options: [
            { label: 'XC1 / dry, 0.4 mm', value: 0.4 },
            { label: 'XC2–XC4, 0.3 mm', value: 0.3 },
            { label: 'Water retaining, 0.2 mm', value: 0.2 },
          ],
        },
      ]}
      compute={(v) => {
        const b = +v.b, h = +v.h, c = +v.c;
        const phi = +v.phi, s = +v.s;
        const fck = +v.fck, Es = +v.Es;
        const M = +v.M * 1e6;
        const kt = +v.duration;
        const k1 = +v.k1;
        const k2 = 0.5;          // bending
        const k3 = 3.4;
        const k4 = 0.425;
        const limit = +v.limit;

        const d = h - c - phi / 2;
        const As = (Math.PI * phi * phi / 4) * (b / s);

        const fcm = fck + 8;
        const Ecm = 22 * Math.pow(fcm / 10, 0.3) * 1000;   // N/mm²
        const alpha_e = Es / Ecm;
        const rho = As / (b * d);

        // Neutral axis
        const x = alpha_e * rho * d * (-1 + Math.sqrt(1 + 2 / (alpha_e * rho)));
        const z = d - x / 3;
        const sigma_s = M / (As * z);

        // Effective tension zone
        const hc_eff = Math.min(2.5 * (h - d), (h - x) / 3, h / 2);
        const Ac_eff = b * hc_eff;
        const rho_p_eff = As / Ac_eff;

        // fct,eff ~ fctm
        const fctm = 0.3 * Math.pow(fck, 2 / 3);

        const term =
          (sigma_s - (kt * fctm * (1 + alpha_e * rho_p_eff)) / rho_p_eff) / Es;
        const eps_sm_cm = Math.max(term, (0.6 * sigma_s) / Es);

        const sr_max = k3 * c + (k1 * k2 * k4 * phi) / rho_p_eff;
        const wk = sr_max * eps_sm_cm;

        const pass = wk <= limit;

        return [
          { label: 'Effective depth, d', value: fmt(d, 4), unit: 'mm' },
          { label: 'As (per m)', value: fmt(As, 4), unit: 'mm²/m' },
          { label: 'Ecm', value: fmt(Ecm, 4), unit: 'N/mm²' },
          { label: 'αe', value: alpha_e.toFixed(2) },
          { label: 'Neutral axis, x', value: fmt(x, 4), unit: 'mm' },
          { label: 'σs', value: fmt(sigma_s, 4), unit: 'N/mm²' },
          { label: 'hc,eff', value: fmt(hc_eff, 4), unit: 'mm' },
          { label: 'ρp,eff', value: (rho_p_eff * 100).toFixed(3) + '%' },
          { label: 'fctm', value: fmt(fctm, 4), unit: 'N/mm²' },
          { label: 'εsm − εcm', value: eps_sm_cm.toExponential(3) },
          { label: 'sr,max', value: fmt(sr_max, 4), unit: 'mm' },
          { label: 'Crack width, wk', value: fmt(wk, 3), unit: 'mm', highlight: true },
          {
            label: 'Check',
            value: pass ? `PASS (≤ ${limit} mm)` : `FAIL (> ${limit} mm)`,
            highlight: true,
          },
        ];
      }}
      reference="EN 1992-1-1:2004 §7.3.4. Recommended limits per Table 7.1N; the water-retaining 0.2 mm limit follows EN 1992-3."
      notes={
        <p>
          Quasi-permanent load combination is assumed (loads producing wk). The check is for a pure
          bending RC section with tension steel only.
        </p>
      }
    />
  );
}
