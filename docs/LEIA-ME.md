# atelie web — como testar, publicar e usar no portfólio

## Testar no computador
Na raiz do repositório:

```
python -m http.server 8000
```
Abra `http://localhost:8000`. Para rever a abertura em câmera lenta: `http://localhost:8000/?intro=0.25`.

## Publicar no Cloudflare
1. Na raiz do repositório, rode `npx wrangler login` (só na primeira vez) e depois `npx wrangler deploy`.
2. O wrangler lê o `wrangler.jsonc` e publica a pasta como arquivos estáticos, sem os itens do `.assetsignore` (docs, CLAUDE.md, configurações).
3. O endereço é `https://malumandalas.com.br`: registrado no Registro.br, com o DNS no Cloudflare e ligado ao Worker pelos `routes` do `wrangler.jsonc`.
4. O `worker.js` leva para lá quem chega pelo `www`, pelo endereço antigo (`atelie-web.jp-princisval.workers.dev`) ou sem https. Ele também impede que o Cloudflare coloque o script de medição de visitas dele (Web Analytics) nas páginas.
5. Página que não existe cai na `404.html` (`not_found_handling` no `wrangler.jsonc`).
6. Se um dia o domínio mudar, troque o endereço no `index.html` (canonical, `og:url`, `og:image`, JSON-LD), no `robots.txt`, no `sitemap.xml`, no `wrangler.jsonc` e no `worker.js`.

## Usar no princisval.com.br
- Link do card do portfólio: o endereço publicado acima.
- Print para o card: abra o endereço com `/#inicio` no fim (link de seção não roda a abertura), em 1280 × 800, e tire o print do topo.
- A prévia do link (WhatsApp, Instagram) usa `assets/img/compartilhar.jpg` (1200 × 630).

## De onde vem o conteúdo
- Do perfil público @malu.mandalas, lido em 22/12/2026: peças, tamanhos e cores (posts), preços de "Outras peças" (destaques), oficinas e frases da Malu.
- Das respostas da Malu, em 22/12/2026: fotos, prazos, pagamento, sinal e frete.
- A logo (flor de lótus) é a da Malu, redesenhada em vetor por cima da imagem original para ficar nítida em qualquer tamanho.
- As fotos das mandalas foram recortadas em círculo. Onde apareciam dedos segurando a peça, a borda foi retocada copiando o desenho da própria borda. As originais estão com a Malu.
- Na foto da seção "O ateliê", a cabeça da cachorrinha da Malu veio de outra foto dela, de pelo tosado.

Os exemplos do app (peças, histórias, preços e prazos) saíram do site.

## Trocar ou incluir uma foto
O passo a passo está no topo de `js/dados.js`. O selo "Foto em breve" some sozinho quando a peça ganha foto.

## Pendências
- [x] Preço das mandalas e dos enfeites de porta: não há valor fixo, depende do que o cliente pedir (confirmado em 22/12/2026). O site diz "a combinar".
- [x] Autorização dos clientes para as fotos da mandala família, da mandala pet, do chaveiro pet e do enfeite de porta (confirmada em 22/12/2026).
- [ ] Prazo das placas, dos pratinhos e dos enfeites de porta. Hoje o site diz que a Malu passa na conversa.
- [ ] Foto da mandala 7 Chakras.
- [ ] Confirmar com a Malu se a mandala vermelha de pontos brancos é a Terracota.
- [x] Número do WhatsApp (confirmado em 22/12/2026).
- [ ] Saber se dá para retirar a peça em Muriaé.
- [ ] Saber se há mandala pronta para vender. Se houver, criar a seção "Pronta entrega".
- [ ] Data e valor da próxima oficina.
- [ ] Autorização para usar depoimentos.
- [x] Site aprovado pelo ateliê e liberado para o Google (22/12/2026).
- [x] Domínio próprio: `malumandalas.com.br`, registrado em 22/12/2026. Vence em 22/12/2027.
