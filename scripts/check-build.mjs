import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const base = ('/' + (process.env.SITE_BASE || '')).replace(/^\/+|\/+$/g, '');
const prefix = base ? `/${base}/` : '/';
const root = resolve('dist');
assert(existsSync(join(root, '.nojekyll')), 'Missing .nojekyll');
for (const route of ['', 'about', 'experience', 'education', 'expertise', 'projects', 'certifications', 'knowledge', 'interests', 'contact', 'zh']) {
  assert(existsSync(join(root, route, 'index.html')), `Missing route: ${route || '/'}`);
}
const pages = readdirSync(root, { recursive: true }).filter(path => path.endsWith('.html'));
for (const page of pages) {
  const html = readFileSync(join(root, page), 'utf8');
  const pageUrl = `https://local.invalid${prefix}${page.replace(/index\.html$/, '')}`;
  for (const [, raw] of html.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
    if (raw.startsWith('#') || /^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(raw)) continue;
    const url = new URL(raw.replaceAll('&amp;', '&'), pageUrl);
    assert(url.pathname.startsWith(prefix), `${page}: path escapes base prefix: ${raw}`);
    const target = join(root, decodeURIComponent(url.pathname.slice(prefix.length)));
    assert(existsSync(target) || existsSync(join(target, 'index.html')), `${page}: missing ${raw}`);
  }
}
console.log(`Checked ${pages.length} HTML files, internal links, assets, and .nojekyll at ${prefix}`);
