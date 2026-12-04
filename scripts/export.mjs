import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { createServer } from 'vite';
import react from '@vitejs/plugin-react';
import { pages, siteUrl } from '../src/data/projects.js';

const output = 'dist';
const template = await readFile(join(output, 'index.html'), 'utf8');
const server = await createServer({
  configFile: false,
  plugins: [react()],
  appType: 'custom',
  server: { middlewareMode: true, ws: false, watch: null },
});

const entities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
const escape = (value) => value.replace(/[&<>"']/g, (character) => entities[character]);

function metadata(page) {
  const title = escape(page.title);
  const description = escape(page.description);
  const url = siteUrl + page.path;
  const image = siteUrl + '/social-preview.png';
  const alt = 'Jordi Lopez. Firmware, wearables, and edge AI. INT8 fault research, Owell scheduled valve control, and PhysioRecovery for Garmin.';
  return [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    page.path === '/404.html' ? '<meta name="robots" content="noindex" />' : `<link rel="canonical" href="${url}" />`,
    '<meta property="og:type" content="website" />',
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:image" content="${image}" />`,
    '<meta property="og:image:width" content="1200" />',
    '<meta property="og:image:height" content="630" />',
    `<meta property="og:image:alt" content="${alt}" />`,
    '<meta name="twitter:card" content="summary_large_image" />',
    `<meta name="twitter:title" content="${title}" />`,
    `<meta name="twitter:description" content="${description}" />`,
    `<meta name="twitter:image" content="${image}" />`,
    `<meta name="twitter:image:alt" content="${alt}" />`,
  ].join('\n    ');
}

try {
  const { default: App } = await server.ssrLoadModule('/src/App.jsx');
  for (const page of pages) {
    const file = join(output, page.path, page.path.endsWith('/') ? 'index.html' : '');
    const content = renderToString(createElement(App, { path: page.path }));
    const html = template
      .replace(/<!-- page-meta -->[\s\S]*?<!-- \/page-meta -->/, () => metadata(page))
      .replace('<div id="root"></div>', () => `<div id="root" data-path="${page.path}">${content}</div>`);
    await mkdir(dirname(file), { recursive: true });
    await writeFile(file, html);
  }
} finally {
  await server.close();
}

const urls = pages.filter((page) => page.path !== '/404.html').map((page) => `  <url><loc>${siteUrl}${page.path}</loc></url>`);
await writeFile(join(output, 'sitemap.xml'), [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...urls,
  '</urlset>',
  '',
].join('\n'));
