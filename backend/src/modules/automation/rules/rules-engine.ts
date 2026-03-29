// src/modules/automation/rules/rules-engine.ts

import { Injectable, Logger } from '@nestjs/common';
import {
  AutoGenerateInput,
  GeneratedTechnicalSheet,
} from '../interfaces/generated-technical-sheet.interface';
import { CategoryTemplate, TEMPLATES } from './generation-rules';

// ─── Keyword → template key map ──────────────────────────────────────────────

const KEYWORD_MAP: Array<{ keywords: string[]; templateKey: string }> = [
  { keywords: ['brigadeiro', 'trufado', 'docinho', 'bem-casado', 'ninho'], templateKey: 'brigadeiro' },
  { keywords: ['bolo', 'torta', 'cupcake', 'muffin', 'cake', 'cenoura', 'chocolate', 'formigueiro', 'pão de mel', 'red velvet'], templateKey: 'bolo' },
  { keywords: ['arroz', 'risoto', 'risotto', 'pilaf'], templateKey: 'arroz' },
  { keywords: ['massa', 'macarrão', 'nhoque', 'lasanha', 'espaguete', 'fettuccine', 'penne', 'linguine', 'talharim'], templateKey: 'massa' },
  { keywords: ['salada', 'caesar', 'caprese', 'coleslaw', 'tabule'], templateKey: 'salada' },
  { keywords: ['suco', 'vitamina', 'smoothie', 'shake', 'batida', 'drink', 'limonada', 'laranjada', 'bebida', 'caipirinha', 'mocktail'], templateKey: 'bebida' },
  { keywords: ['sobremesa', 'mousse', 'pudim', 'sorvete', 'gelato', 'torta fria', 'panna cotta', 'creme brulee', 'cheesecake', 'brownie', 'pavê', 'tiramisu'], templateKey: 'sobremesa' },
];

// ─── Rules Engine ─────────────────────────────────────────────────────────────

@Injectable()
export class RulesEngineService {
  private readonly logger = new Logger(RulesEngineService.name);

  /**
   * Generates a technical sheet draft using deterministic local rules.
   * No external calls — always works, even offline.
   */
  generate(input: AutoGenerateInput): GeneratedTechnicalSheet {
    const templateKey = this.resolveTemplateKey(input);
    const template    = TEMPLATES[templateKey] ?? TEMPLATES.default;
    const porcoes     = input.numeroPorcoes ?? 4;

    this.logger.log(
      `[RulesEngine] Template resolved: "${templateKey}" for nome="${input.nomePreparacao}"`,
    );

    const rendimentoTotalGrams = porcoes * template.rendimentoBasePorPorcaoGrams;

    return {
      nomePreparacao:           input.nomePreparacao,
      profissionaisResponsaveis: [],
      insumos:                  this.scaleInsumos(template, porcoes),
      modoPreparo:              [...template.modoPreparo],
      rendimentoTotal:          `${rendimentoTotalGrams} g`,
      rendimentoPorPorcao:      `${template.rendimentoBasePorPorcaoGrams} g`,
      tipo:                     'automatica',
      status:                   'rascunho',
    };
  }

  // ─── Private helpers ────────────────────────────────────────────────────────

  private resolveTemplateKey(input: AutoGenerateInput): string {
    const nome     = (input.nomePreparacao ?? '').toLowerCase();
    const category = (input.categoria      ?? '').toLowerCase();

    // 1. Nome tem prioridade máxima — keywords específicas no nome
    //    (ex: "bolo" no nome bate "sobremesa" na categoria)
    for (const entry of KEYWORD_MAP) {
      for (const kw of entry.keywords) {
        if (nome.includes(kw)) return entry.templateKey;
      }
    }

    // 2. Categoria como hint secundário — só se o nome não resolveu
    for (const entry of KEYWORD_MAP) {
      for (const kw of entry.keywords) {
        if (category.includes(kw)) return entry.templateKey;
      }
    }

    // 3. Categoria direta
    if (category === 'sobremesa')     return 'sobremesa';
    if (category === 'bebida')        return 'bebida';
    if (category === 'salada')        return 'salada';
    if (category === 'prato principal') return 'default';

    // 4. Fallback
    return 'default';
  }

  /**
   * Scales ingredient quantities proportionally to the number of portions.
   * Base templates are designed for 4 portions.
   */
  private scaleInsumos(template: CategoryTemplate, porcoes: number) {
    const BASE_PORTIONS = 4;
    const scaleFactor   = porcoes / BASE_PORTIONS;

    return template.insumos.map((insumo) => ({
      ...insumo,
      quantidade: parseFloat((insumo.quantidade * scaleFactor).toFixed(2)),
    }));
  }
}