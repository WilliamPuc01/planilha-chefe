// src/modules/automation/automation.controller.ts

import {
  Controller,
  Post,
  Body,
  HttpCode,
  HttpStatus,
  UseGuards,
  Logger,
} from '@nestjs/common';
import { AutomationService } from './automation.service';
import { AutoGenerateTechnicalSheetDto } from './dto/auto-generate-technical-sheet.dto';
import { GeneratedTechnicalSheet } from './interfaces/generated-technical-sheet.interface';

/**
 * NOTE: Uncomment JwtAuthGuard if your auth module is connected.
 *
 * import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
 */

@Controller('technical-sheets')
export class AutomationController {
  private readonly logger = new Logger(AutomationController.name);

  constructor(private readonly automationService: AutomationService) {}

  /**
   * POST /technical-sheets/auto-generate
   *
   * Receives minimal input and returns a fully generated technical sheet draft.
   * The AI API is never called from the frontend — this controller is the
   * only entry point for the generation flow.
   */
  // @UseGuards(JwtAuthGuard)  // ← uncomment to protect with JWT
  @Post('auto-generate')
  @HttpCode(HttpStatus.OK)
  async autoGenerate(
    @Body() dto: AutoGenerateTechnicalSheetDto,
  ): Promise<{ data: GeneratedTechnicalSheet }> {
    this.logger.log(
      `[POST /technical-sheets/auto-generate] nomePreparacao="${dto.nomePreparacao}"`,
    );

    const result = await this.automationService.autoGenerate(dto);

    return { data: result };
  }
}
