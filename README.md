# Coderhouse — Animated WebGL Hero (work sample)

A live, production-quality reimagining of the [Coderhouse](https://coderhouse.com)
homepage hero, built as a freelance work sample. Full-viewport, fully responsive,
with a three.js (WebGL) centerpiece and framer-motion choreography — on-brand but
more premium than the current flat hero.

**Diseñado por Tobias Brown · muestra de trabajo para Coderhouse**

## Highlights

- **WebGL centerpiece** — an auto-rotating low-poly *wireframe house* (a nod to
  the Coderhouse logo) with glowing orange edges, corner nodes, and a drifting
  field of ~480 warm particles. Gentle mouse parallax (lerped), set inside a deep
  rounded panel with a warm radial glow for contrast on the cream background.
- **Motion** — word-by-word headline reveal, subcopy/CTA staggers, and a
  hand-drawn orange underline swoosh that *draws itself on* under "EN VIVO".
- **Brand-accurate** — cream `#F9F3E9` canvas, ink `#0A0A0A` text, signature
  orange `#FF5C2D`, Anton display + Plus Jakarta Sans body, Spanish copy, and the
  CODERH⌂USE wordmark with a house glyph for the "O".
- **Accessible & polished** — semantic landmarks, skip link, focus-visible rings,
  alt/aria, `prefers-reduced-motion` honored (the 3D renders a single static
  frame), film-grain + radial-glow depth. No console errors, no localStorage.
- **Performant 3D** — `devicePixelRatio` capped at 2, `requestAnimationFrame`,
  `ResizeObserver` for responsive canvas, full GPU resource disposal on unmount.

## Stack

React + TypeScript · Vite · Tailwind CSS 3.4 · three.js · framer-motion

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build      # outputs to dist/
npm run preview    # preview the production build
```

## Deploy (Vercel)

Framework preset **Vite** · build `npm run build` · output `dist`.
A minimal `vercel.json` is included.
