import type { APIRoute } from 'astro';
import { smallFavoritesSection, travelSection } from '../data/off-the-clock';
import { site } from '../data/site';
import { placesLived, placesVisited } from '../data/travel';

const sectionSlugs = ['food', travelSection.slug, smallFavoritesSection.slug];

const storyPaths = [...placesVisited, ...placesLived].flatMap(({ notes }) =>
  (notes ?? []).map(({ slug }) => `/off-the-clock/travel/${slug}/`),
);

const paths = [
  '/',
  '/off-the-clock/',
  ...sectionSlugs.map((slug) => `/off-the-clock/${slug}/`),
  ...storyPaths,
];

const urls = [...new Set(paths)].map((path) => `  <url><loc>${new URL(path, site.siteUrl).href}</loc></url>`);

export const GET: APIRoute = () => new Response(
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>
`,
  { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
);
