// Um endereço só para o site. Quem chega pelo www, pelo endereço antigo ou sem https
// vai para https://malumandalas.com.br, na mesma página. O resto são os arquivos desta pasta.
const ENDERECO = 'malumandalas.com.br';
const OUTROS = ['www.malumandalas.com.br', 'atelie-web.jp-princisval.workers.dev'];

export default {
  async fetch(pedido, env) {
    const url = new URL(pedido.url);
    const semHttps = url.hostname === ENDERECO && url.protocol === 'http:';
    if (OUTROS.includes(url.hostname) || semHttps) {
      return Response.redirect(`https://${ENDERECO}${url.pathname}${url.search}`, 301);
    }
    return semScriptDeFora(await env.ASSETS.fetch(pedido), pedido);
  },
};

// Em domínio próprio, o Cloudflare põe sozinho um script de medição de visitas nas páginas.
// O "no-transform" impede (LGPD). Como ele também desliga a compressão, ela é pedida aqui.
function semScriptDeFora(resposta, pedido) {
  if (!(resposta.headers.get('Content-Type') || '').includes('text/html')) return resposta;
  const pagina = new Response(resposta.body, resposta);
  pagina.headers.set('Cache-Control', 'public, max-age=0, must-revalidate, no-transform');
  const aceita = pedido.cf?.clientAcceptEncoding || pedido.headers.get('Accept-Encoding') || '';
  const compressao = ['br', 'gzip'].find((tipo) => aceita.includes(tipo));
  if (resposta.body && compressao) {
    pagina.headers.set('Content-Encoding', compressao);
    pagina.headers.append('Vary', 'Accept-Encoding');
  }
  return pagina;
}
