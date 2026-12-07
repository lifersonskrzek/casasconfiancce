// @ts-check
import { defineConfig } from 'astro/config';

// Mantém as URLs atuais (ex.: /bot-orcamento.html) e gera HTML estático para o GitHub Pages.
export default defineConfig({
  site: 'https://casasconfiancce.com.br',
  output: 'static',
  trailingSlash: 'never',
  build: {
    format: 'file',
  },
});
