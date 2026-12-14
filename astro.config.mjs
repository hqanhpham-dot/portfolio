// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

// SITE_URL is set to the final pages.dev address before deployment.
export default defineConfig({
  site: process.env.SITE_URL || 'https://pham-hoang-quynh-anh.pages.dev',
  integrations: [mdx(), sitemap()],
  build: { format: 'directory' },
  trailingSlash: 'ignore',
  // Content-Security-Policy as a <meta> tag, with hashes for every inline script and style Astro emits.
  security: { csp: true },
});
