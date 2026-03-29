// src/modules/automation/providers/ai.provider.ts

import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import {
  AutoGenerateInput,
  GeneratedTechnicalSheet,
  GeneratedInsumo,
  SupportedAiProvider,
} from '../interfaces/generated-technical-sheet.interface';

// ─── Custom errors ────────────────────────────────────────────────────────────

export class AiProviderError extends Error {
  constructor(
    message: string,
    public readonly cause?: unknown,
  ) {
    super(message);
    this.name = 'AiProviderError';
  }
}

export class AiResponseParseError extends AiProviderError {
  constructor(raw: string, cause?: unknown) {
    super(`Falha ao interpretar resposta da IA. Resposta recebida: "${raw.slice(0, 200)}"`, cause);
    this.name = 'AiResponseParseError';
  }
}

export class AiKeyMissingError extends AiProviderError {
  constructor(provider: string) {
    super(`Chave da API não configurada para o provider: ${provider}`);
    this.name = 'AiKeyMissingError';
  }
}

export class AiUnsupportedProviderError extends AiProviderError {
  constructor(provider: string) {
    super(`Provider de IA não suportado: "${provider}". Valores aceitos: openai, anthropic`);
    this.name = 'AiUnsupportedProviderError';
  }
}

// ─── AI Provider Service ──────────────────────────────────────────────────────

@Injectable()
export class AiProviderService {
  private readonly logger = new Logger(AiProviderService.name);

  constructor(private readonly config: ConfigService) {}

  /**
   * Entry point: routes to the correct AI provider.
   */
  async generate(input: AutoGenerateInput): Promise<GeneratedTechnicalSheet> {
    const provider = (
      this.config.get<string>('AI_PROVIDER') ?? 'openai'
    ).toLowerCase() as SupportedAiProvider;

    this.logger.log(`[AiProvider] Using provider: ${provider}`);

    switch (provider) {
      case 'openai':
        return this.generateWithOpenAi(input);
      case 'anthropic':
        return this.generateWithAnthropic(input);
      default:
        throw new AiUnsupportedProviderError(provider);
    }
  }

  // ─── OpenAI ──────────────────────────────────────────────────────────────

