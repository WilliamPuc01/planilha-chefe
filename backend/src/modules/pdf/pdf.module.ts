// src/modules/pdf/pdf.module.ts

import { Module } from '@nestjs/common';
import { PdfService }    from './pdf.service';
import { PdfController } from './pdf.controller';
import { TechnicalSheetsModule } from '../technical-sheets/technical-sheets.module';
import { AuthModule } from '../auth/auth.module';

@Module({
  imports:     [AuthModule, TechnicalSheetsModule],
  controllers: [PdfController],
  providers:   [PdfService],
})
export class PdfModule {}
