/* ==========================================================================
   DADOS do ateliê — peças, preços e temas do catálogo.
   É o único lugar para trocar o conteúdo do portfólio e de "Outras peças".
   Fonte: perfil público @malu.mandalas (posts e destaques) e respostas da
   Malu, tudo de 22/12/2026. Só entra aqui o que ela publicou ou confirmou.

   Fotos das mandalas: quadradas, com a borda da peça encostando nos quatro
   lados (o site mostra em círculo). Salve assets/img/mandalas/<nome>-400.webp
   e -800.webp e acrescente na peça:
     foto: '<nome>', descricaoImagem: 'o que aparece na foto'
   Fotos das outras peças: em pé, 4 por 5 (400x500 e 800x1000), em
   assets/img/pecas/. Com duas fotos, a peça ocupa duas colunas.
   Sem foto, o site desenha uma ilustração com as cores de `tons`, mostra o
   selo "Foto em breve" e põe a mandala no fim do portfólio.
   Fotos de famílias, pets e de peças com nome de cliente: só com autorização.
   ========================================================================== */
window.ATELIE = {
  nome: 'Malu Mandalas',
  whatsapp: '553287103005', // 55 + DDD + número, só dígitos (confirmado em 22/12/2026)

  temas: {
    familia: 'Família',
    pet: 'Pet',
    homenagem: 'Homenagem',
    casal: 'Casal',
    fe: 'Fé',
    outro: 'Outro',
  },

  // Tamanhos oferecidos no pedido, em cm. Preço: depende do que o cliente pedir, então o site não estima.
  tamanhos: [20, 30, 35, 40, 50],
  // Prazo de produção em dias úteis, por diâmetro (de 35 cm para cima é o mesmo)
  prazosMandala: [{ ate: 20, dias: 5 }, { ate: 30, dias: 7 }, { ate: Infinity, dias: 10 }],
  limiteIdeia: 500,

  // ---------- OUTRAS PEÇAS (preços dos destaques do Instagram) ----------
  // aPartirDe: true = valor inicial, varia com o desenho
  // preco e prazo: só nas peças em que a Malu passou (sem preco, o site diz "valor a combinar")
  // A ordem fecha as linhas sem buraco: 4 colunas no computador e 2 no celular (peça com duas fotos vale 2).
  outrasPecas: [
    {
      nome: 'Marca-páginas',
      descricao: 'Com mandala ou releituras de obras de arte. O preço é o das releituras.',
      preco: 65,
      aPartirDe: true,
      prazo: '3 a 5 dias úteis',
      fotos: [
        { arquivo: 'marca-pagina-mandala', alt: 'Marca-página com meia mandala azul, olhos gregos e pingente azul, sobre um livro aberto' },
        { arquivo: 'marca-paginas-arte', alt: 'Dois marca-páginas: um com a Vênus de Botticelli e outro com O Beijo, de Klimt' },
      ],
    },
    {
      nome: 'Chaveiros de mandala',
      descricao: 'Mandalas pequeninas para levar com você. Boas para lembrancinha.',
      preco: 15,
      aPartirDe: true,
      prazo: '3 dias úteis',
      fotos: [{ arquivo: 'chaveiro-mandala', alt: 'Chaveiro redondo com mandala vermelha, laranja e dourada em fundo preto, com pingente dourado' }],
    },
    {
      nome: 'Chaveiros pet',
      descricao: 'O seu bichinho pintado à mão num chaveiro redondo.',
      preco: 55,
      aPartirDe: true,
      prazo: '3 dias úteis',
      fotos: [{ arquivo: 'chaveiro-pet', alt: 'Chaveiro redondo laranja com um cachorro caramelo de língua de fora, na palma da mão' }],
    },
    {
      nome: 'Placas de proteção',
      descricao: 'Placa redonda com folhas, frase e cordão para pendurar.',
      preco: 34.9,
      aPartirDe: false,
      fotos: [
        { arquivo: 'placa-protecao', alt: 'Placa redonda azul com espadas-de-são-jorge, uma faca e a frase "Eu não ando só"' },
        { arquivo: 'placa-protecao-vermelha', alt: 'Placa redonda vermelha com espadas-de-são-jorge e a frase "E quem me protege não dorme", pendurada na parede por um cordão' },
      ],
    },
    {
      nome: 'Placas decorativas',
      descricao: 'Desenhos, flores e trechos de músicas e livros.',
      preco: 35,
      aPartirDe: true,
      fotos: [
        { arquivo: 'placa-luzes', alt: 'Placa redonda com montanhas sob um céu estrelado azul e roxo e a frase "Luzes me guiarão até em casa"' },
        { arquivo: 'placa-flores', alt: 'Placa redonda amarela com flores do campo e a frase "O que toca a alma permanece"' },
      ],
    },
    {
      nome: 'Pratinhos de barro',
      descricao: 'Com frase ou com pintura. O preço é o do pratinho de 12 cm.',
      preco: 55,
      aPartirDe: true,
      fotos: [
        { arquivo: 'pratinho-frase', alt: 'Pratinho de barro amarelo com borda de pontinhos rosa e a frase "O tempo é nossa morada"' },
        { arquivo: 'pratinho-noite-estrelada', alt: 'Prato de barro com a Noite Estrelada, de Van Gogh, pintada no centro' },
      ],
    },
    {
      nome: 'Enfeites de porta',
      descricao: 'Em pinus, pintados à mão. Este é de safári, com o nome da criança.',
      fotos: [{ arquivo: 'enfeite-porta', alt: 'Enfeite de porta redondo em madeira, com zebra, leão e girafa pintados embaixo do nome da criança' }],
    },
  ],

  // ---------- PORTFÓLIO (peças publicadas pela Malu) ----------
  // instagram: só em post que não mostra nem marca cliente
  mandalas: [
    {
      id: 'sol-e-lua',
      nome: 'Sol e Lua',
      tema: 'outro',
      subtitulo: 'Os opostos se atraem',
      descricao: 'Dizem que os opostos se atraem, e nesta peça eles se uniram: o sol e a lua dividem o mesmo círculo. Disponível para encomenda.',
      tamanhoCm: 35,
      cores: 'preto, cinza, branco, amarelo e laranja',
      foto: 'sol-e-lua',
      descricaoImagem: 'Mandala preta com um sol amarelo e laranja dentro de uma lua crescente de pontos brancos, com flores cinza em volta',
      instagram: 'https://www.instagram.com/p/DbrYZvjgBTj/',
    },
    {
      id: 'familia',
      nome: 'Mandala família',
      tema: 'familia',
      subtitulo: 'Transformar o simples em eterno',
      descricao: 'A família desenhada no centro do círculo, com o cachorro junto.',
      tamanhoCm: 45,
      cores: 'bege, marrom, branco e preto',
      foto: 'familia',
      descricaoImagem: 'Mandala clara com o retrato pintado de três pessoas de roupa preta e um cachorrinho branco no colo, cercado de pétalas em tons de marrom',
    },
    {
      id: 'pet',
      nome: 'Mandala pet',
      tema: 'pet',
      subtitulo: 'Alguns amores merecem ser guardados pra sempre',
      descricao: 'Um pedido para eternizar o carinho por uma companheira de quatro patas. Primeiro as marcações e a base, depois sombras, luzes e os últimos detalhes.',
      cores: 'marrom-claro, preto, branco e rosa',
      foto: 'pet',
      descricaoImagem: 'Mandala cor de madeira com o retrato de uma cachorra preta de boca aberta, o nome dela pintado em cima e pétalas de contorno preto em volta',
    },
    {
      id: 'jesus-misericordioso',
      nome: 'Jesus Misericordioso',
      tema: 'fe',
      subtitulo: 'Para um oratório',
      descricao: 'Feita para completar o oratório de quem encomendou, com Jesus no centro e pérolas em volta.',
      cores: 'bege, branco, marrom, rosa e azul',
      foto: 'jesus-misericordioso',
      descricaoImagem: 'Mandala cor de madeira crua com Jesus Misericordioso no centro, raios rosa e azul saindo do peito e pérolas aplicadas em volta',
    },
    {
      id: 'nossa-senhora',
      nome: 'Nossa Senhora com o Menino Jesus',
      tema: 'fe',
      subtitulo: 'Ponto por ponto',
      descricao: 'Mandala católica com Nossa Senhora e o Menino Jesus no centro, em branco e tons de azul.',
      cores: 'branco, azuis, amarelo e verde',
      foto: 'nossa-senhora',
      descricaoImagem: 'Mandala branca com Nossa Senhora de manto azul abraçada ao Menino Jesus, folhas verdes e borda de pontos azuis e amarelos',
    },
    {
      id: 'sagrado-coracao',
      nome: 'Sagrado Coração de Jesus',
      tema: 'fe',
      subtitulo: 'Um presente para a mãe',
      descricao: 'O pedido era uma mandala com Jesus do Sagrado Coração para presentear a mãe.',
      cores: 'vermelho, azul e branco',
      foto: 'sagrado-coracao',
      descricaoImagem: 'Mandala vermelha com Jesus de manto azul mostrando o Sagrado Coração, cercado de pontos brancos e pétalas azuis',
    },
    {
      id: 'espirito-santo',
      nome: 'Espírito Santo',
      tema: 'fe',
      subtitulo: 'Para receber quem chega',
      descricao: 'Mandala menor, feita para decorar a porta, com pingente claro.',
      tamanhoCm: 20,
      cores: 'preto, azuis e branco',
      foto: 'espirito-santo',
      descricaoImagem: 'Mandala preta com uma pomba branca de asas abertas no centro, cercada de pontos em tons de azul',
      instagram: 'https://www.instagram.com/p/DaVqZmHuBJc/',
    },
    {
      id: 'oba',
      nome: 'Obá',
      tema: 'fe',
      subtitulo: 'Guerreira valente e poderosa',
      descricao: 'Encomenda especial inspirada em Obá, orixá feminino de religiões de matrizes africanas, associada às águas turbulentas, às cachoeiras e aos rios revoltos.',
      tamanhoCm: 28,
      cores: 'preto, rosa, amarelo, laranja e branco',
      foto: 'oba',
      descricaoImagem: 'Mandala preta com Obá dançando de saia rosa e espada na mão, dentro de um anel de búzios e pontos coloridos',
      instagram: 'https://www.instagram.com/p/DXHzOonlq-Q/',
    },
    {
      id: 'borboleta',
      nome: 'Borboleta',
      tema: 'outro',
      subtitulo: 'Lembrança dos desenhos de infância',
      descricao: 'O pedido era uma borboleta rosa no fundo branco, para lembrar os desenhos que a cliente fazia quando criança.',
      cores: 'branco e tons de rosa',
      foto: 'borboleta',
      descricaoImagem: 'Mandala branca com uma borboleta rosa no centro e flores em tons de rosa na borda',
      instagram: 'https://www.instagram.com/p/DaLT0BJhYqp/',
    },
    {
      id: 'terracota',
      nome: 'Terracota',
      tema: 'outro',
      subtitulo: 'No tom do consultório',
      descricao: 'Pensada a partir de uma almofada terracota, para combinar com o consultório de quem encomendou.',
      cores: 'vermelho-alaranjado e branco',
      foto: 'terracota',
      descricaoImagem: 'Mandala vermelho-alaranjada com uma flor grande desenhada só com pontos brancos',
    },
    {
      id: 'olho-grego',
      nome: 'Olho Grego',
      tema: 'outro',
      subtitulo: 'Meio metro de pontinhos',
      descricao: 'Uma mandala grande com o olho grego como tema.',
      tamanhoCm: 50,
      cores: 'preto, tons de azul e branco',
      foto: 'olho-grego',
      descricaoImagem: 'Mandala preta com um olho grego no centro, feito de anéis de pontos azuis e brancos',
      instagram: 'https://www.instagram.com/p/C2KsCgwuvKl/',
    },
    {
      id: 'sete-chakras',
      nome: '7 Chakras',
      tema: 'outro',
      subtitulo: 'Também chamada de arco-íris',
      descricao: 'As cores do arco-íris como referência aos sete chakras.',
      tamanhoCm: 35,
      tons: ['#1E1E1E', '#8A4FA8', '#3E77B6', '#5FA35A', '#F2C94C', '#E98532', '#CF4436'],
      instagram: 'https://www.instagram.com/p/C2s6TzYr9T3/',
    },
  ],
};
