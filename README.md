# EcomExperts Bundle Builder

A multi-step Bundle Builder built with React + Vite, implementing the Wyze security system configurator.

## Setup

```bash
npm install
npm run dev
```

The app runs at `http://localhost:5173`.

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |

## Features

- Four-step accordion: Cameras, Plan, Sensors, Protection
- Data-driven product cards with variants and quantity steppers
- Live review panel with synchronized quantities
- Totals and savings recalculation
- localStorage persistence 
- Responsive layout

## Architecture

```
src/
  data/products.js          – Product catalog, step config, static items
  hooks/useBundleState.js   – Centralized state via useReducer + derived calculations
  components/
    BundleBuilder.jsx       – Responsive main layout (2 columns on desktop, single column below)
    StepPanel.jsx           – Accordion step (expanded/collapsed)
    ProductCard.jsx         – Horizontal product card with variants
    VariantChip.jsx         – Variant selector chip
    QuantityStepper.jsx     – +/- quantity control
    ReviewPanel.jsx         – Review panel (sticky sidebar on desktop; full-width below)
```

## State Model

- `variantQuantities: Record<string, Record<string, number>>` – qty per variant, per product
- `activeVariants: Record<string, string>` – active variant id per product
- `openStep: number` – which accordion step is expanded (0-3, -1 = all collapsed)
- `reviewItems` and `totals` are derived (not stored)
