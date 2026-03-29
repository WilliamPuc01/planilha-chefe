// src/modules/automation/rules/generation-rules.ts

import { GeneratedInsumo } from '../interfaces/generated-technical-sheet.interface';

export interface CategoryTemplate {
  insumos: GeneratedInsumo[];
  modoPreparo: string[];
  rendimentoBasePorPorcaoGrams: number;
  descricaoRendimento: string;
}

// ─── Templates por categoria ─────────────────────────────────────────────────

export const TEMPLATES: Record<string, CategoryTemplate> = {

  // ── Brigadeiro / Doce cremoso ──────────────────────────────────────────────
  brigadeiro: {
    insumos: [
      { nome: 'Leite condensado', quantidade: 395, unidade: 'g', observacao: '1 lata', custoUnitario: 0, custoTotal: 0 },
      { nome: 'Chocolate em pó 50% cacau', quantidade: 30, unidade: 'g', observacao: '', custoUnitario: 0, custoTotal: 0 },
      { nome: 'Manteiga sem sal', quantidade: 15, unidade: 'g', observacao: '', custoUnitario: 0, custoTotal: 0 },
      { nome: 'Granulado de chocolate', quantidade: 50, unidade: 'g', observacao: 'para cobertura', custoUnitario: 0, custoTotal: 0 },
    ],
    modoPreparo: [
      'Em uma panela de fundo grosso, combine o leite condensado, o chocolate em pó e a manteiga.',
      'Cozinhe em fogo médio-baixo, mexendo constantemente com uma espátula, por aproximadamente 10 minutos.',
      'O ponto está correto quando ao passar a espátula, o fundo da panela fica visível por alguns segundos.',
      'Transfira para um prato untado e deixe esfriar completamente em temperatura ambiente.',
      'Unte as mãos com manteiga e molde os brigadeiros no tamanho desejado.',
      'Passe cada brigadeiro no granulado de chocolate e coloque em forminhas individuais.',
    ],
    rendimentoBasePorPorcaoGrams: 25,
    descricaoRendimento: 'brigadeiros de 25 g',
  },

  // ── Bolo ──────────────────────────────────────────────────────────────────
  bolo: {
    insumos: [
      { nome: 'Farinha de trigo', quantidade: 300, unidade: 'g', observacao: 'peneirada', custoUnitario: 0, custoTotal: 0 },
      { nome: 'Açúcar refinado', quantidade: 250, unidade: 'g', observacao: '', custoUnitario: 0, custoTotal: 0 },
      { nome: 'Ovos', quantidade: 3, unidade: 'un', observacao: 'temperatura ambiente', custoUnitario: 0, custoTotal: 0 },
      { nome: 'Manteiga sem sal', quantidade: 120, unidade: 'g', observacao: 'amolecida', custoUnitario: 0, custoTotal: 0 },
      { nome: 'Leite integral', quantidade: 240, unidade: 'mL', observacao: '', custoUnitario: 0, custoTotal: 0 },
      { nome: 'Fermento químico em pó', quantidade: 10, unidade: 'g', observacao: '1 colher de sopa', custoUnitario: 0, custoTotal: 0 },
      { nome: 'Sal', quantidade: 2, unidade: 'g', observacao: 'uma pitada', custoUnitario: 0, custoTotal: 0 },
    ],
    modoPreparo: [
      'Pré-aqueça o forno a 180°C e prepare a forma (unte com manteiga e farinha ou use papel-manteiga).',
      'Peneire a farinha de trigo junto com o sal e reserve.',
      'Na batedeira, bata a manteiga amolecida com o açúcar até obter um creme claro e fofo, por cerca de 5 minutos.',
      'Adicione os ovos um a um, batendo bem após cada adição.',
      'Reduza a velocidade e adicione os ingredientes secos alternando com o leite, começando e terminando com a farinha.',
      'Por último, adicione o fermento e misture delicadamente com uma espátula.',
      'Despeje a massa na forma preparada e asse por 35–40 minutos, ou até o palito sair limpo.',
      'Deixe esfriar 10 minutos antes de desenformar.',
    ],
    rendimentoBasePorPorcaoGrams: 120,
    descricaoRendimento: 'fatias de 120 g',
  },

  // ── Arroz ─────────────────────────────────────────────────────────────────
  arroz: {
    insumos: [
      { nome: 'Arroz agulhinha', quantidade: 300, unidade: 'g', observacao: 'lavado', custoUnitario: 0, custoTotal: 0 },
      { nome: 'Água', quantidade: 600, unidade: 'mL', observacao: 'quente', custoUnitario: 0, custoTotal: 0 },
      { nome: 'Alho', quantidade: 20, unidade: 'g', observacao: 'picado finamente', custoUnitario: 0, custoTotal: 0 },
      { nome: 'Cebola', quantidade: 60, unidade: 'g', observacao: 'picada', custoUnitario: 0, custoTotal: 0 },
      { nome: 'Azeite de oliva', quantidade: 30, unidade: 'mL', observacao: '', custoUnitario: 0, custoTotal: 0 },
      { nome: 'Sal', quantidade: 8, unidade: 'g', observacao: 'ajustar a gosto', custoUnitario: 0, custoTotal: 0 },
    ],
    modoPreparo: [
      'Lave o arroz em água corrente até a água sair limpa e escorra bem.',
      'Em uma panela, aqueça o azeite em fogo médio.',
      'Refogue a cebola picada por 2 minutos até amolecer, depois adicione o alho e refogue por mais 1 minuto.',
      'Adicione o arroz lavado e toste por 2–3 minutos, mexendo sempre, até os grãos ficarem opacos.',
      'Acrescente a água quente e o sal. Mexa uma vez e tampe a panela.',
      'Cozinhe em fogo baixo por 15–18 minutos, até a água secar completamente.',
      'Desligue o fogo e deixe descansar tampado por 5 minutos antes de soltar os grãos com um garfo.',
    ],
    rendimentoBasePorPorcaoGrams: 180,
    descricaoRendimento: 'porções de 180 g',
  },

  // ── Massa / Macarrão ──────────────────────────────────────────────────────
  massa: {
    insumos: [
      { nome: 'Massa de macarrão seca', quantidade: 400, unidade: 'g', observacao: '', custoUnitario: 0, custoTotal: 0 },
      { nome: 'Água', quantidade: 4000, unidade: 'mL', observacao: 'para cozimento', custoUnitario: 0, custoTotal: 0 },
      { nome: 'Sal grosso', quantidade: 20, unidade: 'g', observacao: 'para a água', custoUnitario: 0, custoTotal: 0 },
      { nome: 'Molho de tomate artesanal', quantidade: 500, unidade: 'mL', observacao: '', custoUnitario: 0, custoTotal: 0 },
      { nome: 'Azeite de oliva extra virgem', quantidade: 30, unidade: 'mL', observacao: '', custoUnitario: 0, custoTotal: 0 },
      { nome: 'Alho', quantidade: 25, unidade: 'g', observacao: 'laminado', custoUnitario: 0, custoTotal: 0 },
      { nome: 'Queijo parmesão ralado', quantidade: 50, unidade: 'g', observacao: 'para finalizar', custoUnitario: 0, custoTotal: 0 },
      { nome: 'Manjericão fresco', quantidade: 10, unidade: 'g', observacao: 'folhas inteiras', custoUnitario: 0, custoTotal: 0 },
    ],
    modoPreparo: [
      'Ferva 4 litros de água com sal grosso em panela grande.',
      'Cozinhe a massa conforme o tempo indicado na embalagem menos 2 minutos (al dente).',
      'Reserve 1 xícara da água do cozimento antes de escorrer.',
      'Em frigideira larga, aqueça o azeite e doure o alho laminado em fogo baixo.',
      'Adicione o molho de tomate e cozinhe por 5 minutos em fogo médio.',
      'Acrescente a massa escorrida diretamente na frigideira com o molho.',
      'Adicione a água do cozimento reservada aos poucos, se necessário, para a textura desejada.',
      'Finalize com parmesão ralado e folhas de manjericão fresco.',
    ],
    rendimentoBasePorPorcaoGrams: 280,
    descricaoRendimento: 'porções de 280 g',
  },

  // ── Salada ────────────────────────────────────────────────────────────────
  salada: {
    insumos: [
      { nome: 'Alface americana', quantidade: 200, unidade: 'g', observacao: 'folhas lavadas e secas', custoUnitario: 0, custoTotal: 0 },
      { nome: 'Tomate cereja', quantidade: 150, unidade: 'g', observacao: 'cortado ao meio', custoUnitario: 0, custoTotal: 0 },
      { nome: 'Pepino japonês', quantidade: 100, unidade: 'g', observacao: 'em rodelas', custoUnitario: 0, custoTotal: 0 },
      { nome: 'Cebola roxa', quantidade: 60, unidade: 'g', observacao: 'em meias-luas finas', custoUnitario: 0, custoTotal: 0 },
      { nome: 'Azeite de oliva extra virgem', quantidade: 30, unidade: 'mL', observacao: '', custoUnitario: 0, custoTotal: 0 },
      { nome: 'Vinagre balsâmico', quantidade: 15, unidade: 'mL', observacao: '', custoUnitario: 0, custoTotal: 0 },
      { nome: 'Sal', quantidade: 4, unidade: 'g', observacao: '', custoUnitario: 0, custoTotal: 0 },
      { nome: 'Pimenta-do-reino moída na hora', quantidade: 2, unidade: 'g', observacao: '', custoUnitario: 0, custoTotal: 0 },
    ],
    modoPreparo: [
      'Lave e higienize todas as folhas e vegetais em solução clorada por 15 minutos. Enxágue bem.',
      'Seque as folhas com centrífuga ou papel toalha para não diluir o tempero.',
      'Corte os legumes no tamanho e formato desejados.',
      'Prepare o vinagrete emulsionando o azeite com o vinagre balsâmico, sal e pimenta.',
      'Monte a salada com as folhas na base, distribua os legumes por cima.',
      'Regue com o vinagrete apenas na hora de servir para manter a crocância.',
    ],
    rendimentoBasePorPorcaoGrams: 150,
    descricaoRendimento: 'porções de 150 g',
  },

  // ── Bebida / Suco / Vitamina ──────────────────────────────────────────────
  bebida: {
    insumos: [
      { nome: 'Fruta principal (polpa ou fresca)', quantidade: 300, unidade: 'g', observacao: 'higienizada e descascada', custoUnitario: 0, custoTotal: 0 },
      { nome: 'Água filtrada ou leite', quantidade: 400, unidade: 'mL', observacao: '', custoUnitario: 0, custoTotal: 0 },
      { nome: 'Açúcar demerara', quantidade: 40, unidade: 'g', observacao: 'ajustar ao paladar', custoUnitario: 0, custoTotal: 0 },
      { nome: 'Gelo', quantidade: 200, unidade: 'g', observacao: 'opcional', custoUnitario: 0, custoTotal: 0 },
    ],
    modoPreparo: [
      'Higienize e descasque as frutas. Remova sementes e partes fibrosas.',
      'Coloque as frutas no liquidificador com metade do líquido.',
      'Bata em velocidade alta por 1–2 minutos até obter mistura homogênea.',
      'Adicione o restante do líquido, o açúcar e o gelo.',
      'Bata novamente por 30 segundos.',
      'Coe em peneira fina se preferir textura mais lisa.',
      'Sirva imediatamente ou conserve refrigerado por no máximo 2 horas.',
    ],
    rendimentoBasePorPorcaoGrams: 250,
    descricaoRendimento: 'copos de 250 mL',
  },

  // ── Sobremesa genérica ────────────────────────────────────────────────────
  sobremesa: {
    insumos: [
      { nome: 'Ingrediente base doce', quantidade: 300, unidade: 'g', observacao: '', custoUnitario: 0, custoTotal: 0 },
      { nome: 'Açúcar', quantidade: 150, unidade: 'g', observacao: '', custoUnitario: 0, custoTotal: 0 },
      { nome: 'Manteiga', quantidade: 80, unidade: 'g', observacao: 'sem sal', custoUnitario: 0, custoTotal: 0 },
      { nome: 'Ovos', quantidade: 2, unidade: 'un', observacao: '', custoUnitario: 0, custoTotal: 0 },
    ],
    modoPreparo: [
      'Separe e pese todos os ingredientes antes de iniciar o preparo (mise en place).',
      'Prepare o equipamento e a forma adequados para a sobremesa.',
      'Combine os ingredientes conforme a técnica indicada pela preparação.',
      'Controle a temperatura e o tempo com precisão.',
      'Finalize com decoração adequada antes de servir.',
    ],
    rendimentoBasePorPorcaoGrams: 100,
    descricaoRendimento: 'porções de 100 g',
  },

  // ── Prato genérico (default) ───────────────────────────────────────────────
  default: {
    insumos: [
      { nome: 'Ingrediente principal', quantidade: 400, unidade: 'g', observacao: '', custoUnitario: 0, custoTotal: 0 },
      { nome: 'Cebola', quantidade: 80, unidade: 'g', observacao: 'picada', custoUnitario: 0, custoTotal: 0 },
      { nome: 'Alho', quantidade: 20, unidade: 'g', observacao: 'picado', custoUnitario: 0, custoTotal: 0 },
      { nome: 'Azeite de oliva', quantidade: 30, unidade: 'mL', observacao: '', custoUnitario: 0, custoTotal: 0 },
      { nome: 'Sal', quantidade: 6, unidade: 'g', observacao: 'a gosto', custoUnitario: 0, custoTotal: 0 },
      { nome: 'Pimenta-do-reino', quantidade: 2, unidade: 'g', observacao: 'a gosto', custoUnitario: 0, custoTotal: 0 },
      { nome: 'Ervas frescas', quantidade: 15, unidade: 'g', observacao: 'a gosto', custoUnitario: 0, custoTotal: 0 },
    ],
    modoPreparo: [
      'Separe e pese todos os ingredientes (mise en place).',
      'Aqueça a panela ou frigideira em fogo médio e adicione o azeite.',
      'Refogue a cebola até ficar translúcida, depois adicione o alho.',
      'Adicione o ingrediente principal e cozinhe até atingir o ponto correto.',
      'Tempere com sal, pimenta e ervas frescas.',
      'Finalize a preparação, corrija o tempero e sirva na temperatura adequada.',
    ],
    rendimentoBasePorPorcaoGrams: 200,
    descricaoRendimento: 'porções de 200 g',
  },
};
