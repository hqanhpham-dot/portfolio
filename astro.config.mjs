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
});
