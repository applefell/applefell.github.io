import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://applefell.fyi',
  output: 'static',
  build: { inlineStylesheets: 'always' },
  integrations: [sitemap()],
  markdown: {
    shikiConfig: { theme: 'vitesse-dark', wrap: false },
  },
});
