/* ==========================================================================
   DADOS do ateliê — peças, preços e temas do catálogo.
   É o único lugar para trocar o conteúdo do portfólio e de "Outras peças".
   Fonte: perfil público @malu.mandalas (posts e destaques lidos em 22/12/2026).
   Só entra aqui o que está publicado lá ou foi confirmado pela Malu.

   Fotos: enquanto a peça não tem foto, o site desenha uma ilustração com as
   cores de `tons` e mostra o selo "Foto em breve". Para pôr a foto real, salve
   assets/img/mandalas/<nome>-400.webp e -800.webp e acrescente na peça:
     foto: '<nome>', descricaoImagem: 'o que aparece na foto'
   Fotos de famílias, pets e homenagens: só com autorização dos clientes.
   ========================================================================== */
window.ATELIE = {
  nome: 'Malu Mandalas',
  whatsapp: '553287103005', // 55 + DDD + número, só dígitos (confirmar com a Malu)

  temas: {
    familia: 'Família',
    pet: 'Pet',
    homenagem: 'Homenagem',
    casal: 'Casal',
    fe: 'Fé',
    outro: 'Outro',
  },

  // Tamanhos oferecidos no pedido. Preço e prazo: falta a Malu passar, então o site não estima.
  tamanhos: [20, 30, 40, 50],
  limiteIdeia: 500,

  // ---------- OUTRAS PEÇAS (preços dos destaques do Instagram) ----------
  // aPartirDe: true = valor inicial, varia com o desenho
  outrasPecas: [
    { nome: 'Chaveiros de mandala', descricao: 'Mandalas pequeninas para levar com você. Boas para lembrancinha.', preco: 15, aPartirDe: true, tons: ['#1E1E1E', '#F2A33A', '#D9628B', '#F6F2DF'] },
    { nome: 'Chaveiros pet', descricao: 'O seu bichinho pintado à mão num chaveiro redondo.', preco: 55, aPartirDe: true, tons: ['#D9772B', '#F6F2DF', '#5A3A2B', '#F2E3A0'] },
    { nome: 'Marca-páginas', descricao: 'Inspirados em obras de arte, pintados à mão e com pingente.', preco: 65, aPartirDe: true, tons: ['#24406B', '#F2C94C', '#F6F2DF', '#7FA6D6'] },
    { nome: 'Placas de proteção', descricao: 'Placa redonda com folhas, frase e cordão para pendurar.', preco: 34.9, aPartirDe: false, tons: ['#A1412F', '#7E9B5B', '#F6F2DF', '#F2E3A0'] },
    { nome: 'Placas decorativas', descricao: 'Desenhos, flores e trechos de músicas e livros.', preco: 35, aPartirDe: true, tons: ['#EFE6CC', '#3E77B6', '#7E9B5B', '#D9628B'] },
    { nome: 'Pratinhos de barro', descricao: 'Pratinho de 12 cm com uma frase cercada de pontinhos.', preco: 55, aPartirDe: true, tons: ['#F2CF5B', '#D9628B', '#F6F2DF', '#A1412F'] },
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
      ilustracao: 'sol-e-lua',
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
      tons: ['#E3D2B4', '#5A3A2B', '#FFFCF3', '#2E2A26'],
    },
    {
      id: 'pet',
      nome: 'Mandala pet',
      tema: 'pet',
      subtitulo: 'Alguns amores merecem ser guardados pra sempre',
      descricao: 'Um pedido para eternizar o carinho por uma companheira de quatro patas. Primeiro as marcações e a base, depois sombras, luzes e os últimos detalhes.',
      cores: 'marrom-claro, preto, branco e rosa',
      tons: ['#B98F68', '#2E2A26', '#FFFCF3', '#E3A3A8'],
    },
    {
      id: 'jesus-misericordioso',
      nome: 'Jesus Misericordioso',
      tema: 'fe',
      subtitulo: 'Para um oratório',
      descricao: 'Feita para completar o oratório de quem encomendou, com Jesus no centro.',
      cores: 'bege, branco, marrom, rosa e azul',
      tons: ['#D8BE97', '#FFFCF3', '#7A4F35', '#DE8FA0', '#7FA6D6'],
    },
    {
      id: 'nossa-senhora',
      nome: 'Nossa Senhora com o Menino Jesus',
      tema: 'fe',
      subtitulo: 'Ponto por ponto',
      descricao: 'Mandala católica com Nossa Senhora e o Menino Jesus no centro, em branco e tons de azul.',
      cores: 'branco, azuis, amarelo e verde',
      tons: ['#F7F4EA', '#2F5C9A', '#7FA6D6', '#E8BE45', '#6E9460'],
    },
    {
      id: 'sagrado-coracao',
      nome: 'Sagrado Coração de Jesus',
      tema: 'fe',
      subtitulo: 'Um presente para a mãe',
      descricao: 'O pedido era uma mandala com Jesus do Sagrado Coração para presentear a mãe.',
      cores: 'vermelho, azul e branco',
      tons: ['#A8322C', '#FFFCF3', '#4B7DBB', '#F1C9BE'],
    },
    {
      id: 'espirito-santo',
      nome: 'Espírito Santo',
      tema: 'fe',
      subtitulo: 'Para receber quem chega',
      descricao: 'Mandala menor, feita para decorar a porta, com pingente claro.',
      tamanhoCm: 20,
      cores: 'preto, azuis e branco',
      tons: ['#1B1D22', '#3E77B6', '#A9C8EA', '#FFFCF3'],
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
      tons: ['#1E1C1E', '#DB5C8C', '#F2C94C', '#E98532', '#FFFCF3'],
      instagram: 'https://www.instagram.com/p/DXHzOonlq-Q/',
    },
    {
      id: 'borboleta',
      nome: 'Borboleta',
      tema: 'outro',
      subtitulo: 'Lembrança dos desenhos de infância',
      descricao: 'O pedido era uma borboleta rosa no fundo branco, para lembrar os desenhos que a cliente fazia quando criança.',
      cores: 'branco e tons de rosa',
      tons: ['#FFFCF3', '#D9628B', '#EFA9BF', '#B8406B'],
      instagram: 'https://www.instagram.com/p/DaLT0BJhYqp/',
    },
    {
      id: 'terracota',
      nome: 'Terracota',
      tema: 'outro',
      subtitulo: 'No tom do consultório',
      descricao: 'Pensada a partir de uma almofada terracota, para combinar com o consultório de quem encomendou.',
      cores: 'vermelho-alaranjado e branco',
      tons: ['#B4492F', '#FFFCF3', '#F1C9BE'],
    },
    {
      id: 'olho-grego',
      nome: 'Olho Grego',
      tema: 'outro',
      subtitulo: 'Meio metro de pontinhos',
      descricao: 'Uma mandala grande com o olho grego como tema.',
      tamanhoCm: 50,
      tons: ['#1F4C8F', '#FFFCF3', '#7FB2E5', '#16233B'],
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
