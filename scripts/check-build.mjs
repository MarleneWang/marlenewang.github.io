import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';

const base = ('/' + (process.env.SITE_BASE || '')).replace(/^\/+|\/+$/g, '');
const prefix = base ? `/${base}/` : '/';
const root = resolve('dist');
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
