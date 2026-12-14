import type { APIRoute } from 'astro';
import { pages, site as facts } from '../site';

/** The three pages, written by hand: no sitemap dependency for a site this small. */
export const GET: APIRoute = ({ site }) => {
  const urls = pages
    .map(
      (page) =>
        `  <url>\n    <loc>${new URL(page.href, site)}</loc>\n    <lastmod>${facts.releaseDate}</lastmod>\n  </url>`,
    )
    .join('\n');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
};
