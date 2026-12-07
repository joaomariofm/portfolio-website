import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // Astro 7 defaults to "jsx", which drops whitespace around line breaks
  // between text and inline tags (e.g. "Desenvolvedor<span>Frontend</span>").
  compressHTML: true,
  vite: {
    plugins: [tailwindcss()],
  },
});
