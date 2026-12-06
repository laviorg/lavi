#!/usr/bin/env node
/**
 * Build do site da LAVI.
 *
 *   npm ci && npm --prefix scripts ci && npm --prefix scripts run build
 *
 * Fonte: site/ (SPA em site/index.html + site/edicoes/*.js).
 * Saída: _site/ — é ESTA pasta que vai para o Cloudflare Pages.
 *
 * O que o build faz:
 *  1. copia site/ para _site/;
 *  2. tira o JSON e o script principal de dentro do index.html e grava como
 *     /assets/app.<hash>.js (com defer), junto com os catálogos /edicoes/*.js;
 *  3. abre cada rota num Chrome headless e grava o HTML já montado em
 *     _site/<rota>/index.html, com title, description, canonical, Open Graph
 *     e JSON-LD (Article, BreadcrumbList, CollectionPage, ItemList) próprios;
 *  4. gera sitemap.xml, robots.txt, rss.xml e llms.txt a partir dos artigos reais.
 *
 * Chrome: usa CHROME_PATH ou /usr/bin/google-chrome.
 */
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer-core';
import { execFileSync } from 'node:child_process';
import { verifySeo } from './check-seo.mjs';
import { preserveLegacy } from './preserve-legacy.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC = path.join(ROOT, 'site');
const OUT = path.join(ROOT, '_site');
const ORIGIN = 'https://lavi.org';
const CHROME = process.env.CHROME_PATH || '/usr/bin/google-chrome';

const fail = msg => { console.error('ERRO no build: ' + msg); process.exit(1); };
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const hash = buf => crypto.createHash('sha256').update(buf).digest('hex').slice(0, 10);
const MONTHS = { janeiro: 1, fevereiro: 2, 'março': 3, abril: 4, maio: 5, junho: 6, julho: 7, agosto: 8, setembro: 9, outubro: 10, novembro: 11, dezembro: 12 };
function isoFromPt(s) {
  const m = String(s || '').match(/(\d{1,2}) de ([a-zç]+) de (\d{4})/i);
  if (!m || !MONTHS[m[2].toLowerCase()]) return null;
  return `${m[3]}-${String(MONTHS[m[2].toLowerCase()]).padStart(2, '0')}-${m[1].padStart(2, '0')}`;
}
const PILLAR_SLUG = { Casa: 'casa', Corpo: 'corpo', Estilo: 'estilo', Ritual: 'ritual' };
const artUrl = a => `/${PILLAR_SLUG[a.pillar]}/${a.slug}/`;

// 1. cópia limpa
fs.rmSync(OUT, { recursive: true, force: true });
fs.cpSync(SRC, OUT, { recursive: true });

// 2. template: JSON + script principal viram /assets/app.<hash>.js
let tpl = fs.readFileSync(path.join(SRC, 'index.html'), 'utf8');
const jsonRe = /\s*<script id="lavi-data" type="application\/json">([\s\S]*?)<\/script>/;
const jm = tpl.match(jsonRe);
if (!jm) fail('bloco #lavi-data não encontrado em site/index.html');
const mainStart = tpl.lastIndexOf('\n  <script>\n');
const mainEnd = tpl.indexOf('</script>', mainStart);
if (mainStart < 0 || mainEnd < 0) fail('script principal não encontrado');
let mainJs = tpl.slice(mainStart + '\n  <script>\n'.length, mainEnd);
const dataLine = "const DATA = JSON.parse(document.getElementById('lavi-data').textContent);";
if (!mainJs.includes(dataLine)) fail('linha de leitura do DATA mudou; ajuste o build');
JSON.parse(jm[1]); // valida
mainJs = mainJs.replace(dataLine, 'const DATA = ' + jm[1] + ';');
fs.mkdirSync(path.join(OUT, 'assets'), { recursive: true });
const appName = `/assets/app.${hash(mainJs)}.js`;
fs.writeFileSync(path.join(OUT, appName), mainJs);


tpl = tpl.slice(0, mainStart) + '\n' + tpl.slice(mainEnd + '</script>'.length);
tpl = tpl.replace(jsonRe, '');
const scriptTags = [];
tpl = tpl.replace(/\s*<script src="(\/(?:edicoes|js)\/[^"]+\.js)"><\/script>/g, (m, src) => {
  const buf = fs.readFileSync(path.join(SRC, src));
  const name = `/assets/${path.basename(src, '.js')}.${hash(buf)}.js`;
  fs.writeFileSync(path.join(OUT, name), buf);
  scriptTags.push(`<script defer src="${name}"></script>`);
  return '';
});
scriptTags.push(`<script defer src="${appName}"></script>`);
tpl = tpl.replace('</head>', '  ' + scriptTags.join('\n  ') + '\n</head>');
fs.writeFileSync(path.join(OUT, 'index.html'), tpl);

