# ZTverse Studios — Website

Next.js 14 (App Router) + TypeScript + Tailwind CSS + Framer Motion.

## Design tokens
- Background `#0A0A12`, surface `#12121C`
- Accent violet `#7C6BFF`, accent cyan `#29F1D9`
- Display font: Space Grotesk · Body: Inter · Mono/labels: JetBrains Mono
- Signature element: the "Zeta wave" — a self-drawing SVG line referencing the Z in ZTverse, used in the hero.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Structure

```
app/
  layout.tsx       – fonts, metadata
  page.tsx          – assembles all sections
  globals.css       – tokens, utility classes, reduced-motion support
components/
  Nav.tsx, Hero.tsx, Vision.tsx, Services.tsx,
  Products.tsx, StackMarquee.tsx, Contact.tsx, Footer.tsx,
  ZetaWave.tsx, Reveal.tsx
```

## Editing content
- Copy lives directly inside each component in `components/`.
- Services list: `components/Services.tsx`
- Future products list: `components/Products.tsx`
- Contact email: `components/Contact.tsx`

## Deploy
Built for Firebase Hosting (per the stack) via `next build && next export`-style
static export, or deploy directly to Vercel with zero config. For Firebase:

```bash
npm run build
firebase init hosting   # set public dir to "out", framework-aware hosting recommended
firebase deploy
```
