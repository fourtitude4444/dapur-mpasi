import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // URL domain utama untuk SEO, sitemap, dan canonical URL
  site: 'https://dapur-mpasi.vercel.app',
  output: 'static',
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
