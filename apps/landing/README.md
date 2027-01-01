# IT Park Qoraqalpog‘iston: landing (konsept)

Vite + React. Animatsiya: GSAP ScrollTrigger, yumshoq scroll: Lenis.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # dist/
npm test         # kalkulyator hisobi
```

| Nima | Qayerda |
|---|---|
| Matnlar, havolalar | `src/data/content.js` |
| Kalkulyator qoidasi (35%, 1/2/3%) | `src/lib/eligibility.js` |
| Bo‘limlar va ularning animatsiyasi | `src/sections/` |
| Bino qavatlari koordinatasi | `src/lib/towerGeometry.js` |
| Ranglar, umumiy uslub | `src/index.css` |

Animatsiya uzunligi: har bo‘limdagi `end: '+=190%'` (ekran balandligiga nisbatan). Katta qiymat = sekinroq.

`bg.webp` almashtirilsa, `cut.webp`, `tower-dusk.webp`, `tower-lit.webp` ham qayta tayyorlanishi kerak:
ular bitta suratdan, bitta koordinatada olingan.
