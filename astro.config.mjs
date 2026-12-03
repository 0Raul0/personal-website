import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://raulsheth.com',
  trailingSlash: 'ignore',
  integrations: [mdx(), sitemap({ filter: (page) => !/\/opportunities\/?$/.test(page) })],
});
