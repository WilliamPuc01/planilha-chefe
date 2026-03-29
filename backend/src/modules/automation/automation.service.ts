// src/modules/automation/automation.service.ts

import { Injectable, Logger, BadRequestException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

import { AutoGenerateTechnicalSheetDto } from './dto/auto-generate-technical-sheet.dto';
import {
  GeneratedTechnicalSheet,
  AutoGenerateInput,
  GenerationStrategy,
} from './interfaces/generated-technical-sheet.interface';
import { RulesEngineService } from './rules/rules-engine';
import { AiProviderService, AiProviderError } from './providers/ai.provider';

@Injectable()
export class AutomationService {
  private readonly logger = new Logger(AutomationService.name);

  constructor(
    private readonly config:       ConfigService,
    private readonly rulesEngine:  RulesEngineService,
    private readonly aiProvider:   AiProviderService,
  ) {}

  /**
   * Main orchestration method.
   * Selects and executes the correct generation strategy.
   */
  async autoGenerate(
    dto: AutoGenerateTechnicalSheetDto,
  ): Promise<GeneratedTechnicalSheet> {
    const strategy = this.resolveStrategy();

    this.logger.log(
      `[AutomationService] Strategy selected: "${strategy}" | Preparação: "${dto.nomePreparacao}"`,
    );

    const input: AutoGenerateInput = {
      nomePreparacao: dto.nomePreparacao.trim(),
      categoria:      dto.categoria?.trim(),
      numeroPorcoes:  dto.numeroPorcoes,
      observacoes:    dto.observacoes?.trim(),
    };

    switch (strategy) {
      case 'rules':
        return this.executeRules(input);

      case 'provider':
        return this.executeProvider(input);

      case 'hybrid':
        return this.executeHybrid(input);

      default:
        this.logger.warn(
          `[AutomationService] Unknown strategy "${strategy}", falling back to rules.`,
        );
        return this.executeRules(input);
    }
  }

  // ─── Strategy executors ───────────────────────────────────────────────────

  private executeRules(input: AutoGenerateInput): GeneratedTechnicalSheet {
    this.logger.log('[AutomationService] Executing local rules engine.');
    try {
      const result = this.rulesEngine.generate(input);
      this.logger.log('[AutomationService] Rules engine completed successfully.');
      return result;
    } catch (err) {
      this.logger.error('[AutomationService] Rules engine failed.', err);
      throw new BadRequestException(
        'Falha ao gerar ficha com motor de regras local.',
      );
    }
  }

  private async executeProvider(
    input: AutoGenerateInput,
  ): Promise<GeneratedTechnicalSheet> {
    this.logger.log('[AutomationService] Executing AI provider.');
    const result = await this.aiProvider.generate(input);
    this.logger.log('[AutomationService] AI provider completed successfully.');
    return result;
  }

  private async executeHybrid(
    input: AutoGenerateInput,
  ): Promise<GeneratedTechnicalSheet> {
    this.logger.log('[AutomationService] Executing hybrid strategy (AI first, rules fallback).');

    try {
      const result = await this.aiProvider.generate(input);
      this.logger.log('[AutomationService] Hybrid: AI provider succeeded.');
      return result;
    } catch (err) {
      const isKnownAiError = err instanceof AiProviderError;

      if (isKnownAiError) {
        this.logger.warn(
          `[AutomationService] Hybrid: AI provider failed (${err.message}). Activating fallback to rules engine.`,
        );
      } else {
        this.logger.warn(
          '[AutomationService] Hybrid: Unexpected error from AI provider. Activating fallback to rules engine.',
        );
      }

      return this.executeRules(input);
    }
  }

  // ─── Helpers ──────────────────────────────────────────────────────────────

  private resolveStrategy(): GenerationStrategy {
    const raw = (
      this.config.get<string>('AI_STRATEGY') ?? 'hybrid'
    ).toLowerCase();

    const valid: GenerationStrategy[] = ['rules', 'provider', 'hybrid'];

    if (valid.includes(raw as GenerationStrategy)) {
      return raw as GenerationStrategy;
    }

    this.logger.warn(
      `[AutomationService] Invalid AI_STRATEGY value "${raw}". Defaulting to "hybrid".`,
    );
    return 'hybrid';
  }
}
