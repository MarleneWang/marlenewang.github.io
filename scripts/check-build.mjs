import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { canPublishFieldRecord } from '../src/data/field-publication.mjs';

const base = ('/' + (process.env.SITE_BASE || '')).replace(/^\/+|\/+$/g, '');
const prefix = base ? `/${base}/` : '/';
const root = resolve('dist');
const field = JSON.parse(readFileSync(new URL('../src/data/field-records.json', import.meta.url), 'utf8'));
const engineering = 'images/engineering';
const approvedAssets = new Set();
const fieldCategories = new Set(field.categories.map(category => category.name));
const fieldIds = new Set();
for (const record of field.records) {
  assert(/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(record.id) && !fieldIds.has(record.id),
    `Invalid or duplicate field record ID: ${record.id}`);
  fieldIds.add(record.id);
  assert(fieldCategories.has(record.category), `Unknown field category: ${record.category}`);
}
for (const record of field.records.filter(canPublishFieldRecord)) {
  assert(record.images.length > 0 || record.detailPage, `Published field record has no display content: ${record.id}`);
  for (const photo of record.images) {
    const sources = [photo.path, ...(photo.variants?.map(variant => variant.path) ?? [])];
    if (photo.thumbnail) sources.push(photo.thumbnail);
    for (const source of sources) {
      assert(/^images\/engineering\/(?:[a-z0-9_-]+\/)*[a-z0-9_-]+\.[a-z0-9]+$/.test(source),
        `Invalid engineering asset path: ${source}`);
      assert(existsSync(join(root, source)) && statSync(join(root, source)).isFile(),
        `Missing approved engineering image: ${source}`);
      approvedAssets.add(source);
    }
  }
}
const engineeringRoot = join(root, engineering);
if (existsSync(engineeringRoot)) {
  for (const entry of readdirSync(engineeringRoot, { recursive: true })) {
    if (statSync(join(engineeringRoot, entry)).isDirectory()) continue;
    assert(approvedAssets.has(`${engineering}/${entry.replaceAll('\\', '/')}`),
      `Engineering image lacks publication approval: ${entry}`);
  }
}
for (const file of ['.nojekyll', '404.html', 'sitemap.xml', 'robots.txt']) {
  assert(existsSync(join(root, file)), `Missing ${file}`);
}
for (const route of ['', 'about', 'experience', 'education', 'expertise', 'projects', 'certifications', 'knowledge', 'interests', 'contact', 'cv', 'zh']) {
  assert(existsSync(join(root, route, 'index.html')), `Missing route: ${route || '/'}`);
}
const pages = readdirSync(root, { recursive: true }).filter(path => path.endsWith('.html'));
const documents = new Map(pages.map(page => [join(root, page), readFileSync(join(root, page), 'utf8')]));
for (const [page, html] of documents) {
  const pathname = page.slice(root.length + 1).replace(/index\.html$/, '');
  const pageUrl = `https://local.invalid${prefix}${pathname}`;
  for (const [, raw] of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    if (/^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(raw)) continue;
    const url = new URL(raw.replaceAll('&amp;', '&'), pageUrl);
    assert(url.pathname.startsWith(prefix), `${pathname}: path escapes base prefix: ${raw}`);
    const resource = join(root, decodeURIComponent(url.pathname.slice(prefix.length)));
    const target = existsSync(resource) && statSync(resource).isDirectory() ? join(resource, 'index.html') : resource;
    assert(existsSync(target) && statSync(target).isFile(), `${pathname}: missing ${raw}`);
    if (url.hash && documents.has(target)) {
      const fragment = decodeURIComponent(url.hash.slice(1));
      const anchored = [...documents.get(target).matchAll(/\sid="([^"]+)"/g)].some(([, id]) => id === fragment);
      assert(anchored, `${pathname}: missing anchor ${raw}`);
    }
  }
}
console.log(`Checked ${pages.length} HTML files, local links, anchors, assets, and SEO files at ${prefix}`);
