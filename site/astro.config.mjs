import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Static build; output format 'file' pairs with Vercel cleanUrls so that
// /courses/pmp serves courses/pmp.html and /about/index serves about/index.html.
export default defineConfig({
  site: 'https://www.cadmasters.org',
  output: 'static',
  format: 'file',
  trailingSlash: 'ignore',
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
