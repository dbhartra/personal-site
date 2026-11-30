// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
export default defineConfig({
  site: 'https://personal-site.bhartra-d.workers.dev',
  integrations: [sitemap()]
});