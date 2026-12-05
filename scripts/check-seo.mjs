import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';

// O HTML é gerado por dois renderizadores. Valide os sinais compartilhados
// antes do upload, sem exigir rede nem adicionar uma dependência ao build.
export function verifySeo(out, origin) {
  const read = file => fs.readFileSync(path.join(out, file), 'utf8');
  const xml = read('sitemap.xml');
  const urls = [...xml.matchAll(/<url><loc>([^<]+)<\/loc>/g)].map(m => m[1]);
  assert.ok(urls.length);
  assert.equal(new Set(urls).size, urls.length, 'URLs repetidas no sitemap');
  const titles = new Set(), descriptions = new Set();
  const redirected = new Set(read('_redirects').split('\n').filter(l => l.startsWith('/')).map(l => l.split(/\s+/)[0]));
  for (const loc of urls) {
    const url = new URL(loc);
    const route = decodeURIComponent(url.pathname);
    assert.equal(url.origin, origin, `Domínio inesperado: ${loc}`);
    assert.ok(!redirected.has(route), `Sitemap contém redirecionamento: ${route}`);
    const html = read(route.endsWith('/') ? route + 'index.html' : route + '.html');
    const head = html.split('</head>', 1)[0];
    const canonicals = [...head.matchAll(/<link\s+rel="canonical"\s+href="([^"]+)"/g)].map(m => m[1]);
    assert.deepEqual(canonicals, [loc], `Canonical e sitemap divergem: ${route}`);
    assert.ok(!/<meta\s+name="robots"\s+content="[^"]*\bnoindex\b/i.test(head), `Sitemap contém noindex: ${route}`);
    const title = head.match(/<title>([^<]+)<\/title>/)?.[1]?.trim();
    const desc = head.match(/<meta\s+name="description"\s+content="([^"]+)"/)?.[1]?.trim();
    assert.ok(title && !titles.has(title), `Título ausente ou repetido: ${route}`);
    assert.ok(desc && !descriptions.has(desc), `Descrição ausente ou repetida: ${route}`);
    titles.add(title); descriptions.add(desc);
    for (const [, ld] of head.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) JSON.parse(ld);
  }
  for (const [, loc] of xml.matchAll(/<image:loc>([^<]+)<\/image:loc>/g)) {
    const image = new URL(loc);
    assert.equal(image.origin, origin);
    assert.ok(fs.statSync(path.join(out, decodeURIComponent(image.pathname))).isFile(), `Imagem ausente: ${loc}`);
  }
  assert.ok(read('robots.txt').includes(`Sitemap: ${origin}/sitemap.xml`), 'robots.txt não aponta para o sitemap atual');
  console.log(`SEO: ${urls.length} páginas com URL canônica, título e descrição conferidos.`);
}
