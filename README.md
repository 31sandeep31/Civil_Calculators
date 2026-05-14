# calculator.sandeepkafle.com.np

Civil & water-supply engineering calculators tuned for design practice in Nepal.

## Stack

- **Next.js 14** (App Router) with **TypeScript**
- **Tailwind CSS** for styling
- **Static export** — produces plain HTML in `out/` that hosts on any web server (shared cPanel, Netlify, Vercel, GitHub Pages, etc.)

## Local development

```bash
npm install
npm run dev
# → http://localhost:3000
```

## Production build

```bash
npm run build
```

This produces a fully static site in the `out/` folder. Upload the **contents of `out/`** to the document root of the subdomain `calculator.sandeepkafle.com.np`.

## Adding a new calculator

1. Add an entry to `lib/calculators.ts` (slug, title, category, etc.). This drives the home page card and the sidebar.
2. Create `app/calculators/<slug>/page.tsx`. For most calcs you just reuse `<Calculator />` and provide an array of `inputs` and a `compute` function — see existing pages for examples.
3. That's it. The sidebar and home page pick it up automatically.

## Calculator list

### Structural
- BS 8007 Flexural Crack Width
- Eurocode 2 Crack Width

### Pipe Flow
- Flow (continuity)
- Head Loss — Darcy–Weisbach
- Hazen–Williams
- Reynolds Number

### Minor Losses
- Entrance, Exit
- Sudden Contraction, Sudden Enlargement
- Gradual Contraction, Gradual Enlargement

### Pumps & Pipes
- Pump Power
- Water Hammer (Joukowsky)
- PE 100 Pipe Cost

### Water Supply
- Population Forecast
- Per Capita Demand
- Slow Sand Filter Area
- Rapid Sand Filter Area
- Chlorine Dose
- Detention Time

### Open Channel
- Manning's Equation
