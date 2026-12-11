# Confiancce Casas de Madeira

Site institucional da Confiancce (Ferragem Confiancce Ltda), construtora de casas de madeira pré-fabricadas em madeira nobre, com atendimento no Rio Grande do Sul e em Santa Catarina.

Endereço publicado: https://casasconfiancce.com.br

## Stack

- [Astro](https://astro.build) 5, saída estática (`output: 'static'`, `build.format: 'file'`, sem barra final).
- Fontes Montserrat e Work Sans hospedadas em `public/assets/fonts` (arquivos do @fontsource, licença OFL).
- Google Analytics 4 (`G-5ZQ6SJ0545`).
- Bot de orçamento em `public/bot-orcamento.html`: grava o pedido numa planilha do Google (Apps Script) e abre o WhatsApp com o resumo.

## Estrutura

```
src/
  pages/          index, blog, 4 guias, política de privacidade e 404
  layouts/        Conteudo.astro (layout dos guias, do blog e das páginas internas)
  components/     seções da home (Header, Models, Projects, Reviews, ServiceAreas...)
  content-html/   texto dos guias
public/
  assets/         css, fontes, imagens e imagens de compartilhamento (og)
  bot-orcamento.html, robots.txt, sitemap.xml, llms.txt, _headers, CNAME
pendentes-proxima-build/   páginas prontas, seguradas até o cliente aprovar (fora do build)
```

## Rodar e publicar

```
npm install
npm run dev      # http://localhost:4321
npm run build    # gera dist/
```

Cada push na `main` publica o site pelo GitHub Actions (`.github/workflows/deploy.yml`). O arquivo `public/_headers` só tem efeito quando o site estiver no Cloudflare Pages.

## Medição (GA4)

- Conversões: `generate_lead` (pedido concluído no bot, uma vez por pedido) e `click_whatsapp`.
- Outros eventos: `click_orcamento`, `orcamento_inicio` e `orcamento_concluido`.
- Testes: abra qualquer página com `?teste=1` para marcar o navegador como tráfego interno, que o filtro do GA4 exclui. Use `?teste=0` para desmarcar.

## Ao publicar uma página nova

1. Criar a página em `src/pages/` usando o layout `Conteudo`.
2. Incluir a URL em `public/sitemap.xml` e em `public/llms.txt`.
3. Rodar `npm run build` e conferir.
4. Depois do deploy, pedir a indexação no Search Console (propriedade `https://casasconfiancce.com.br/`).
