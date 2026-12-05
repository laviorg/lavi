# Lavi

Revista estática em [Astro](https://astro.build) + MDX. Curadoria silenciosa de casa, corpo e ritual. Site canónico: [lavi.org](https://lavi.org).

Saída estática (`dist/`), `trailingSlash: "never"`. Tipografia: Newsreader + Source Sans 3. A variável `--sans` em `src/styles/global.css` **começa por `"Source Sans 3"`** — não por `Source Sans 3 Variable`, mesmo com `@fontsource-variable/source-sans-3` importado.

## Desenvolvimento

```bash
npm install
npm run dev
```

Abre `http://localhost:4321`.

```bash
npm run build
npm run preview
```

`npm run build` gera `dist/` (HTML, RSS, sitemap, `_headers`, `_redirects`).

Variável opcional: `AMAZON_ASSOCIATE_TAG` (predefinição `laviorg-20`). Ver `.env.example`.

## Layout e SEO (redesign 2026-11-30)

Redesign completo do layout sem mudar URLs nem o conteúdo dos ensaios: tipografia e
espaçamento refinados, header com blur e sombra ao rolar, zoom quieto nas fotos dos
cards, breadcrumb e navegação anterior/próximo nos artigos, relacionados com foto,
navegação entre volumes (`VolumeNav`), rodapé em colunas e newsletter em faixa.

SEO auditado em todas as 113 páginas geradas: sem links internos quebrados, sem
imagens quebradas ou sem `alt`, sem títulos duplicados, todas com description,
canonical e OG. JSON-LD por tipo de página: `Article` nos ensaios, `CollectionPage`
+ `BreadcrumbList` nos hubs/cômodos/eixos/volumes/seleção, `HowTo` no guia e
`WebPage` nas institucionais.

**noindex:** só três páginas usam `noindex,follow`, todas intencionais — `/buscar`,
`/obrigado` e 404. Nenhuma está no sitemap. O aviso do Search Console
("Excluded by 'noindex' tag", 19/11/2026) refere-se a essas páginas: é o
comportamento esperado, não um erro. Nenhum artigo, volume, hub ou página de
conteúdo tem noindex.

## Monetização (pronto, sem cadastro)

- **Seleção (Amazon, tag `laviorg-20`):** blocos dentro dos ensaios, faixa na home,
  peças por cômodo/caminho e página `/selecao` com filtro por seção. Links com
  `rel="sponsored"` e divulgação em `/etica`.
- **Guia (Hotmart, R$ 49):** `/guia` com HowTo JSON-LD e cartão de compra.
- **Newsletter:** formulário com suporte a Buttondown via `PUBLIC_BUTTONDOWN_USER`
  (sem provedor ligado hoje; o pedido vai para `/obrigado` com confirmação por
  e-mail). **Decisão pendente:** ligar o Buttondown (plano gratuito) ou outro
  provedor — nada cadastrado neste PR.
- **AdSense:** site pronto (SEO, sitemap, conteúdo original), mas **não cadastrado**
  neste PR — decisão do Nicholas quando quiser solicitar a revisão.

## Cloud Agent — publicar

Não alterar DNS. O apex `lavi.org` já aponta para o projeto Cloudflare Pages `lavi`.

1. Confirmar o working tree em `main`.
2. `npm install` e `npm run build` (tem de concluir sem erro).
3. Publicar **só** com Wrangler, no projeto existente:

```bash
npx wrangler pages deploy dist --project-name=lavi
```

Não criar outro projeto Pages. Não mudar o domínio, o CNAME nem o nameserver.

O token Wrangler pode falhar nesta máquina; o código no repositório é a fonte de verdade. O deploy fica para um run com credenciais válidas.

## Conteúdo

- Ensaios: `src/content/diario/*.mdx` (eixos: `luz|textil|mesa|armario|banho|trabalho|manha|silencio`)
- Imagens: `public/images/` — herói 1600×1066, `-800` / `-1200`, OG 1200×630 (`*-og.jpg`)
- Páginas: `/` `/casa` `/corpo` `/ritual` `/diario` `/selecao` `/guia` `/para-marcas` `/etica` `/sobre` `/buscar` `/obrigado` `/rss.xml` sitemap
- Guia: Hotmart `https://pay.hotmart.com/A107491664G`
- Headers/redirects: `public/_headers`, `public/_redirects`

## Versão Gemini v3 (`site/`)

A pasta `site/` contém a versão estática (HTML/CSS/JS único, 7 vistas por hash) gerada no Gemini, pronta para Cloudflare Pages (com `_headers`, `_redirects`, `robots.txt`, `sitemap.xml`, `manifest.json`, `favicon.svg`, `404.html`). Publicação por direct upload: `npx wrangler pages deploy site --project-name lavi --branch <branch>`. O projeto Astro na raiz permanece intacto; briefing em `docs/CONTEXTO_LAVI.md`.

## Site atual (`site/` → `_site/`) — atualizado em 2026-12-03

O site no ar (lavi.org) é o SPA em `site/index.html` + `site/edicoes/*.js`. O projeto Astro acima é legado.

**Publicar sempre a partir do build**, não da pasta `site/` crua:

```bash
npm ci                      # dependências do Diário legado em Astro
npm --prefix scripts ci    # puppeteer-core; usa Chrome local ou CHROME_PATH
npm --prefix scripts run build   # gera _site/
```

O build pré-renderiza cada rota em HTML real (`/`, `/casa/`, `/casa/<artigo>/`, `/curadoria/`,
`/carta/`, `/estudio/`, `/sobre/`, `/arquivo/2026-11/`...), com title, description, canonical,
Open Graph e JSON-LD por página, e gera `sitemap.xml`, `robots.txt`, `rss.xml` e `llms.txt`.
O build também compila o Astro e preserva o Diário, os volumes e as páginas legadas ligadas a eles, sem substituir rotas atuais nem copiar regras de deploy do Astro.
`_site/` é a pasta enviada ao Cloudflare Pages (projeto `lavi`, branch `main`). Links antigos com
`#artigo/slug` são convertidos para o caminho novo no navegador.

## Formulários (A Carta e Estúdio)

- `site/_worker.js` (modo avançado do Pages) atende só `/api/*` (`site/_routes.json`); o resto do site continua estático.
- `POST /api/carta` guarda e-mail, pilares, consentimento e data no KV `lavi-leads` (binding `LEADS`). Cancelamento: `/carta/?cancelar=<token>` (o token volta na resposta da inscrição e deve ir no rodapé de cada edição como `https://lavi.org/api/carta/cancelar?t=<token>`; aceita POST one-click, RFC 8058).
- `POST /api/estudio` guarda os briefings comerciais no mesmo KV (prefixo `estudio:`).
- Exportar (CSV): `curl -H "Authorization: Bearer $EXPORT_TOKEN" "https://lavi.org/api/export?tipo=carta" -o carta.csv` (ou `tipo=estudio`). O token é um segredo do projeto no Cloudflare Pages (variável `EXPORT_TOKEN`), nunca vai para o navegador; para trocá-lo, edite a variável no painel do Pages e publique de novo.
- Alternativa com wrangler (login da conta Cloudflare): `npx wrangler kv key list --namespace-id 5875c00dac744c3aa5bf51c5e804aa71 --prefix carta:`.
