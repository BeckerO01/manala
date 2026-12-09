// Peças de exemplo da Manala (moda feminina). Preços e fichas são provisórios: trocar pelos reais.
export const COLECAO = 'Verão 26';

export const ENTREGA = [
  ['Envio', 'Em 2 dias úteis'],
  ['Frete', 'Grátis acima de R$ 400'],
  ['Trocas', '30 dias'],
];

export const PECAS = [
  {
    slug: 'vestido-midi-linho-areia', nome: 'Vestido midi linho areia', cat: 'Vestido', preco: 289,
    desc: 'Linho lavado, alças finas e decote reto. Cai solto até o meio da canela e amarra nas costas.',
    ficha: [['Tecido', 'Linho 100%'], ['Modelagem', 'Solta, midi'], ['Cor', 'Areia'], ['Lavagem', 'À mão, fria']],
    alt: 'Vestido midi de linho cor areia com alças finas',
  },
  {
    slug: 'blusa-trico-off-white', nome: 'Blusa tricô off-white', cat: 'Blusa', preco: 159,
    desc: 'Tricô leve de algodão, cropped, gola canoa e manga três quartos.',
    ficha: [['Tecido', 'Tricô 100% algodão'], ['Modelagem', 'Cropped'], ['Cor', 'Off-white'], ['Lavagem', 'À mão, fria']],
    alt: 'Blusa cropped de tricô off-white com gola canoa',
  },
  {
    slug: 'saia-longa-cetim-chocolate', nome: 'Saia longa cetim chocolate', cat: 'Saia', preco: 219,
    desc: 'Cetim fluido cortado no viés, cintura com elástico embutido e comprimento até o tornozelo.',
    ficha: [['Tecido', 'Cetim de viscose'], ['Modelagem', 'Evasê, longa'], ['Cor', 'Chocolate'], ['Lavagem', 'À mão, fria']],
    alt: 'Saia longa de cetim marrom chocolate',
  },
  {
    slug: 'calca-pantalona-caramelo', nome: 'Calça pantalona caramelo', cat: 'Calça', preco: 249,
    desc: 'Alfaiataria leve, cintura alta com pregas e perna ampla que cobre o sapato.',
    ficha: [['Tecido', 'Alfaiataria de viscose'], ['Modelagem', 'Cintura alta, pantalona'], ['Cor', 'Caramelo'], ['Lavagem', 'Fria, do avesso']],
    alt: 'Calça pantalona de alfaiataria cor caramelo',
  },
];

// Próximas peças (fotos geradas no Figma, ainda não exportadas): mover para PECAS quando as fotos estiverem em public/img.
export const PROXIMAS = [
  {
    slug: 'camisa-linho-creme', nome: 'Camisa linho creme', cat: 'Camisa', preco: 199,
    desc: 'Oversized, ombro caído e botões de madrepérola. Usa aberta por cima ou amarrada na cintura.',
    ficha: [['Tecido', 'Linho 100%'], ['Modelagem', 'Oversized'], ['Cor', 'Creme'], ['Lavagem', 'À mão, fria']],
    alt: 'Camisa oversized de linho cor creme',
  },
  {
    slug: 'body-canelado-cacau', nome: 'Body canelado cacau', cat: 'Body', preco: 129,
    desc: 'Malha canelada com elastano, decote quadrado e alça larga. Justo sem marcar.',
    ficha: [['Tecido', 'Canelado de algodão com elastano'], ['Modelagem', 'Justa'], ['Cor', 'Cacau'], ['Lavagem', 'Fria']],
    alt: 'Body de malha canelada marrom cacau com decote quadrado',
  },
  {
    slug: 'cardigan-trico-mocha', nome: 'Cardigan tricô mocha', cat: 'Cardigan', preco: 239,
    desc: 'Tricô macio, curto, com botões forrados. Fica sozinho ou aberto sobre o vestido.',
    ficha: [['Tecido', 'Tricô de algodão e viscose'], ['Modelagem', 'Curta, justa'], ['Cor', 'Mocha'], ['Lavagem', 'À mão, fria']],
    alt: 'Cardigan curto de tricô cor mocha com botões',
  },
  {
    slug: 'vestido-slip-champagne', nome: 'Vestido slip champagne', cat: 'Vestido', preco: 269,
    desc: 'Cetim com brilho suave, alças reguláveis e caimento no viés até o tornozelo.',
    ficha: [['Tecido', 'Cetim de viscose'], ['Modelagem', 'Slip, longo'], ['Cor', 'Champagne'], ['Lavagem', 'À mão, fria']],
    alt: 'Vestido slip longo de cetim cor champagne',
  },
];

PECAS.forEach((p, i) => {
  p.n = String(i + 1).padStart(2, '0');
  p.tamanhos = p.tamanhos || ['P', 'M', 'G', 'GG'];
  p.url = `/peca/${p.slug}/`;
});

export const money = (v) => `R$ ${v.toLocaleString('pt-BR')}`;
