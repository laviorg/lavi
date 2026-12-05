# Auditoria técnica de SEO · 5 de dezembro de 2026

Escopo: revista atual, arquivo, ferramentas, curadoria e Diário preservado. As alterações não mudam URLs nem substituem o conteúdo editorial.

- **Páginas canônicas:** o HTML do Astro incluía a extensão `.html` em 105 páginas preservadas. O Cloudflare redireciona esse endereço para a versão sem extensão. A URL canônica, o sitemap, o Open Graph e os atalhos de idioma agora usam a URL pública final.
- **Descoberta:** o sitemap unificado cobre 208 páginas (103 atuais e 105 legadas, nesta edição). O sitemap inclui imagens reais dos ensaios atuais. As datas de modificação saem do histórico editorial; páginas sem data confiável não recebem a data artificial de compilação.
- **Navegação:** os artigos atuais ganharam links HTML para leituras do mesmo assunto, além da navegação já existente por edição. Os previews sociais usam o texto alternativo da foto quando disponível.
- **Celular:** a folha de estilos versionada pode ser reutilizada entre páginas, e o leitor e a home não remontam a imagem principal sem necessidade. As fontes e os controles de leitura foram preservados.
- **Validação:** o build verifica que as páginas do mapa existem, não redirecionam pelas regras explícitas, não têm `noindex`, e que suas URLs canônicas, títulos, descrições e imagens do mapa são válidos. Páginas utilitárias continuam fora do mapa.

## Referência do Search Console

A propriedade de domínio da Lavi já está acessível; não foi necessário adicionar etiquetas de verificação nem alterar o DNS. O relatório com data de 29/11 mostrava 109 URLs indexadas e 240 não indexadas entre todas as URLs conhecidas. Das exclusões, 153 eram alternativas com canônica e 80 eram redirecionamentos; esses números não são uma lista de artigos perdidos. Dois 404 registrados eram caminhos utilitários, não artigos. O mapa anteriormente submetido era `/sitemap-index.xml`, lido em 30/11 com 110 URLs descobertas.

Depois da publicação, acompanhar a leitura de `/sitemap.xml`, a cobertura das URLs submetidas e o canônico escolhido pelo Google para amostras do Diário. Comparações de dados de experiência de usuários devem esperar que o relatório tenha volume suficiente.
