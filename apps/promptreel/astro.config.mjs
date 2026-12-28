// @ts-check
import { satteri } from '@astrojs/markdown-satteri';
import { defineConfig } from 'astro/config';
import { externalLinks } from './src/lib/external-links.mjs';

export default defineConfig({
  site: 'https://www.tryedgegrowth.com',
  base: '/promptreel',
  // Files land under dist/promptreel/, so the folder matches the public URL and Vercel needs no path rewriting.
  outDir: './dist/promptreel',
  trailingSlash: 'always',
  markdown: {
    processor: satteri({ hastPlugins: [externalLinks] }),
    shikiConfig: { theme: 'github-dark' },
  },
});
