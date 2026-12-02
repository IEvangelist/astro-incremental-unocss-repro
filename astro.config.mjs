import { defineConfig } from 'astro/config';
import UnoCSS from 'unocss/astro';

export default defineConfig({
  integrations: [UnoCSS({ injectReset: false })],
  build: { inlineStylesheets: 'never' },
  experimental: { incrementalBuild: true },
});
