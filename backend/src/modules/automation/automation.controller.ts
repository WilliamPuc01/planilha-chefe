// src/modules/automation/automation.controller.ts

import {
  Controller, Post, Body,
  HttpCode, HttpStatus, UseGuards, Logger,
} from '@nestjs/common';
import { AutomationService } from './automation.service';
import { AutoGenerateTechnicalSheetDto } from './dto/auto-generate-technical-sheet.dto';
import { GeneratedTechnicalSheet } from './interfaces/generated-technical-sheet.interface';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@UseGuards(JwtAuthGuard)
@Controller('technical-sheets')
export class AutomationController {
  private readonly logger = new Logger(AutomationController.name);

  constructor(private readonly automationService: AutomationService) {}

  // POST /technical-sheets/auto-generate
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
