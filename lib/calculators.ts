export type Category =
  | 'Structural'
  | 'Pipe Flow'
  | 'Minor Losses'
  | 'Pumps & Pipes'
  | 'Water Supply'
  | 'Open Channel';

export type CalculatorMeta = {
  slug: string;
  title: string;
  short: string;
  description: string;
  category: Category;
  formula?: string;
};

export const calculators: CalculatorMeta[] = [
  // Structural
  {
    slug: 'bs8007-crack-width',
    title: 'BS 8007 — Flexural Crack Width Check',
    short: 'BS 8007 Crack Width',
    category: 'Structural',
    description:
      'Design crack width for flexural cracking in water-retaining concrete structures per BS 8007 / BS 8110.',
    formula: 'wcr = 3·acr·εm / (1 + 2(acr − cmin)/(h − x))',
  },
  {
    slug: 'eurocode-crack-width',
    title: 'Eurocode 2 — Crack Width Check',
    short: 'Eurocode Crack Width',
    category: 'Structural',
    description:
      'Characteristic crack width per EN 1992-1-1 §7.3.4 for reinforced concrete sections in bending.',
    formula: 'wk = sr,max · (εsm − εcm)',
  },

  // Pipe Flow
  {
    slug: 'flow',
    title: 'Flow Calculator (Continuity)',
    short: 'Flow',
    category: 'Pipe Flow',
    description: 'Solve Q = A·V for pipe flow. Enter any two of discharge, velocity, or diameter.',
    formula: 'Q = (π·D² / 4) · V',
  },
  {
    slug: 'head-loss',
    title: 'Head Loss (Darcy–Weisbach)',
    short: 'Head Loss',
    category: 'Pipe Flow',
    description:
      'Friction head loss in pressurised pipes using Darcy–Weisbach with Swamee–Jain friction factor.',
    formula: 'hf = f · (L/D) · V² / (2g)',
  },
  {
    slug: 'hazen-williams',
    title: 'Hazen–Williams Head Loss',
    short: 'Hazen–Williams',
    category: 'Pipe Flow',
    description:
      'Friction head loss for water in pipes using the empirical Hazen–Williams formula.',
    formula: 'hf = 10.67 · L · Q^1.852 / (C^1.852 · D^4.87)',
  },
  {
    slug: 'reynolds-number',
    title: 'Reynolds Number',
    short: 'Reynolds Number',
    category: 'Pipe Flow',
    description: 'Classify flow as laminar, transitional, or turbulent.',
    formula: 'Re = V·D / ν',
  },

  // Minor losses
  {
    slug: 'minor-loss-entrance',
    title: 'Minor Loss — Entrance',
    short: 'Entrance Loss',
    category: 'Minor Losses',
    description: 'Head loss at the entrance from a reservoir/tank into a pipe.',
    formula: 'hL = K · V² / (2g)',
  },
  {
    slug: 'minor-loss-exit',
    title: 'Minor Loss — Exit',
    short: 'Exit Loss',
    category: 'Minor Losses',
    description: 'Head loss at pipe exit to a reservoir (full velocity head lost, K = 1).',
    formula: 'hL = V² / (2g)',
  },
  {
    slug: 'minor-loss-sudden-contraction',
    title: 'Minor Loss — Sudden Contraction',
    short: 'Sudden Contraction',
    category: 'Minor Losses',
    description: 'Head loss for abrupt pipe contraction from D1 to D2.',
    formula: 'hL = Kc · V2² / (2g)',
  },
  {
    slug: 'minor-loss-sudden-enlargement',
    title: 'Minor Loss — Sudden Enlargement',
    short: 'Sudden Enlargement',
    category: 'Minor Losses',
    description: 'Borda–Carnot loss for sudden pipe enlargement.',
    formula: 'hL = (V1 − V2)² / (2g)',
  },
  {
    slug: 'minor-loss-gradual-contraction',
    title: 'Minor Loss — Gradual Contraction',
    short: 'Gradual Contraction',
    category: 'Minor Losses',
    description: 'Head loss for a conical reducer based on cone half-angle.',
    formula: 'hL = K(θ) · V2² / (2g)',
  },
  {
    slug: 'minor-loss-gradual-enlargement',
    title: 'Minor Loss — Gradual Enlargement',
    short: 'Gradual Enlargement',
    category: 'Minor Losses',
    description: 'Diffuser head loss based on cone angle and area ratio.',
    formula: 'hL = Cl(θ) · (V1 − V2)² / (2g)',
  },

  // Pumps & Pipes
  {
    slug: 'pump-power',
    title: 'Pump Power',
    short: 'Pump Power',
    category: 'Pumps & Pipes',
    description: 'Required pump shaft power for a given discharge and total head.',
    formula: 'P = ρ·g·Q·H / η',
  },
  {
    slug: 'water-hammer',
    title: 'Water Hammer Pressure (Joukowsky)',
    short: 'Water Hammer',
    category: 'Pumps & Pipes',
    description: 'Pressure surge from sudden valve closure for rigid and elastic pipes.',
    formula: 'ΔP = ρ·c·ΔV',
  },
  {
    slug: 'pe100-pipe-cost',
    title: 'PE 100 Pipe Cost',
    short: 'PE 100 Cost',
    category: 'Pumps & Pipes',
    description:
      'Material cost estimate for HDPE PE 100 pipe based on outer diameter, pressure rating, and current Nepal market rate per kg.',
  },

  // Water Supply
  {
    slug: 'population-forecast',
    title: 'Population Forecast',
    short: 'Population Forecast',
    category: 'Water Supply',
    description:
      'Forecast design population using arithmetic, geometric, and incremental increase methods.',
  },
  {
    slug: 'per-capita-demand',
    title: 'Per Capita Water Demand',
    short: 'Per Capita Demand',
    category: 'Water Supply',
    description:
      'Total water demand including domestic, commercial, institutional, fire, and losses. Nepal default 135 LPCD.',
  },
  {
    slug: 'slow-sand-filter',
    title: 'Slow Sand Filter Area',
    short: 'Slow Sand Filter',
    category: 'Water Supply',
    description: 'Filter bed area for a slow sand filter from design flow and filtration rate.',
    formula: 'A = Q / v',
  },
  {
    slug: 'rapid-sand-filter',
    title: 'Rapid Sand Filter Area',
    short: 'Rapid Sand Filter',
    category: 'Water Supply',
    description: 'Filter bed area and number of beds for a rapid gravity sand filter.',
    formula: 'A = Q / v',
  },
  {
    slug: 'chlorine-dose',
    title: 'Chlorine Dose',
    short: 'Chlorine Dose',
    category: 'Water Supply',
    description:
      'Mass of chlorine or bleaching powder required per day for disinfection of a water supply.',
  },
  {
    slug: 'detention-time',
    title: 'Detention Time',
    short: 'Detention Time',
    category: 'Water Supply',
    description: 'Hydraulic detention time in a tank or basin for a given volume and flow.',
    formula: 't = V / Q',
  },

  // Open Channel
  {
    slug: 'mannings',
    title: "Manning's Open Channel Flow",
    short: "Manning's Flow",
    category: 'Open Channel',
    description:
      "Flow in open channels (rectangular, trapezoidal, circular) using Manning's equation.",
    formula: 'V = (1/n) · R^(2/3) · S^(1/2)',
  },
];

export const categoryOrder: Category[] = [
  'Structural',
  'Pipe Flow',
  'Minor Losses',
  'Pumps & Pipes',
  'Water Supply',
  'Open Channel',
];

export function calcBySlug(slug: string): CalculatorMeta | undefined {
  return calculators.find((c) => c.slug === slug);
}

export function calcsByCategory(): Record<Category, CalculatorMeta[]> {
  const out = {} as Record<Category, CalculatorMeta[]>;
  for (const cat of categoryOrder) out[cat] = [];
  for (const c of calculators) out[c.category].push(c);
  return out;
}
