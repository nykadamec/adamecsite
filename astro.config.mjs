// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://adamec.site',
  i18n: {
    defaultLocale: 'cs',
    locales: ['cs', 'en'],
    routing: {
      prefixDefaultLocale: true,
    },
  },
  integrations: [
		sitemap({
			i18n: {
				defaultLocale: 'cs',
				locales: {
					cs: 'cs-CZ',
					en: 'en-US',
				},
			},
		}),
	],
});