// 3. servidor local + Chrome
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.woff2': 'font/woff2', '.json': 'application/json', '.xml': 'application/xml', '.txt': 'text/plain' };
const server = http.createServer((req, res) => {
  const p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  let f = path.join(OUT, p);
  if (p.endsWith('/')) f = path.join(f, 'index.html');
  if (!f.startsWith(OUT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) f = path.join(OUT, 'index.html');
  res.writeHead(200, { 'content-type': MIME[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(res);
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const BASE = `http://127.0.0.1:${server.address().port}`;
const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, args: ['--no-sandbox'] });
const page = await browser.newPage();
await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
await page.setViewport({ width: 1280, height: 900 });
page.on('pageerror', e => fail('erro de JS no navegador: ' + e.message));
await page.goto(BASE + '/', { waitUntil: 'networkidle0' });
const data = await page.evaluate(() => ({
  articles: DATA.articles.map(a => ({ slug: a.slug, title: a.title, subtitle: a.subtitle, pillar: a.pillar, section: a.section, author: a.author, date: a.date, publishedAt: a.publishedAt, photos: a.photos, archive: a.archive, format: a.format, words: (a.body || []).join(' ').split(/\s+/).length, img: articleImage(a) })),
  products: DATA.products.map(p => ({ id: p.id, name: p.name, brand: p.brand, img: p.img, pillar: p.pillar, url: productUrl(p) })),
  legal: typeof LEGAL_PAGES !== 'undefined' ? Object.keys(LEGAL_PAGES) : [],
  tools: window.LAVI_TOOLS ? LAVI_TOOLS.list.map(t => ({ slug: t.slug, name: t.name, title: t.title, desc: t.desc, card: t.card, category: t.category, pillar: t.pillar, faq: t.faq, sources: t.sources })) : [],
  toolsUpdated: window.LAVI_TOOLS ? LAVI_TOOLS.updated : null
}));
if (!data.tools.length) fail('LAVI_TOOLS não carregou (site/js/ferramentas.js)');
const slugs = new Set();
for (const a of data.articles) { if (slugs.has(a.slug)) fail('slug duplicado: ' + a.slug); slugs.add(a.slug); if (!PILLAR_SLUG[a.pillar]) fail('pilar desconhecido em ' + a.slug); }
const pubDate = a => a.publishedAt || isoFromPt(a.date);
const storyImages = a => [...new Set([a.img, ...(a.photos || []).map(p => p.src)])].filter(src => src && src !== '/og-image.png');
const SITE_ID = ORIGIN + '/#website';

const ORG = { '@type': 'Organization', '@id': ORIGIN + '/#org', name: 'LAVI', url: ORIGIN + '/', logo: { '@type': 'ImageObject', url: ORIGIN + '/icon-512.png' }, email: 'redacao@lavi.org', address: { '@type': 'PostalAddress', addressLocality: 'São Paulo', addressRegion: 'SP', addressCountry: 'BR' } };
const crumbs = list => ({ '@type': 'BreadcrumbList', itemListElement: list.map(([name, url], i) => ({ '@type': 'ListItem', position: i + 1, name, item: ORIGIN + url })) });
const author = name => {
  if (/^reda[cç][aã]o/i.test(name || '')) return { '@type': 'Organization', name: 'Redação LAVI', url: ORIGIN + '/sobre/' };
  if (/^shimenawa$/i.test(name || '')) return { '@type': 'Organization', name: 'SHIMENAWA', url: ORIGIN + '/sobre/' };
  return { '@type': 'Person', name, url: ORIGIN + '/sobre/' };
};

const routes = [];
const add = (url, kind, extra = {}) => routes.push({ url, kind, ...extra });
add('/', 'home');
for (const p of Object.keys(PILLAR_SLUG)) add(`/${PILLAR_SLUG[p]}/`, 'pilar', { pillar: p });
if (data.articles.some(a => a.section === 'moda')) add('/estilo/moda/', 'moda');
add('/arquivo/2026-11/', 'arquivo');
for (const r of ['curadoria', 'protocolos', 'carta', 'estudio', 'sobre']) add(`/${r}/`, r);
for (const r of data.legal) add(`/${r}/`, 'legal');
add('/ferramentas/', 'ferramentas');
for (const t of data.tools) add(`/ferramentas/${t.slug}/`, 'ferramenta', { tool: t });
for (const a of data.articles) add(artUrl(a), 'artigo', { art: a });

function jsonld(r, title, desc, img) {
  const url = ORIGIN + r.url;
  const graph = [ORG];
  if (r.kind === 'home') {
    graph.push({ '@type': 'WebSite', '@id': SITE_ID, name: 'LAVI', url: ORIGIN + '/', inLanguage: 'pt-BR', publisher: { '@id': ORIGIN + '/#org' } });
  } else if (r.kind === 'artigo') {
    const a = r.art;
    graph.push({ '@type': 'Article', '@id': url + '#artigo', headline: a.title, description: a.subtitle, ...(storyImages(a).length ? { image: storyImages(a).map(src => ORIGIN + src) } : {}), ...(pubDate(a) ? { datePublished: pubDate(a) } : {}), author: author(a.author), publisher: { '@id': ORIGIN + '/#org' }, mainEntityOfPage: url, inLanguage: 'pt-BR', articleSection: a.section === 'moda' ? 'Moda' : a.pillar, wordCount: a.words, isAccessibleForFree: true });
    graph.push(crumbs([['Revista', '/'], [a.pillar, `/${PILLAR_SLUG[a.pillar]}/`], ...(a.section === 'moda' ? [['Moda', '/estilo/moda/']] : []), [a.title, r.url]]));
  } else if (r.kind === 'pilar' || r.kind === 'arquivo' || r.kind === 'moda') {
    const list = data.articles.filter(a => r.kind === 'pilar' ? a.pillar === r.pillar : r.kind === 'moda' ? a.section === 'moda' : a.archive === '2026-11');
    graph.push({ '@type': 'CollectionPage', '@id': url, name: title, description: desc, url, inLanguage: 'pt-BR', isPartOf: { '@id': SITE_ID }, mainEntity: { '@type': 'ItemList', numberOfItems: list.length, itemListElement: list.map((a, i) => ({ '@type': 'ListItem', position: i + 1, url: ORIGIN + artUrl(a), name: a.title })) } });
    graph.push(crumbs([['Revista', '/'], ...(r.kind === 'moda' ? [['Estilo','/estilo/'], ['Moda',r.url]] : [[r.kind === 'pilar' ? r.pillar : 'Arquivo de Novembro de 2026', r.url]])]));
  } else if (r.kind === 'curadoria') {
    const list = data.products.filter(p => p.url);
    graph.push({ '@type': 'CollectionPage', '@id': url, name: title, description: desc, url, inLanguage: 'pt-BR', mainEntity: { '@type': 'ItemList', numberOfItems: list.length, itemListElement: list.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.name, image: ORIGIN + p.img })) } });
    graph.push(crumbs([['Revista', '/'], ['A Curadoria', r.url]]));
  } else if (r.kind === 'ferramentas') {
    graph.push({ '@type': 'CollectionPage', '@id': url, name: title, description: desc, url, inLanguage: 'pt-BR', isPartOf: { '@id': SITE_ID }, mainEntity: { '@type': 'ItemList', numberOfItems: data.tools.length, itemListElement: data.tools.map((t, i) => ({ '@type': 'ListItem', position: i + 1, url: `${ORIGIN}/ferramentas/${t.slug}/`, name: t.name })) } });
    graph.push(crumbs([['Revista', '/'], ['Ferramentas', r.url]]));
  } else if (r.kind === 'ferramenta') {
    const t = r.tool;
    const strip = s => String(s).replace(/<[^>]+>/g, '');
    graph.push({ '@type': 'WebApplication', '@id': url + '#app', name: t.name, url, description: t.desc, applicationCategory: t.category, operatingSystem: 'Qualquer (navegador)', browserRequirements: 'Requer JavaScript', inLanguage: 'pt-BR', isAccessibleForFree: true, offers: { '@type': 'Offer', price: '0', priceCurrency: 'BRL' }, author: { '@type': 'Organization', name: 'SHIMENAWA', url: ORIGIN + '/sobre/' }, publisher: { '@id': ORIGIN + '/#org' }, dateModified: data.toolsUpdated, citation: t.sources.map(([name, u]) => ({ '@type': 'CreativeWork', name, url: u })) });
    graph.push({ '@type': 'FAQPage', '@id': url + '#faq', mainEntity: t.faq.map(([q, a]) => ({ '@type': 'Question', name: strip(q), acceptedAnswer: { '@type': 'Answer', text: strip(a) } })) });
    graph.push(crumbs([['Revista', '/'], ['Ferramentas', '/ferramentas/'], [t.name, r.url]]));
  } else {
    graph.push({ '@type': 'WebPage', '@id': url, name: title, description: desc, url, inLanguage: 'pt-BR', isPartOf: { '@id': SITE_ID } });
    graph.push(crumbs([['Revista', '/'], [title.split(/ [|—] /)[0], r.url]]));
  }
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }, null, 1).replace(/</g, '\\u003c');
}

