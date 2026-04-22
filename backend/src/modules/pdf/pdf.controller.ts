// src/modules/pdf/pdf.controller.ts

import { Controller, Get, Param, Res, Logger, UseGuards, Request } from '@nestjs/common';
import { Response } from 'express';
import { PdfService } from './pdf.service';
import { TechnicalSheetsService } from '../technical-sheets/technical-sheets.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@UseGuards(JwtAuthGuard)
@Controller('technical-sheets')
export class PdfController {
  private readonly logger = new Logger(PdfController.name);

  constructor(
    private readonly pdfService:    PdfService,
    private readonly fichasService: TechnicalSheetsService,
  ) {}

  // GET /technical-sheets/:id/pdf
  @Get(':id/pdf')
  async downloadPdf(
    @Param('id') id: string,
    @Res() res: Response,
    @Request() req: any,
  ) {
    const userId = String(req.user._id);
    this.logger.log(`[GET /technical-sheets/${id}/pdf] userId=${userId}`);

    const ficha  = await this.fichasService.findOne(id, userId);
    const buffer = await this.pdfService.gerarPdf(ficha);

    const nomeArquivo = `ficha-${ficha.nomePreparacao
      .toLowerCase()
      .replace(/\s+/g, '-')
      .replace(/[^a-z0-9-]/g, '')
      .slice(0, 50)}.pdf`;

    res.set({
      'Content-Type':        'application/pdf',
      'Content-Disposition': `attachment; filename="${nomeArquivo}"`,
      'Content-Length':      buffer.length,
    });

    res.end(buffer);
  }
}
