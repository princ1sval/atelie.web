# Site do ateliê Malu Mandalas — atelie web

## O que é
Site de página única do ateliê **Malu Mandalas** (mandalas pintadas à mão em pontilhismo, Muriaé-MG), com as cores e as fontes do app mobile do repositório `princ1sval/atelie-mandalas-app`. O conteúdo vem do Instagram do ateliê (@malu.mandalas) e das respostas e fotos da Malu, não dos mocks do app. Serve como **projeto de portfólio** no site princisval.com.br.
Desenvolvido por João Pedro (Princípio Web), no mesmo padrão do site psico-web.

## Stack e restrições
- **HTML, CSS e JS puros.** Sem framework, sem bundler, sem npm, sem biblioteca de animação. Funciona em qualquer servidor estático.
- Uma página só (`index.html`) com seções âncora + `404.html`.
- **Mobile-first.** Conferir em 360 px, 768 px e 1280 px.
- **Sem formulário que envie dados para servidor.** A encomenda monta uma mensagem e abre o WhatsApp; nada fica guardado no site. Sem Analytics, pixel ou script de terceiros sem combinar antes (LGPD).
- Fontes **auto-hospedadas** (`assets/fonts/*.woff2`): Fraunces (títulos) e Poppins (texto), as mesmas do app.

## Estrutura de pastas
```
atelie.web/
├─ index.html · 404.html
├─ favicon.svg · favicon-32.png · apple-touch-icon.png
├─ robots.txt · sitemap.xml
├─ wrangler.jsonc · .assetsignore      ← publicação no Cloudflare (https://malumandalas.com.br)
├─ worker.js                           ← leva o www e o endereço antigo para o domínio e barra o script de medição do Cloudflare
├─ css/  base.css (tokens, reset, tipografia, botões) · menu.css · secoes.css
├─ js/   abertura.js · menu.js · dados.js (catálogo) · site.js
├─ assets/ fonts/ · img/ (mandalas/ e pecas/ em WebP 400/800 · atelie/ · compartilhar.jpg)
└─ docs/ LEIA-ME.md
```

## Abertura e menu
- **Abertura "a flor de lótus é pintada ponto a ponto"** (1,8 s): a logo da Malu nasce em botão, é pintada em pontinhos enquanto as pétalas se abrem, os pontos viram a linha da logo, o nome surge, a cortina creme abre num círculo de borda pontilhada e a flor pousa no logo do menu (FLIP). Mesma estrutura do kit do beija-flor do psico-web: trecho 1 e 2 inline no `<head>`, camada `#abertura` no começo do `<body>`, `js/abertura.js`.
- Roda em **toda visita** (como no psico-web); `?intro` força; `?intro=0.25` = câmera lenta; não roda com reduzir movimento, com link de seção (`#duvidas`) ou em aba de segundo plano; clique/toque/rolagem/tecla pula; se o JS quebrar, o CSS remove a camada aos 4 s.
- **Logo da Malu**: uma pétala só, girada nove vezes, no SVG do menu. A abertura e o rodapé copiam dali. O ícone da aba (`favicon.svg` e `favicon-32.png`) usa cinco pétalas, porque em 16 px as nove viram um borrão. Ao trocar um ícone, aumente o `?v=` nos links do `<head>` (`index.html` e `404.html`).
- Atributos: `data-abertura-logo` (SVG do logo, destino do pouso), `data-abertura-painel` (painel verde: em cima dele a flor voa em creme), `data-abertura-sobe` (sobem quando o círculo passa), `data-menu`, `data-menu-flip`, `data-menu-flip="fim"`.
- Ajustes: constantes `T` e `M` em `abertura.js`; variáveis `--ab-*` (cortina) e `--menu-*` (menu). **Não mude tempos e medidas sem perguntar.**
- Menu em pílula ao rolar: o mesmo do psico-web, com um pontinho embaixo do link da seção atual.

## Conteúdo
- Peças do portfólio, "Outras peças" e preços ficam em `js/dados.js`; o texto das oficinas, no `index.html`. **Nunca invente** peças, preços, prazos ou informações do ateliê.
- Mandala e enfeite de porta **não têm preço fixo**: depende do que o cliente pedir, então o site diz "a combinar". Os prazos da Malu estão em `js/dados.js` (`prazosMandala` e `prazo` de cada peça) e na seção Dúvidas: ao mudar um, mude o outro.
- Condições confirmadas pela Malu: Pix ou cartão, sinal de 50% para começar, frete por conta do cliente, pedido pelo WhatsApp.
- A mensagem da encomenda (`js/site.js`, função `mensagem`) também é lida pelo painel interno do ateliê: a Malu cola a mensagem lá e os campos se preenchem. Ao mudar um rótulo, um tema ou o jeito de escrever o tamanho, mude no painel também.
- O link **"Painel do ateliê"**, no fim do rodapé, leva ao painel interno (`painel.malumandalas.com.br`), que só abre com a senha da Malu. É discreto de propósito: não é para o cliente.
- Peça sem foto ganha uma ilustração (`tons`) e o selo "Foto em breve". Para pôr a foto, gere `<nome>-400.webp` e `<nome>-800.webp` e preencha `foto` e `descricaoImagem` (nas outras peças, `fotos`).
- Fotos de encomendas (pessoas, pets, homenagens, nome de cliente) e depoimentos só com autorização dos clientes. O repositório é público: sem autorização, a foto também não entra no Git. Link para o post só quando ele não mostra nem marca cliente.

## Definição de pronto
- HTML semântico: um `<h1>`, hierarquia de títulos, `header`/`main`/`section`/`footer`, link "pular para o conteúdo".
- Acessibilidade: contraste AA, foco visível, teclado, `alt` nas imagens, `prefers-reduced-motion` em **todas** as animações.
- Performance: imagens WebP com `width`/`height`, `loading="lazy"` abaixo da dobra, foto do topo com `fetchpriority="high"`, sem CLS.
- SEO: `title`, description, canonical, Open Graph, JSON-LD (Store), `sitemap.xml`, `robots.txt`, `lang="pt-BR"`.
- Zero erros no console.

## Jeito de trabalhar
- Nomes de classes, variáveis e comentários em **português**. Cores e medidas só pelos tokens de `css/base.css`.
- Commits pequenos, mensagem em português no imperativo.
- Testar localmente: `python -m http.server 8000` (ou Live Server do VS Code) dentro desta pasta.
- Publicar: `npx wrangler deploy` dentro desta pasta (veja `docs/LEIA-ME.md`).
