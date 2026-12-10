import { readdir, readFile, stat } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';

const root = resolve('dist');
const files = await readdir(root);
const htmlFiles = files.filter(file => file.endsWith('.html'));
const errors = [];
let checked = 0;
for (const file of htmlFiles) {
  const source = await readFile(resolve(root, file), 'utf8');
  if (!source.includes('lang="pt-BR"')) errors.push(`${file}: idioma ausente`);
  if ((source.match(/<h1[\s>]/g) || []).length !== 1) errors.push(`${file}: deve conter exatamente um h1`);
  if (!source.includes('class="site-footer"')) errors.push(`${file}: rodapé ausente`);
  if (source.includes('Perguntas frequentes')) errors.push(`${file}: FAQ removida pelo cliente reapareceu`);
  const ids = [...source.matchAll(/\sid="([^"]+)"/g)].map(match => match[1]);
  if (new Set(ids).size !== ids.length) errors.push(`${file}: IDs duplicados`);
  for (const match of source.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const url = match[1].replaceAll('&amp;', '&');
    if (/^(https?:|mailto:|tel:|data:)/.test(url)) continue;
    const [pathWithQuery, hash] = url.split('#');
    const path = pathWithQuery.split('?')[0];
    const target = path ? resolve(root, path) : resolve(root, file);
    try {
      const info = await stat(target);
      if (!info.size) errors.push(`${file}: arquivo vazio ${url}`);
      if (hash) {
        const content = await readFile(target, 'utf8');
        if (!content.includes(`id="${hash}"`)) errors.push(`${file}: âncora ausente ${url}`);
      }
      checked += 1;
    } catch {
      errors.push(`${file}: caminho ausente ${url}`);
    }
  }
}
const cssPath = resolve(root, 'assets/styles.css');
const css = await readFile(cssPath, 'utf8');
for (const match of css.matchAll(/url\(['"]?([^'"\)]+)['"]?\)/g)) {
  const asset = resolve(dirname(cssPath), match[1]);
  try { if (!(await stat(asset)).size) errors.push(`CSS: arquivo vazio ${match[1]}`); }
  catch { errors.push(`CSS: arquivo ausente ${match[1]}`); }
}
if (errors.length) {
  console.error(errors.join('\n'));
  process.exitCode = 1;
} else {
  console.log(`${htmlFiles.length} páginas verificadas. ${checked} links e referências locais válidos. Fontes locais verificadas.`);
}
