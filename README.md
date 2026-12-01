# lottie-site

Website for the Lottie app: landing, privacy policy (`/privacidad`) and support (`/soporte`). Built with Astro, deployed to GitHub Pages at `https://lottie.fernandoyovera.com`.

## Develop

```sh
pnpm install
pnpm dev      # http://localhost:4321
pnpm build    # output in dist/
```

Shared facts (contact email, policy date, app version) live in `src/site.ts`.

## Publish

1. Push this folder to a GitHub repository (branch `main`).
2. In the repository: **Settings → Pages → Source: GitHub Actions**. The workflow in `.github/workflows/deploy.yml` builds and deploys on every push.
3. At your DNS provider, add a `CNAME` record: `lottie` → `<github-user>.github.io`.
4. Back in **Settings → Pages**, set the custom domain to `lottie.fernandoyovera.com` (already in `public/CNAME`) and enable **Enforce HTTPS** once the certificate is issued.

## Before using it in Google Play

- Set `contactEmail` in `src/site.ts`.
- Keep the policy in sync with what the app does (`Acerca de` in the app shows the same summary).
