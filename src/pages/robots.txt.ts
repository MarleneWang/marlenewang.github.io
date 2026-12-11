import type { APIRoute } from 'astro';
import { href } from '../data/site';

export const GET: APIRoute = ({ site, url }) => new Response(
  `User-agent: *\nAllow: /\nSitemap: ${new URL(href('sitemap.xml'), site ?? url).href}\n`,
  { headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
);
