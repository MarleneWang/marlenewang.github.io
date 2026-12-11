import type { APIRoute } from 'astro';
import { fieldPath, fieldRecords } from '../data/field';
import { articleDate, articles, href, pages, projects, routes } from '../data/site';

function escapeXml(value: string) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

export const GET: APIRoute = async ({ site, url }) => {
  const [projectEntries, articleEntries, standalonePages] = await Promise.all([projects(), articles(), pages()]);
  const paths = [
    { path: '' },
    ...routes.map(route => ({ path: `${route}/` })),
    ...projectEntries.map(entry => ({ path: `projects/${entry.id}/` })),
    ...articleEntries.map(entry => ({
      path: `knowledge/${entry.id}/`, modified: articleDate(entry.data.updated ?? entry.data.date),
    })),
    ...fieldRecords.filter(record => record.detailPage).map(record => ({ path: fieldPath(record.id) })),
    ...standalonePages.map(entry => ({ path: `${entry.id}/` })),
  ];
  const entries = paths.map(item => {
    const location = escapeXml(new URL(href(item.path), site ?? url).href);
    const modified = 'modified' in item && item.modified ? `<lastmod>${item.modified}</lastmod>` : '';
    return `  <url><loc>${location}</loc>${modified}</url>`;
  });
  return new Response([
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...entries,
    '</urlset>',
  ].join('\n'), { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
