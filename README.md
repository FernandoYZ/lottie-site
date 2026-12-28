<p align="center">
  <img src="public/favicon.svg" alt="Lottie" width="88">
</p>

<h1 align="center">lottie-site</h1>

<p align="center">
  Website for <a href="https://github.com/FernandoYZ/lottie-app">Lottie</a>, a private period tracker for Android.<br>
  <a href="https://lottie.fernandoyovera.com"><b>lottie.fernandoyovera.com</b></a>
</p>

<p align="center">
  <img src="public/og.png" alt="Lottie website preview" width="720">
</p>

## Quick start

```sh
pnpm install
pnpm dev      # http://localhost:4321
pnpm build    # static output in dist/
```

Every push to `main` builds and deploys to GitHub Pages through `.github/workflows/deploy.yml`.

## After each Lottie release

Bump `appVersion` and `releaseDate` in [`src/site.ts`](src/site.ts). The download links, the structured data and the sitemap follow it.

## Pages

| Route | File | Content |
|-------|------|---------|
| `/` | `src/pages/index.astro` | Landing: hero, cycle phases, features, FAQ |
| `/privacidad/` | `src/pages/privacidad.astro` | Privacy policy |
| `/soporte/` | `src/pages/soporte.astro` | Support |
| `/robots.txt`, `/sitemap.xml` | `src/pages/*.ts` | Generated from `src/site.ts` |

## Where things live

| What | Where |
|------|-------|
| Shared facts (version, contact email, policy date, repo) | `src/site.ts` |
| Layout, meta tags, canonical URL, Open Graph | `src/layouts/Base.astro` |
| Palette and type (mirrors the app's `ui/theme/Color.kt`) | `src/styles/global.css` |
| Fonts: Fraunces (display) and Nunito (text), self-hosted | `public/fonts/` |
| Brand symbol and app icons | `public/favicon.svg`, `favicon.ico`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png` |
| Share image (1200×630) | `public/og.png` |
| Hero screenshot (Home screen) | `public/inicio.webp` |

## SEO

- Each page sets its title and description through `Base.astro`, which adds the canonical URL plus Open Graph and Twitter tags.
- The home page adds `WebSite`, `MobileApplication` and `FAQPage` JSON-LD.
- URLs end with a slash (`trailingSlash: 'always'`): GitHub Pages redirects `/x` to `/x/`, so canonical URLs and the sitemap must match.

## Hosting

Custom domain `lottie.fernandoyovera.com` (see `public/CNAME`), served by GitHub Pages with **Source: GitHub Actions** and HTTPS enforced. DNS: a `CNAME` record `lottie` → `<github-user>.github.io`.

## Keep in sync

- The privacy policy must match what the app does; the app's **Acerca de** screen shows the same summary.
- `contactEmail` in `src/site.ts` is still empty: set it before publishing a support mailbox.

## License

Copyright (C) 2026 Fernando Yovera

The site's code is free software under the [GNU GPL, version 3](LICENSE) (`GPL-3.0-only`), the same license as the app, with no warranty.

These resources keep their own license:

- Fonts Fraunces (The Fraunces Project Authors) and Nunito (The Nunito Project Authors): [SIL Open Font License 1.1](https://openfontlicense.org).
- The app screenshots show Solar icons, by 480 Design: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
