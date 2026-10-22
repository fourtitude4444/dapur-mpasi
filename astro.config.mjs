import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

import os from 'node:os';
import path from 'node:path';

// https://astro.build/config
export default defineConfig({
  // URL domain utama untuk SEO, sitemap, dan canonical URL
  site: 'https://dapur-mpasi.vercel.app',
  output: 'static',
  vite: {
    // Arahkan cache Vite ke temp folder sistem agar tidak terkunci oleh Microsoft OneDrive sync
    cacheDir: path.resolve(os.tmpdir(), 'vite-cache-dapur-mpasi'),
    server: {
      watch: {
        usePolling: true,
      },
    },
  },
  integrations: [
    tailwind({
      applyBaseStyles: false,
    }),
    sitemap({
      filter: (page) => !page.includes('/404'),
      serialize(item) {
        item.changefreq = 'weekly';
        item.priority = 0.8;
        item.lastmod = new Date();
        return item;
      },
    }),
  ],
});
