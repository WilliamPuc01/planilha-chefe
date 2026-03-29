// src/types/index.ts

export type StatusFicha = "rascunho" | "finalizada" | "arquivada";
export type TipoFicha   = "manual" | "automatica";

export interface Insumo {
  id: string;
  nome: string;
  quantidade: string;
  unidade: string;
  custoUnitario: string;
  custoTotal: string;
}

export interface FichaTecnica {
  id: string;
  nome: string;
  categoria: string;
  responsaveis: string;
  insumos: Insumo[];
  modoPreparo: string[];
  rendimentoTotal: string;
  rendimentoPorcao: string;
  numeroPorcoes: string;
  observacoes: string;
  status: StatusFicha;
  tipo: TipoFicha;
  criadoEm: string;
  atualizadoEm: string;
}

export interface Usuario {
  nome: string;
  email: string;
  iniciais: string;
  cargo: string;
  plano: string;
}

export interface Usuario {
  nome: string;
  email: string;
  iniciais: string;
  cargo: string;
  plano: string;
}
