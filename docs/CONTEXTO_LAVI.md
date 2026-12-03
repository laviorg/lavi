# CONTEXTO MASTER DO PROJETO — LAVI (`lavi.org`)

Este arquivo resume todas as decisões estratégicas, editoriais, visuais, financeiras e técnicas da **LAVI** para orientar o **GrokBot** no repositório GitHub + Cloudflare.

## 1. Posicionamento & Pilares
- **Modelo:** Revista digital independente brasileira e plataforma de curadoria *quiet luxury* (base em São Paulo), sem estoque próprio na Fase 1/2 e **zero banners programáticos (AdSense)**.
- **4 Pilares Simétricos:** **Casa**, **Corpo**, **Estilo** (permanência e fibras naturais, nunca moda rápida) e **Ritual**.
- **Benchmarks combinados:** The Good Trade + The Quality Edit + Violet Grey + Healf + Flamingo Estate (Fase 3 de drops autorais).

## 2. Monetização & Projeção Base (24 Meses)
- **Branded Content / Estúdio (66,5% no Ano 2):** pacotes de R$ 2.000 (*Apoio na Carta*), R$ 4.500 (*Ensaio Editorial*), R$ 6.500 (*Dossiê*) e R$ 9.000 (*Curadoria 360°*).
- **Newsletter Proprietária — A Carta Lavi (17,6% no Ano 2):** meta de 3.700 assinantes no M7 até 20.000 no M24 (abertura 40%, CPM R$ 250).
- **Afiliados Editoriais de Alto Ticket (15,8% no Ano 2):** links limpos via `/ir/<slug>` no arquivo `_redirects`, ticket médio alvo R$ 420.
- **Marcos Financeiros Base:** Vale máximo de caixa -R$ 15.856 (M7), break-even operacional M8, payback M14, M24 faturando R$ 41.098/mês (lucro operacional R$ 20.883).

## 3. Direção de Arte (Inegociável)
- Flat (2D), simétrica, sem sombras pesadas nem gradientes.
- Paleta: `#F7F5F0` (papel washi), `#FCFBF8` (superfície), `#E2DDD2` (linhas 1px), `#1C1B18` (sumi), `#4E5A49` (musgo), `#9B6B53` (argila).
- Fontes: `Cormorant Garamond`, `Newsreader`, `Inter`.

## 4. Infraestrutura (GitHub + Cloudflare)
- Este pacote já inclui `index.html`, `_headers`, `_redirects`, `robots.txt`, `sitemap.xml`, `manifest.json`, `favicon.svg` e `404.html`.
- **Regras para o GrokBot:**
  1. Inspecione o repositório via CLI antes de sobrescrever (cheque se há arquivo `CNAME` existente caso o deploy use GitHub Pages atrás da Cloudflare; se for Cloudflare Pages direto, não precisa de `CNAME`).
  2. Suba primeiro em uma branch de revisão (ex.: `feat/lavi-v3`) para preview na Cloudflare antes de fazer merge na `main`.
  3. Próximas evoluções sob demanda: modularização de artigos em Markdown/SSG para URLs limpas de SEO, `/functions` no Cloudflare Pages para captura real de A Carta Lavi e formulário B2B, e substituição gradual dos destinos em `_redirects` pelos links reais de afiliação.
