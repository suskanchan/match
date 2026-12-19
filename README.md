# Top League Technologies: match

The topleaguetech.com site: the Liren (ajensy) look on the AstroWind architecture.

- Astro 7, Tailwind 4, static output, Cloudflare Pages.
- URLs, redirects, blog routing, sitemap and RSS come from the AstroWind setup (`src/config.yaml`, `src/utils/permalinks.ts`, `public/_redirects`).
- The look lives in `src/assets/styles/liren.css` and `src/components/liren/`. Fonts are self-hosted in `public/fonts/liren/`.

## Run

```sh
npm install
npm run dev          # http://localhost:4321
npm run build
npm run check:permalinks   # after a build: every URL must match scripts/permalinks-baseline.txt
```

## Status

Home page: done (`src/pages/index.astro`, layout `src/layouts/LirenLayout.astro`).
Other pages and the blog still use the AstroWind layout and are restyled next.
