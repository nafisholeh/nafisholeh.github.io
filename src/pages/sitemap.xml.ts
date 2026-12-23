import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

export const GET: APIRoute = async ({ site }) => {
  const notes = await getCollection('notes');
  const paths = [
    '/',
    '/career/',
    ...(notes.length ? ['/notes/'] : []),
    ...(await getCollection('work')).map((w) => `/work/${w.id}/`),
    ...notes.map((n) => `/notes/${n.id}/`),
  ];
  const urls = paths.map((p) => `<url><loc>${new URL(p, site)}</loc></url>`).join('');

  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`, {
    headers: { 'Content-Type': 'application/xml' },
  });
};
