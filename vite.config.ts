import { defineConfig } from 'vite';
import { localeFor } from './src/i18n/locales.ts';
import { renderHead, renderPage } from './src/sections/render.ts';

export default defineConfig({
  base: './',
  build: {
    target: 'es2022',
    chunkSizeWarningLimit: 800,
    rollupOptions: { input: { en: 'index.html', uk: 'uk/index.html', ru: 'ru/index.html', nl: 'nl/index.html' } },
  },
  plugins: [
    {
      name: 'static-sections',
      transformIndexHtml: {
        order: 'pre',
        handler: (html, { path }) => {
          const locale = localeFor(path);
          return html
            .replace('<!--head-->', () => renderHead(locale))
            .replace('<div id="app"></div>', () => `<div id="app">${renderPage(locale)}</div>`);
        },
      },
    },
  ],
});
