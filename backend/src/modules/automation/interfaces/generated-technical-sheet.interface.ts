// src/modules/automation/interfaces/generated-technical-sheet.interface.ts

export interface GeneratedInsumo {
  nome: string;
  quantidade: number;
  unidade: string;
  observacao?: string;
  custoUnitario?: number;
  custoTotal?: number;
}

export interface GeneratedTechnicalSheet {
  nomePreparacao: string;
  profissionaisResponsaveis: string[];
  insumos: GeneratedInsumo[];
  modoPreparo: string[];
  rendimentoTotal: string;
  rendimentoPorPorcao: string;
  tipo: 'automatica';
  status: 'rascunho';
}

export interface AutoGenerateInput {
  nomePreparacao: string;
  categoria?: string;
  numeroPorcoes?: number;
  observacoes?: string;
}

export type GenerationStrategy = 'rules' | 'provider' | 'hybrid';

export type SupportedAiProvider = 'openai' | 'anthropic';
