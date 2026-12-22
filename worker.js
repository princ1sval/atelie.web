// Um endereço só para o site. Quem chega pelo www, pelo endereço antigo ou sem https
// vai para https://malumandalas.com.br, na mesma página. O resto são os arquivos desta pasta.
const ENDERECO = 'malumandalas.com.br';
const OUTROS = ['www.malumandalas.com.br', 'atelie-web.jp-princisval.workers.dev'];

export default {
  fetch(pedido, env) {
    const url = new URL(pedido.url);
    const semHttps = url.hostname === ENDERECO && url.protocol === 'http:';
    if (OUTROS.includes(url.hostname) || semHttps) {
      return Response.redirect(`https://${ENDERECO}${url.pathname}${url.search}`, 301);
    }
    return env.ASSETS.fetch(pedido);
  },
};
