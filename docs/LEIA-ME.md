# atelie web — como testar, publicar e usar no portfólio

## Testar no computador
Na raiz do repositório:

```
python -m http.server 8000
```
Abra `http://localhost:8000`. Para rever a abertura em câmera lenta: `http://localhost:8000/?intro=0.25`.

## Publicar no Cloudflare (igual ao psico-web)
1. Na raiz do repositório, rode `npx wrangler login` (só na primeira vez) e depois `npx wrangler deploy`.
2. O wrangler lê o `wrangler.jsonc` e publica a pasta como arquivos estáticos, sem os itens do `.assetsignore` (docs, CLAUDE.md, configurações).
3. O endereço fica `https://atelie-web.jp-princisval.workers.dev`. Se usar outro nome ou domínio, troque o endereço no `index.html` (canonical, `og:url`, `og:image`, JSON-LD), no `robots.txt` e no `sitemap.xml`.
4. Página que não existe cai na `404.html` (`not_found_handling` no `wrangler.jsonc`).

## Usar no princisval.com.br
- Link do card do portfólio: o endereço publicado acima.
- Print para o card: abra o endereço com `/#inicio` no fim (link de seção não roda a abertura), em 1280 × 800, e tire o print do topo.
- A prévia do link (WhatsApp, Instagram) usa `assets/img/compartilhar.jpg` (1200 × 630).

## De onde vem o conteúdo
- Do perfil público @malu.mandalas, lido em 22/12/2026: peças, tamanhos e cores (posts), preços de "Outras peças" (destaques), oficinas e frases da Malu.
- Das respostas da Malu, em 22/12/2026: fotos, prazos, pagamento, sinal e frete.
- As fotos das mandalas foram recortadas em círculo. Onde apareciam dedos segurando a peça, a borda foi retocada copiando o desenho da própria borda. As originais estão com a Malu.

Os exemplos do app (peças, histórias, preços e prazos) saíram do site.

## Trocar ou incluir uma foto
O passo a passo está no topo de `js/dados.js`. O selo "Foto em breve" some sozinho quando a peça ganha foto.

## Pendências (antes de virar site oficial do ateliê)
- [ ] Preço das mandalas por tamanho. Hoje o site diz "a combinar".
- [x] Autorização dos clientes para as fotos da mandala família, da mandala pet, do chaveiro pet e do enfeite de porta (confirmada em 22/12/2026).
- [ ] Preço e prazo dos enfeites de porta.
- [ ] Fotos da mandala 7 Chakras e das placas decorativas.
- [ ] Confirmar com a Malu se a mandala vermelha de pontos brancos é a Terracota.
- [ ] Confirmar o número do WhatsApp.
- [ ] Saber se dá para retirar a peça em Muriaé.
- [ ] Saber se há mandala pronta para vender. Se houver, criar a seção "Pronta entrega".
- [ ] Data e valor da próxima oficina.
- [ ] Autorização para usar depoimentos.
- [ ] Tirar o `noindex` do `index.html` quando o ateliê aprovar o site.
- [ ] Se tiver domínio próprio, trocar os endereços (item 3 acima).