  private async generateWithOpenAi(
    input: AutoGenerateInput,
  ): Promise<GeneratedTechnicalSheet> {
    const apiKey = this.config.get<string>('OPENAI_API_KEY');
    if (!apiKey) throw new AiKeyMissingError('openai');

    const model  = this.config.get<string>('OPENAI_MODEL') ?? 'gpt-4.1-mini';
    const prompt = this.buildPrompt(input);

    this.logger.log(`[AiProvider/OpenAI] Sending request to model: ${model}`);

    let rawJson: string;

    try {
      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type':  'application/json',
          'Authorization': `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model,
          temperature: 0.4,
          max_tokens:  4000,
          messages: [
            {
              role:    'system',
              content: this.buildSystemPrompt(),
            },
            {
              role:    'user',
              content: prompt,
            },
          ],
          response_format: { type: 'json_object' },
        }),
      });

      if (!response.ok) {
        const errBody = await response.text();
        throw new AiProviderError(
          `OpenAI retornou status ${response.status}: ${errBody.slice(0, 300)}`,
        );
      }

      const data = (await response.json()) as {
        choices: { message: { content: string } }[];
      };

      rawJson = data?.choices?.[0]?.message?.content ?? '';
    } catch (err) {
      if (err instanceof AiProviderError) throw err;
      throw new AiProviderError('Erro de rede ao chamar OpenAI.', err);
    }

    return this.parseAndValidate(rawJson, input);
  }

  // ─── Anthropic ────────────────────────────────────────────────────────────

  private async generateWithAnthropic(
    input: AutoGenerateInput,
  ): Promise<GeneratedTechnicalSheet> {
    const apiKey = this.config.get<string>('ANTHROPIC_API_KEY');
    if (!apiKey) throw new AiKeyMissingError('anthropic');

    const model  = this.config.get<string>('ANTHROPIC_MODEL') ?? 'claude-sonnet-4-6';
    const prompt = this.buildPrompt(input);

    this.logger.log(`[AiProvider/Anthropic] Sending request to model: ${model}`);

    let rawJson: string;

    try {
      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type':      'application/json',
          'x-api-key':         apiKey,
          'anthropic-version': '2023-06-01',
        },
        body: JSON.stringify({
          model,
          max_tokens: 4000,
          system: this.buildSystemPrompt(),
          messages: [{ role: 'user', content: prompt }],
        }),
      });

      if (!response.ok) {
        const errBody = await response.text();
        throw new AiProviderError(
          `Anthropic retornou status ${response.status}: ${errBody.slice(0, 300)}`,
        );
      }

      const data = (await response.json()) as {
        content: { type: string; text: string }[];
      };

      rawJson = data?.content?.find((b) => b.type === 'text')?.text ?? '';
    } catch (err) {
      if (err instanceof AiProviderError) throw err;
      throw new AiProviderError('Erro de rede ao chamar Anthropic.', err);
    }

    return this.parseAndValidate(rawJson, input);
  }

  // ─── Prompt engineering ───────────────────────────────────────────────────

  private buildSystemPrompt(): string {
    return `
Você é um assistente especializado em gastronomia e fichas técnicas culinárias.
Sua tarefa é gerar fichas técnicas de preparação completas para uso profissional em cozinhas.
Você sempre responde SOMENTE com JSON válido, sem texto extra, sem markdown, sem backticks.
O JSON deve seguir exatamente o schema solicitado pelo usuário.
Use terminologia culinária profissional em português brasileiro.
Os insumos devem ser realistas, com quantidades coerentes com o número de porções.
O modo de preparo deve ser técnico, detalhado e sequencial.
    `.trim();
  }

  private buildPrompt(input: AutoGenerateInput): string {
    const { nomePreparacao, categoria, numeroPorcoes, observacoes } = input;

    return `
Gere uma ficha técnica de preparação completa para uso profissional em cozinhas gastronômicas.

DADOS DA PREPARAÇÃO:
- Nome: "${nomePreparacao}"
- Categoria: "${categoria ?? 'Não informada'}"
- Número de porções: ${numeroPorcoes ?? 4}
- Observações do usuário: "${observacoes ?? 'Nenhuma'}"

REGRAS OBRIGATÓRIAS:
1. Retorne SOMENTE JSON válido, sem markdown, sem explicações, sem texto extra.
2. Todos os campos do schema abaixo são obrigatórios.
3. Os insumos devem ter quantidades realistas para ${numeroPorcoes ?? 4} porções.
4. O modo de preparo deve ter no mínimo 5 etapas numeradas como strings.
5. profissionaisResponsaveis deve ser um array vazio [].
6. tipo deve ser exatamente "automatica".
7. status deve ser exatamente "rascunho".
8. Todos os textos em português brasileiro.
9. custoUnitario e custoTotal devem ser 0 (o usuário preencherá depois).

SCHEMA ESPERADO (retorne exatamente este formato):
{
  "nomePreparacao": "string",
  "profissionaisResponsaveis": [],
  "insumos": [
    {
      "nome": "string",
      "quantidade": number,
      "unidade": "string",
      "observacao": "string",
      "custoUnitario": 0,
      "custoTotal": 0
    }
  ],
  "modoPreparo": ["string", "string", ...],
  "rendimentoTotal": "string (ex: 800 g ou 1.2 kg)",
  "rendimentoPorPorcao": "string (ex: 200 g)",
  "tipo": "automatica",
  "status": "rascunho"
}
    `.trim();
  }

  // ─── JSON parsing and validation ──────────────────────────────────────────

  private parseAndValidate(
    raw: string,
    input: AutoGenerateInput,
  ): GeneratedTechnicalSheet {
    if (!raw || raw.trim() === '') {
      throw new AiResponseParseError('(resposta vazia)');
    }

    // Strip potential markdown fences the model may have added despite instructions
    const cleaned = raw
      .replace(/^```json\s*/i, '')
      .replace(/^```\s*/,      '')
      .replace(/\s*```$/,      '')
      .trim();

    let parsed: Record<string, unknown>;

    try {
      parsed = JSON.parse(cleaned);
    } catch (err) {
      throw new AiResponseParseError(cleaned, err);
    }

    this.logger.log('[AiProvider] JSON parsed successfully. Validating structure…');

    // Normalize and fill missing fields safely
    const sheet: GeneratedTechnicalSheet = {
      nomePreparacao:
        typeof parsed.nomePreparacao === 'string'
          ? parsed.nomePreparacao
          : input.nomePreparacao,

      profissionaisResponsaveis: Array.isArray(parsed.profissionaisResponsaveis)
        ? (parsed.profissionaisResponsaveis as string[]).filter(
            (r) => typeof r === 'string',
          )
        : [],

      insumos: this.normalizeInsumos(parsed.insumos),

      modoPreparo: Array.isArray(parsed.modoPreparo)
        ? (parsed.modoPreparo as unknown[])
            .filter((s) => typeof s === 'string')
            .map((s) => String(s))
        : ['Modo de preparo não gerado — preencha manualmente.'],

      rendimentoTotal:
        typeof parsed.rendimentoTotal === 'string'
          ? parsed.rendimentoTotal
          : `${(input.numeroPorcoes ?? 4) * 200} g`,

      rendimentoPorPorcao:
        typeof parsed.rendimentoPorPorcao === 'string'
          ? parsed.rendimentoPorPorcao
          : '200 g',

      tipo:   'automatica',
      status: 'rascunho',
    };

    this.logger.log(
      `[AiProvider] Validation complete. Insumos: ${sheet.insumos.length}, Passos: ${sheet.modoPreparo.length}`,
    );

    return sheet;
  }

  private normalizeInsumos(raw: unknown): GeneratedInsumo[] {
    if (!Array.isArray(raw)) return [];

    return (raw as unknown[])
      .filter((item): item is Record<string, unknown> =>
        item !== null && typeof item === 'object',
      )
      .map((item) => ({
        nome:          typeof item.nome === 'string'      ? item.nome      : 'Insumo sem nome',
        quantidade:    typeof item.quantidade === 'number' ? item.quantidade : 0,
        unidade:       typeof item.unidade === 'string'   ? item.unidade   : 'g',
        observacao:    typeof item.observacao === 'string' ? item.observacao : '',
        custoUnitario: typeof item.custoUnitario === 'number' ? item.custoUnitario : 0,
        custoTotal:    typeof item.custoTotal    === 'number' ? item.custoTotal    : 0,
      }));
  }
}