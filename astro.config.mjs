import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://nafisholeh.github.io',
  // Light code theme; the block background comes from the site CSS.
  markdown: { shikiConfig: { theme: 'github-light' } },
});
