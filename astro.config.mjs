// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import svelte from '@astrojs/svelte';
import sitemap from '@astrojs/sitemap';
import { withBlogLastmod } from './sitemap-lastmod.mjs';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

// サイトマップを作る時点(astro:build:done)では各ページの HTML が dist/ に書き出し済み。
// robots に noindex を出しているページ(検索から外した記事など)はサイトマップに載せない。
function isNoindexPage(pageUrl) {
  try {
    const pathname = decodeURIComponent(new URL(pageUrl).pathname);
    const html = readFileSync(join('dist', pathname, 'index.html'), 'utf8');
    return /<meta\s+name="robots"\s+content="[^"]*noindex/i.test(html);
  } catch {
    return false; // 読めないページは従来どおり載せる
  }
}

export default defineConfig({
  site: 'https://carmoneylab.com',
  trailingSlash: 'always',
  vite: {
    plugins: [tailwindcss()]
  },
  integrations: [svelte(), sitemap({ serialize: withBlogLastmod, filter: (page) => !isNoindexPage(page) })]
});
