import { defineConfig } from 'vite';
import { en } from './src/i18n/en.ts';
import { nl } from './src/i18n/nl.ts';
import { renderHead, renderPage } from './src/sections/render.ts';

export default defineConfig({
  base: './',
  build: {
    target: 'es2022',
    chunkSizeWarningLimit: 800,
    rollupOptions: { input: { en: 'index.html', nl: 'nl/index.html' } },
  },
  plugins: [
    {
      name: 'static-sections',
      transformIndexHtml: {
        order: 'pre',
        handler: (html, { path }) => {
          const locale = path.startsWith('/nl/') ? nl : en;
          return html
            .replace('<!--head-->', () => renderHead(locale))
            .replace('<div id="app"></div>', () => `<div id="app">${renderPage(locale)}</div>`);
        },
      },
    },
  ],
});
