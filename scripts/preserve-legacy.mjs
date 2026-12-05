import fs from 'node:fs';
import path from 'node:path';

// The current edition takes precedence. Keep old editorial pages and their
// dependent assets without importing Astro's conflicting deploy configuration.
const sections = new Set(['diario', 'volume', 'eixo', 'casa', 'corpo']);
const standalone = new Set(['diario', 'buscar', 'guia', 'selecao', 'etica', 'para-marcas', 'obrigado']);
const assets = new Set(['_astro', 'images']);
export function preserveLegacy(dist, out) {
  const legacyPages = [];
  const visit = (dir, prefix = '') => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const rel = path.join(prefix, entry.name);
      if (entry.isDirectory()) {
        if (prefix || sections.has(rel) || assets.has(rel)) visit(path.join(dist, rel), rel);
        continue;
      }
      const root = rel.split(path.sep)[0];
      const html = rel.endsWith('.html');
      if (rel !== 'favicon.ico' && !assets.has(root) && !(html && (sections.has(root) || standalone.has(rel.slice(0,-5))))) continue;
      const to = path.join(out, rel);
      const route = html ? rel.slice(0,-5) : '';
      if (fs.existsSync(to) || (html && fs.existsSync(path.join(out, route, 'index.html')))) continue;
      fs.mkdirSync(path.dirname(to), { recursive: true });
      fs.copyFileSync(path.join(dist, rel), to);
      if (html && route !== 'obrigado' && route !== 'buscar') legacyPages.push('/' + route);
    }
  };
  visit(dist);
  if (!legacyPages.some(r => r.startsWith('/diario/'))) throw new Error('Nenhum ensaio do Diário preservado.');
  return legacyPages.sort();
}
