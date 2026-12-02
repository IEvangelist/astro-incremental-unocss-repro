import { defineConfig } from 'unocss';

export default defineConfig({
  rules: [[/^c-([a-z]+)$/, ([, color]) => ({ color })]],
});
