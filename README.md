# Slake Water Inc. — Next.js Website

Production Next.js (App Router, React 19, TypeScript, Tailwind CSS v4) web application for **Slake Water Inc.**, based on [slakewater.com](https://slakewater.com/).

## Features

- **Home (`/`)**: Hero showcase, intro routine statement, 3 water product cards (Alkaline `$17.00`, Reverse Osmosis `$14.00`, Distilled `$19.00` with equipment-spec callout), Everyday Uses + household estimate, 4-step How Ordering Works guide, Hydration & Sustainability cards, and CTA banner.
- **Online Order Page (`/order` & `/contactus` redirect)**:
  - Supports `?water=alkaline`, `?water=ro`, and `?water=distilled` pre-selection (defaults to 7 bottles).
  - Mix-and-match bottle quantity steppers (`0–99`) with live 7-bottle minimum progress bar and delivered subtotal.
  - Structured delivery address form (Home/Business toggle, street address, unit/suite/buzzer, city, postal code, preferred weekday, notes) and contact details.
- **Order Intake API (`POST /api/orders`)**: Validates quantities, 7-bottle minimum, and required delivery/contact fields server-side and returns an itemized order confirmation (`SLK-XXXXXX`).

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Scripts

- `npm run dev` — Start local development server
- `npm run build` — Build optimized production bundle
- `npm run start` — Serve the production build
- `npm run lint` — Run ESLint checks
