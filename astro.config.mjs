import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import todoReport from './src/lib/todo-report.mjs';

export default defineConfig({
  site: 'https://www.benjamin-mehl.de',
  trailingSlash: 'never',
  build: { format: 'file', inlineStylesheets: 'always' },
  i18n: {
    locales: ['de', 'en'],
    defaultLocale: 'de',
    routing: { prefixDefaultLocale: false, redirectToDefaultLocale: false },
  },
  prefetch: false,
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/og/'),
    }),
    todoReport(),
  ],
});
