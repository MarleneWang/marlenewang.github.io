import { defineConfig } from 'astro/config';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import remarkGfm from 'remark-gfm';

export default defineConfig({
  site: process.env.SITE_URL || 'https://marlenewang.github.io',
  base: process.env.SITE_BASE || '/',
  trailingSlash: 'always',
  markdown: { remarkPlugins: [remarkGfm, remarkMath], rehypePlugins: [rehypeKatex] },
});
