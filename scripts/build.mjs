import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { resolve } from 'node:path';
import { pages, renderPage } from '../src/pages.mjs';
import { site } from '../src/content.mjs';

const output = resolve('dist');
await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
await cp('public', output, { recursive: true });
const assets = await Promise.all(['public/assets/styles.css', 'public/assets/main.js'].map(file => readFile(file)));
const assetVersion = createHash('sha256').update(Buffer.concat(assets)).digest('hex').slice(0, 12);

for (const page of pages) {
  await writeFile(resolve(output, page.file), renderPage(page, assetVersion));
}

await writeFile(resolve(output, '.nojekyll'), '');
await writeFile(resolve(output, 'robots.txt'), site.preview ? 'User-agent: *\nDisallow: /\n' : 'User-agent: *\nAllow: /\n');
if (site.url && !site.preview) {
  const base = site.url.replace(/\/$/, '');
  const urls = pages.filter(page => page.file !== '404.html').map(page => `<url><loc>${base}/${page.file === 'index.html' ? '' : page.file}</loc></url>`);
  await writeFile(resolve(output, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.join('')}</urlset>`);
}
console.log(`Site gerado em dist/ — ${pages.length} páginas.`);
