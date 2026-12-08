import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://applefell.github.io',
  output: 'static',
  integrations: [sitemap()],
  markdown: {
    shikiConfig: { theme: 'vitesse-dark', wrap: false },
  },
});
