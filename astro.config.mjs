// @ts-check
import { defineConfig } from 'astro/config';

// Served by GitHub Pages on a custom subdomain (see public/CNAME).
export default defineConfig({
  site: 'https://lottie.fernandoyovera.com',
  // GitHub Pages serves /privacidad/ and redirects /privacidad to it, so links and canonical URLs use the slash.
  trailingSlash: 'always',
});
