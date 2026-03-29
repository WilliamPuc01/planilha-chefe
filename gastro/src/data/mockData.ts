// src/data/mockData.ts
import type { FichaTecnica, Usuario, Insumo } from "@/types";

export const mockUsuario: Usuario = {
  nome: "Danielle Carvalho",
  email: "danielle@blossomkitchen.com.br",
  iniciais: "DC",
  cargo: "Chef Executiva",
  plano: "Pro",
};

export const mockFichas: FichaTecnica[] = [
  {
    id: "FT-001",
    nome: "Risoto de Cogumelos com Trufas",
    categoria: "Prato Principal",
    responsaveis: "Danielle Carvalho, Mariana Lopes",
    insumos: [
      { id: "i1", nome: "Arroz Arbóreo", quantidade: "300", unidade: "g", custoUnitario: "18,90", custoTotal: "5,67" },
      { id: "i2", nome: "Cogumelo Shitake Fresco", quantidade: "250", unidade: "g", custoUnitario: "58,00", custoTotal: "14,50" },
      { id: "i3", nome: "Caldo de Legumes", quantidade: "1,2", unidade: "L", custoUnitario: "4,50", custoTotal: "5,40" },
      { id: "i4", nome: "Óleo de Trufa Negra", quantidade: "20", unidade: "mL", custoUnitario: "320,00", custoTotal: "6,40" },
      { id: "i5", nome: "Parmesão Ralado", quantidade: "80", unidade: "g", custoUnitario: "62,00", custoTotal: "4,96" },
      { id: "i6", nome: "Cebola Amarela", quantidade: "100", unidade: "g", custoUnitario: "4,50", custoTotal: "0,45" },
    ],
    modoPreparo: [
      "Aqueça o caldo de legumes em fogo baixo e mantenha quente durante todo o preparo.",
      "Em uma panela, aqueça azeite e refogue a cebola picada até ficar translúcida, cerca de 3 minutos.",
      "Adicione o arroz arbóreo e toste por 2 minutos, mexendo constantemente.",
      "Adicione vinho branco seco e mexa até absorver completamente.",
      "Acrescente o caldo quente aos poucos, uma concha por vez, mexendo sempre.",
      "Salteie os cogumelos shitake em manteiga com sal e pimenta. Reserve.",
      "Quando o arroz estiver al dente, incorpore os cogumelos, o parmesão e a manteiga fria.",
      "Finalize com óleo de trufa, acerte o tempero e sirva imediatamente.",
    ],
    rendimentoTotal: "1.200 g",
    rendimentoPorcao: "300 g",
    numeroPorcoes: "4",
    observacoes: "Servir imediatamente após o preparo. Não rechaufar. Alérgenos: glúten, lactose.",
    status: "finalizada",
    tipo: "automatica",
    criadoEm: "2026-03-25",
    atualizadoEm: "2026-03-25",
  },
  {
    id: "FT-002",
    nome: "Lasanha à Bolonhesa Artesanal",
    categoria: "Prato Principal",
    responsaveis: "Danielle Carvalho",
    insumos: [
      { id: "i1", nome: "Massa para Lasanha", quantidade: "500", unidade: "g", custoUnitario: "12,00", custoTotal: "6,00" },
      { id: "i2", nome: "Carne Moída Bovina", quantidade: "600", unidade: "g", custoUnitario: "28,50", custoTotal: "17,10" },
      { id: "i3", nome: "Molho de Tomate Artesanal", quantidade: "500", unidade: "mL", custoUnitario: "8,00", custoTotal: "4,00" },
      { id: "i4", nome: "Parmesão Ralado", quantidade: "150", unidade: "g", custoUnitario: "62,00", custoTotal: "9,30" },
    ],
    modoPreparo: [
      "Prepare o molho bolonhês: refogue cebola e alho, adicione a carne moída e doure bem.",
      "Acrescente o molho de tomate, ervas frescas e cozinhe em fogo baixo por 30 minutos.",
      "Prepare o molho béchamel com manteiga, farinha e leite integral.",
      "Monte a lasanha em camadas: molho, massa, bolonhesa, béchamel e parmesão.",
      "Repita as camadas até esgotar os ingredientes. Finalize com parmesão.",
      "Asse em forno pré-aquecido a 200°C por 35 minutos, até dourar.",
      "Deixe descansar 10 minutos antes de servir.",
    ],
    rendimentoTotal: "1.800 g",
    rendimentoPorcao: "300 g",
    numeroPorcoes: "6",
    observacoes: "Pode ser congelada por até 30 dias após assada e resfriada.",
    status: "finalizada",
    tipo: "manual",
    criadoEm: "2026-03-22",
    atualizadoEm: "2026-03-22",
  },
  {
    id: "FT-003",
    nome: "Panna Cotta de Lavanda",
    categoria: "Sobremesa",
    responsaveis: "Mariana Lopes",
    insumos: [
      { id: "i1", nome: "Creme de Leite Fresco", quantidade: "500", unidade: "mL", custoUnitario: "14,00", custoTotal: "7,00" },
      { id: "i2", nome: "Flores de Lavanda Secas", quantidade: "10", unidade: "g", custoUnitario: "85,00", custoTotal: "0,85" },
      { id: "i3", nome: "Gelatina em Pó Sem Sabor", quantidade: "12", unidade: "g", custoUnitario: "8,00", custoTotal: "0,96" },
      { id: "i4", nome: "Açúcar Refinado", quantidade: "80", unidade: "g", custoUnitario: "3,50", custoTotal: "0,28" },
    ],
    modoPreparo: [
      "Hidrate a gelatina em 3 colheres de água fria por 5 minutos.",
      "Aqueça o creme de leite com o açúcar e a lavanda até ferver levemente.",
      "Retire do fogo, tampe e deixe infusionar por 10 minutos.",
      "Coe a mistura, acrescente a gelatina hidratada e mexa até dissolver.",
      "Distribua em forminhas levemente untadas e refrigere por no mínimo 4 horas.",
    ],
    rendimentoTotal: "600 g",
    rendimentoPorcao: "100 g",
    numeroPorcoes: "6",
    observacoes: "Refrigerar por no mínimo 4 horas antes de servir. Alérgenos: lactose.",
    status: "rascunho",
    tipo: "automatica",
    criadoEm: "2026-03-18",
    atualizadoEm: "2026-03-18",
  },
];