function setTag(html, re, replacement) {
  if (!re.test(html)) fail('tag não encontrada no template: ' + re);
  return html.replace(re, replacement);
}

const NAV = { ferramentas: 'ferramentas', ferramenta: 'ferramentas', home: 'revista', pilar: 'revista', moda: 'revista', artigo: 'revista', arquivo: 'revista', curadoria: 'curadoria', protocolos: 'protocolos', carta: 'carta', estudio: 'estudio', sobre: 'sobre' };
for (const r of [...routes.slice(1), routes[0]]) {
  await page.goto(BASE + r.url, { waitUntil: 'networkidle0' });
  await page.waitForFunction(() => document.querySelector('#app > *:not(noscript)'));
  const snap = await page.evaluate(() => ({
    html: document.getElementById('app').innerHTML.trim(),
    title: document.title,
    desc: document.querySelector('meta[name="description"]').content,
    imageAlt: document.querySelector('.reader-article .editorial-photo')?.alt,
    img: document.querySelector('meta[property="og:image"]').content
  }));
  if (/class="[^"]*fade-in/.test(snap.html)) fail('snapshot com animação em ' + r.url);
  const url = ORIGIN + r.url;
  let html = tpl;
  const alt = snap.imageAlt || 'LAVI — revista de Casa, Corpo, Estilo e Ritual';
  html = setTag(html, /<title>[\s\S]*?<\/title>/, `<title>${esc(snap.title)}</title>`);
  html = setTag(html, /<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${esc(snap.desc)}" />`);
  html = setTag(html, /<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${url}" />`);
  html = setTag(html, /<meta property="og:type" content="[^"]*" \/>/, `<meta property="og:type" content="${r.kind === 'artigo' ? 'article' : 'website'}" />` + (r.kind === 'artigo' ? (pubDate(r.art) ? `\n  <meta property="article:published_time" content="${pubDate(r.art)}" />` : '') + `\n  <meta property="article:section" content="${esc(r.art.pillar)}" />` : ''));
  html = setTag(html, /<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${esc(snap.title)}" />`);
  html = setTag(html, /<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${esc(snap.desc)}" />`);
  html = setTag(html, /<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${url}" />`);
  html = setTag(html, /<meta property="og:image" content="[^"]*" \/>/, `<meta property="og:image" content="${esc(snap.img)}" />`);
  if (r.kind === 'artigo') html = html.replace(/\s*<meta property="og:image:(width|height)" content="[^"]*" \/>/g, '');
  html = setTag(html, /<meta property="og:image:alt" content="[^"]*" \/>/, `<meta property="og:image:alt" content="${esc(alt)}" />`);
  html = setTag(html, /<meta name="twitter:title" content="[^"]*" \/>/, `<meta name="twitter:title" content="${esc(snap.title)}" />`);
  html = setTag(html, /<meta name="twitter:description" content="[^"]*" \/>/, `<meta name="twitter:description" content="${esc(snap.desc)}" />`);
  html = setTag(html, /<meta name="twitter:image" content="[^"]*" \/>/, `<meta name="twitter:image" content="${esc(snap.img)}" />`);
  html = setTag(html, /<meta name="twitter:image:alt" content="[^"]*" \/>/, `<meta name="twitter:image:alt" content="${esc(alt)}" />`);
  html = setTag(html, /<script type="application\/ld\+json">[\s\S]*?<\/script>/, () => `<script type="application/ld+json">\n${jsonld(r, snap.title, snap.desc, snap.img)}\n  </script>`);
  const nav = NAV[r.kind];
  if (nav) html = html.replace(`class="nav-link" data-nav="${nav}"`, `class="nav-link active" aria-current="page" data-nav="${nav}"`);
  html = setTag(html, /<main id="app" tabindex="-1" style="flex: 1;">[\s\S]*?<\/main>/, () => `<main id="app" tabindex="-1" style="flex: 1;" data-prerendered="${r.url}">\n${snap.html}\n  </main>`);
  const file = r.url === '/' ? path.join(OUT, 'index.html') : path.join(OUT, r.url, 'index.html');
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
}
await browser.close();
server.close();

// 4. preserve the Astro editorial archive and publish a unified sitemap.
execFileSync('npm', ['run', 'build'], { cwd: ROOT, stdio: 'inherit' });
const legacy = preserveLegacy(path.join(ROOT, 'dist'), OUT);
const dates = articles => articles.map(pubDate).filter(Boolean).sort().at(-1);
const lastmod = r => {
  if (r.kind === 'artigo') return pubDate(r.art);
  if (r.kind === 'ferramenta' || r.kind === 'ferramentas') return data.toolsUpdated;
  if (r.kind === 'home') return dates(data.articles.filter(a => !a.archive));
  if (r.kind === 'pilar') return dates(data.articles.filter(a => a.pillar === r.pillar));
  if (r.kind === 'moda') return dates(data.articles.filter(a => a.section === 'moda'));
  if (r.kind === 'arquivo') return dates(data.articles.filter(a => a.archive === '2026-11'));
  return null; // Não indicar a data de compilação para páginas sem alteração comprovada.
};
const sitemapEntry = (url, date, imgs = []) => `  <url><loc>${ORIGIN}${esc(url)}</loc>${date ? `<lastmod>${esc(date)}</lastmod>` : ''}${imgs.map(src => `<image:image><image:loc>${ORIGIN}${esc(src)}</image:loc></image:image>`).join('')}</url>`;
fs.writeFileSync(path.join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n` +
  [...routes.map(r => sitemapEntry(r.url, lastmod(r), r.kind === 'artigo' ? storyImages(r.art) : [])), ...legacy.map(url => sitemapEntry(url))].join('\n') + '\n</urlset>\n');
fs.writeFileSync(path.join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${ORIGIN}/sitemap.xml\n`);
const recent = data.articles.filter(pubDate).sort((a, b) => pubDate(b).localeCompare(pubDate(a))).slice(0, 30);
const rfc = d => new Date(d + 'T09:00:00-03:00').toUTCString();
fs.writeFileSync(path.join(OUT, 'rss.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">\n<channel>\n<title>LAVI</title>\n<link>${ORIGIN}/</link>\n<description>Revista independente de Casa, Corpo, Estilo e Ritual, editada em São Paulo.</description>\n<language>pt-BR</language>\n<atom:link href="${ORIGIN}/rss.xml" rel="self" type="application/rss+xml"/>\n` +
  recent.map(a => `<item><title>${esc(a.title)}</title><link>${ORIGIN}${artUrl(a)}</link><guid isPermaLink="true">${ORIGIN}${artUrl(a)}</guid><pubDate>${rfc(pubDate(a))}</pubDate><category>${esc(a.pillar)}</category><description>${esc(a.subtitle)}</description></item>`).join('\n') + '\n</channel>\n</rss>\n');
fs.writeFileSync(path.join(OUT, 'llms.txt'), `# LAVI\n\n> Revista digital independente de Casa, Corpo, Estilo e Ritual, editada em São Paulo. Ensaios e guias práticos, uma curadoria de objetos e a newsletter A Carta Lavi.\n\n## Seções\n\n- [Revista](${ORIGIN}/)\n` +
  Object.keys(PILLAR_SLUG).map(p => `- [${p}](${ORIGIN}/${PILLAR_SLUG[p]}/)`).join('\n') +
  `\n- [Ferramentas](${ORIGIN}/ferramentas/): calculadoras e timers de bem-estar que rodam no navegador\n- [A Curadoria](${ORIGIN}/curadoria/)\n- [A Carta Lavi](${ORIGIN}/carta/)\n- [Estúdio & Parcerias](${ORIGIN}/estudio/)\n- [Sobre & Critérios](${ORIGIN}/sobre/)\n- [Política de Privacidade](${ORIGIN}/privacidade/)\n- [Termos de Uso](${ORIGIN}/termos/)\n\n## Editor\n\nEditado por SHIMENAWA, em São Paulo.\n\n## Leituras\n\n` +
  data.articles.map(a => `- [${a.title}](${ORIGIN}${artUrl(a)}): ${a.subtitle}`).join('\n') + `\n\n## Ferramentas\n\n` + data.tools.map(t => `- [${t.name}](${ORIGIN}/ferramentas/${t.slug}/): ${t.card}`).join('\n') + `\n\n## Contato\n\n- Redação: redacao@lavi.org\n- Parcerias: parcerias@lavi.org\n`);

verifySeo(OUT, ORIGIN);
console.log(`OK: ${routes.length} páginas atuais e ${legacy.length} URLs legadas indexáveis em _site/ · ${appName}`);
