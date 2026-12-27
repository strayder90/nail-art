import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig, fontProviders } from 'astro/config';

// Small font files with only the letters Serbian needs. All are under the SIL Open Font License.
const font = (name, cssVariable, fallbacks, files) => ({
  provider: fontProviders.local(),
  name,
  cssVariable,
  fallbacks,
  options: {
    variants: files.map(([weight, file]) => ({ weight, style: 'normal', src: [`./src/assets/fonts/${file}.woff2`] })),
  },
});

export default defineConfig({
  site: 'https://nail-art-97.web.app',
  output: 'static',
  fonts: [
    font('Noto Serif Display', '--font-noto', ['serif'], [[400, 'noto-serif-display-400']]),
    font('Rosario', '--font-rosario', ['sans-serif'], [[400, 'rosario-400'], [600, 'rosario-600']]),
    font('Allison', '--font-allison', ['cursive'], [[400, 'allison-400']]),
  ],
  build: { inlineStylesheets: 'always' },
  integrations: [react()],
  devToolbar: { enabled: false },
  vite: { plugins: [tailwindcss()] },
});
