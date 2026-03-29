// src/modules/pdf/pdf.controller.ts

import { Controller, Get, Param, Res, Logger } from '@nestjs/common';
import { Response } from 'express';
import { PdfService } from './pdf.service';
import { TechnicalSheetsService } from '../technical-sheets/technical-sheets.service';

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
  ) {
    this.logger.log(`[GET /technical-sheets/${id}/pdf] Gerando PDF`);

    const ficha  = await this.fichasService.findOne(id);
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