// ─── Gerador automático de fichas (mock local) ────────────────

const BANCO_INSUMOS: Record<string, Insumo[]> = {
  default: [
    { id: "g1", nome: "Ingrediente Principal", quantidade: "500", unidade: "g", custoUnitario: "15,00", custoTotal: "7,50" },
    { id: "g2", nome: "Temperos e Ervas Frescas", quantidade: "30", unidade: "g", custoUnitario: "12,00", custoTotal: "0,36" },
    { id: "g3", nome: "Azeite Extra Virgem", quantidade: "50", unidade: "mL", custoUnitario: "42,00", custoTotal: "2,10" },
    { id: "g4", nome: "Alho", quantidade: "20", unidade: "g", custoUnitario: "18,00", custoTotal: "0,36" },
    { id: "g5", nome: "Cebola", quantidade: "100", unidade: "g", custoUnitario: "4,50", custoTotal: "0,45" },
    { id: "g6", nome: "Sal e Pimenta do Reino", quantidade: "5", unidade: "g", custoUnitario: "5,00", custoTotal: "0,03" },
  ],
  "sobremesa": [
    { id: "s1", nome: "Açúcar Refinado", quantidade: "200", unidade: "g", custoUnitario: "3,50", custoTotal: "0,70" },
    { id: "s2", nome: "Farinha de Trigo", quantidade: "250", unidade: "g", custoUnitario: "4,80", custoTotal: "1,20" },
    { id: "s3", nome: "Manteiga sem Sal", quantidade: "150", unidade: "g", custoUnitario: "32,00", custoTotal: "4,80" },
    { id: "s4", nome: "Ovos", quantidade: "3", unidade: "un", custoUnitario: "1,20", custoTotal: "3,60" },
    { id: "s5", nome: "Essência de Baunilha", quantidade: "5", unidade: "mL", custoUnitario: "45,00", custoTotal: "0,23" },
  ],
  "bebida": [
    { id: "b1", nome: "Base Líquida Principal", quantidade: "500", unidade: "mL", custoUnitario: "8,00", custoTotal: "4,00" },
    { id: "b2", nome: "Açúcar ou Adoçante", quantidade: "80", unidade: "g", custoUnitario: "3,50", custoTotal: "0,28" },
    { id: "b3", nome: "Frutas / Polpa", quantidade: "200", unidade: "g", custoUnitario: "12,00", custoTotal: "2,40" },
    { id: "b4", nome: "Gelo", quantidade: "200", unidade: "g", custoUnitario: "1,00", custoTotal: "0,20" },
  ],
};

