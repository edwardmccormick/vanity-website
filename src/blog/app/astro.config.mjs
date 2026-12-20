// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';


// https://astro.build/config
export default defineConfig({
	site: 'https://ted.mccormickhub.com/',
	integrations: [mdx(), sitemap()],
	output: 'static',
	redirects: {
		// Original slug of the harpin post; keep shared links working.
		'/blog/harpin-ai-update': '/blog/harpin-ai-updated-by-the-ai',
	},
	outDir: '../../../blog',
});
