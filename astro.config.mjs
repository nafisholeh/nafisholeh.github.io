import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://nafisholeh.github.io',
  // Light code theme to sit on the warm paper; the block background comes from the site CSS.
  markdown: { shikiConfig: { theme: 'github-light' } },
});