const MODOS_PREPARO: Record<string, string[]> = {
  default: [
    "Separe e pese todos os ingredientes antes de iniciar o preparo (mise en place).",
    "Aqueça a panela ou frigideira em fogo médio. Adicione o azeite e aguarde atingir temperatura.",
    "Refogue o alho e a cebola picados até ficarem translúcidos e aromáticos.",
    "Adicione o ingrediente principal e cozinhe conforme necessário, respeitando o tempo ideal.",
    "Tempere com sal, pimenta e ervas frescas. Ajuste o sabor ao longo do preparo.",
    "Finalize o prato, ajuste a apresentação e sirva na temperatura adequada.",
  ],
  "sobremesa": [
    "Pré-aqueça o forno a 180°C e prepare a assadeira (unte ou forre com papel-manteiga).",
    "Peneire os ingredientes secos (farinha, açúcar, fermento) em uma tigela.",
    "Bata a manteiga com o açúcar até obter um creme claro e homogêneo.",
    "Adicione os ovos um a um, batendo bem após cada adição.",
    "Incorpore os ingredientes secos alternando com líquidos, em movimentos delicados.",
    "Leve ao forno pelo tempo indicado. Verifique o ponto com um palito.",
    "Retire do forno, aguarde esfriar antes de desenformar e finalizar.",
  ],
  "bebida": [
    "Higienize todos os ingredientes antes de iniciar o preparo.",
    "Processe a base líquida com as frutas no liquidificador até obter textura homogênea.",
    "Adicione o açúcar ou adoçante e bata novamente.",
    "Coe a mistura se necessário para remover fibras ou sementes.",
    "Ajuste a consistência com gelo ou água. Sirva imediatamente ou refrigere.",
  ],
};

export function gerarFichaAutomatica(
  nome: string,
  categoria: string,
  numeroPorcoes: string,
  observacoes: string
): Partial<FichaTecnica> {
  const catKey = categoria.toLowerCase();
  const insumosBase = BANCO_INSUMOS[catKey] ?? BANCO_INSUMOS.default;
  const modoBase    = MODOS_PREPARO[catKey] ?? MODOS_PREPARO.default;
  const porcoes     = Number(numeroPorcoes) || 4;
  const pesoPorcao  = catKey === "bebida" ? 250 : catKey === "sobremesa" ? 120 : 300;
  const rendTotal   = porcoes * pesoPorcao;

  return {
    nome,
    categoria: categoria || "Prato Principal",
    responsaveis: mockUsuario.nome,
    insumos: insumosBase.map((i, idx) => ({
      ...i,
      id: `gen-${idx}`,
    })),
    modoPreparo: modoBase,
    numeroPorcoes: String(porcoes),
    rendimentoTotal: `${rendTotal.toLocaleString("pt-BR")} g`,
    rendimentoPorcao: `${pesoPorcao} g`,
    observacoes: observacoes || "Verifique temperaturas e temperos antes de servir.",
    status: "rascunho" as const,
    tipo: "automatica" as const,
  };
}
