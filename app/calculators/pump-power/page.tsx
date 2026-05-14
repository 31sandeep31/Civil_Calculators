'use client';

import Calculator, { fmt } from '@/components/Calculator';

export default function PumpPower() {
  return (
    <Calculator
      title="Pump Power"
      category="Pumps & Pipes"
      description="Shaft power required to lift a given discharge against a total dynamic head. Total head should include static lift, friction losses, and minor losses."
      formula={<>P = ρ · g · Q · H / η</>}
      inputs={[
        { type: 'number', id: 'Q', label: 'Discharge, Q', unit: 'L/s', default: 50 },
        { type: 'number', id: 'H', label: 'Total dynamic head, H', unit: 'm', default: 30 },
        { type: 'number', id: 'eta_p', label: 'Pump efficiency, ηp', unit: '%', default: 70, min: 1, max: 100 },
        { type: 'number', id: 'eta_m', label: 'Motor efficiency, ηm', unit: '%', default: 90, min: 1, max: 100 },
        { type: 'number', id: 'rho', label: 'Fluid density, ρ', unit: 'kg/m³', default: 1000 },
      ]}
      compute={(v) => {
        const Q = +v.Q / 1000;       // m³/s
        const H = +v.H;
        const eta_p = +v.eta_p / 100;
        const eta_m = +v.eta_m / 100;
        const rho = +v.rho;
        const g = 9.81;

        const P_hyd = rho * g * Q * H;            // W (water power)
        const P_shaft = P_hyd / eta_p;            // W
        const P_input = P_shaft / eta_m;          // W (electrical input)

        return [
          { label: 'Water (hydraulic) power', value: fmt(P_hyd / 1000, 4), unit: 'kW' },
          { label: 'Shaft (brake) power', value: fmt(P_shaft / 1000, 4), unit: 'kW', highlight: true },
          { label: 'Electrical input power', value: fmt(P_input / 1000, 4), unit: 'kW' },
          { label: 'Shaft power (HP)', value: fmt(P_shaft / 745.7, 4), unit: 'HP' },
          { label: 'Recommend pump rating', value: fmt((P_shaft / 745.7) * 1.15, 3), unit: 'HP', note: 'Approximate 15% margin on shaft HP.' },
        ];
      }}
      reference="Standard hydraulic pump formula. ηp typical for centrifugal water pumps: 60–80%."
    />
  );
}
