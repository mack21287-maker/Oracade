# Muhammad Saffan — Oracade

Cinematic dark Web3D personal site.

## Stack
Vite · React · TypeScript · Three.js (@react-three/fiber, @react-three/drei) · framer-motion · plain CSS

## Run locally

```bash
npm install
npm run dev
```

Then open http://localhost:5173

## Build

```bash
npm run build     # output: dist/
npm run preview
```

## Deploy
Vercel, zero config — framework `vite`, build `npm run build`, output `dist` (already set in `vercel.json`).

## Notes
- Photo lives at `public/saffan.jpg` and is used for the hero and the Open Graph image.
- The 3D scene is a lazy-loaded chunk mounted after first paint; pixel ratio capped at 2; particle count drops on mobile.
- `prefers-reduced-motion` disables the tilt, the particle drift, the camera parallax and all entrance animation.
- The previous static site is kept in `legacy/`.
