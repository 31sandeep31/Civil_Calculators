'use client';

import Calculator, { fmt } from '@/components/Calculator';

export default function BS8007Page() {
  return (
    <Calculator
      title="BS 8007 — Flexural Crack Width Check"
      category="Structural"
      description="Design surface crack width for flexural cracking in water-retaining concrete structures. Long-term creep is accounted for by using a modular ratio αe ≈ 15."
      formula={
        <>
          w<sub>cr</sub> = 3·a<sub>cr</sub>·ε<sub>m</sub> / (1 + 2(a<sub>cr</sub> − c<sub>min</sub>)/(h − x))
        </>
      }
      inputs={[
        { type: 'section', title: 'Section geometry', note: 'Per-metre strip, working in mm.' },
        { type: 'number', id: 'b', label: 'Width of section, b', unit: 'mm', default: 1000 },
        { type: 'number', id: 'h', label: 'Overall depth, h', unit: 'mm', default: 300 },
        { type: 'number', id: 'cmin', label: 'Clear cover, cmin', unit: 'mm', default: 40 },

        { type: 'section', title: 'Reinforcement' },
        { type: 'number', id: 'phi', label: 'Bar diameter, φ', unit: 'mm', default: 16 },
        { type: 'number', id: 's', label: 'Bar spacing (c/c), s', unit: 'mm', default: 150 },

        { type: 'section', title: 'Loads & materials' },
        { type: 'number', id: 'M', label: 'Service moment, M', unit: 'kN·m / m', default: 60 },
        { type: 'number', id: 'Es', label: 'Steel modulus, Es', unit: 'N/mm²', default: 200000 },
        {
          type: 'select',
          id: 'alpha',
          label: 'Modular ratio, αe',
          default: 15,
          options: [
            { label: 'Long-term, αe = 15', value: 15 },
            { label: 'Short-term, αe = 7.5', value: 7.5 },
          ],
        },
        {
          type: 'select',
          id: 'exposure',
          label: 'Exposure / crack-width limit',
          default: 0.2,
          options: [
            { label: 'Severe (0.2 mm)', value: 0.2 },
            { label: 'Very severe (0.1 mm)', value: 0.1 },
          ],
        },
      ]}
      compute={(v) => {
        const b = +v.b, h = +v.h, cmin = +v.cmin;
        const phi = +v.phi, s = +v.s;
        const M = +v.M * 1e6;            // kNm/m → Nmm/m
        const Es = +v.Es;
        const alpha = +v.alpha;
        const limit = +v.exposure;

        const d = h - cmin - phi / 2;
        const As = (Math.PI * phi * phi / 4) * (b / s);  // mm²/m
        const rho = As / (b * d);

        // Neutral axis depth (cracked transformed section)
        const x = alpha * rho * d * (-1 + Math.sqrt(1 + 2 / (alpha * rho)));
        const z = d - x / 3;
        const sigma_s = M / (As * z);                    // N/mm²

        const eps1 = (sigma_s / Es) * (h - x) / (d - x);
        const eps2 = (b * Math.pow(h - x, 2)) / (3 * Es * As * (d - x));
        const eps_m = Math.max(eps1 - eps2, 0);

        const acr = Math.sqrt(Math.pow(s / 2, 2) + Math.pow(cmin + phi / 2, 2)) - phi / 2;
        const wcr = (3 * acr * eps_m) / (1 + 2 * (acr - cmin) / (h - x));

        const pass = wcr <= limit;

        return [
          { label: 'Effective depth, d', value: fmt(d, 4), unit: 'mm' },
          { label: 'Steel area, As (per m)', value: fmt(As, 4), unit: 'mm²/m' },
          { label: 'Steel ratio, ρ = As/(b·d)', value: (rho * 100).toFixed(3) + '%' },
          { label: 'Neutral axis depth, x', value: fmt(x, 4), unit: 'mm' },
          { label: 'Lever arm, z', value: fmt(z, 4), unit: 'mm' },
          { label: 'Steel stress, σs', value: fmt(sigma_s, 4), unit: 'N/mm²' },
          { label: 'ε1 (uncracked strain)', value: eps1.toExponential(3) },
          { label: 'εm (mean strain)', value: eps_m.toExponential(3) },
          { label: 'acr (distance to bar)', value: fmt(acr, 4), unit: 'mm' },
          {
            label: 'Crack width, wcr',
            value: fmt(wcr, 3),
            unit: 'mm',
            highlight: true,
          },
          {
            label: 'Check',
            value: pass ? `PASS (≤ ${limit} mm)` : `FAIL (> ${limit} mm)`,
            highlight: true,
            note: pass
              ? 'Crack width within allowable limit.'
              : 'Increase steel, reduce spacing, or increase section depth.',
          },
        ];
      }}
      reference={
        <>
          BS 8007:1987 Appendix B, in conjunction with BS 8110-2 §3.8. Modular ratio αe = 15 is the
          standard long-term value for water-retaining work.
        </>
      }
      notes={
        <p>
          Inputs assume a per-metre strip in pure bending with rectangular tension steel. The check
          uses the cracked-section transformed area with αe accounting for creep. Compression steel
          and axial tension are not included — for those cases use a more detailed analysis.
        </p>
      }
    />
  );
}
