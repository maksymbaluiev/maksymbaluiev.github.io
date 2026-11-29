// sitemap.xml: список сторінок для Google і Bing. Нові проєкти додаються самі.
// Заглушки (Blog, 404) сюди не входять.
import type { APIRoute } from 'astro';
import { getProjects } from '../lib/projects';

export const GET: APIRoute = async ({ site }) => {
  const projects = await getProjects();
  const today = new Date().toISOString().slice(0, 10);
  const pages = ['/', '/about/', ...projects.map((p) => `/work/${p.id}/`)];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map((p) => `  <url><loc>${new URL(p, site)}</loc><lastmod>${today}</lastmod></url>`).join('\n')}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
