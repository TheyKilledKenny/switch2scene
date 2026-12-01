import { defineConfig } from 'astro/config';
export default defineConfig({
  site: 'https://theykilledkenny.github.io',
  base: '/switch2scene',
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
});
