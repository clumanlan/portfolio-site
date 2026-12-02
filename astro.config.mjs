// @ts-check
import { defineConfig } from 'astro/config';

import mdx from '@astrojs/mdx';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://clumanlan.com',
  redirects: {
    '/blog': '/writing',
    '/blog/[slug]': '/writing/[slug]',
  },
  integrations: [mdx(), react(), sitemap()],

  vite: {
    plugins: [tailwindcss()],
    resolve: {
      alias: {
        '@blog': new URL('./src/content/blog', import.meta.url).pathname,
      },
    },
  }
});