// src/modules/technical-sheets/technical-sheets.module.ts

import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { FichaTecnica, FichaTecnicaSchema } from './schemas/ficha-tecnica.schema';
import { TechnicalSheetsController } from './technical-sheets.controller';
import { TechnicalSheetsService } from './technical-sheets.service';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: FichaTecnica.name, schema: FichaTecnicaSchema },
    ]),
  ],
  controllers: [TechnicalSheetsController],
  providers:   [TechnicalSheetsService],
  exports:     [TechnicalSheetsService],
})
export class TechnicalSheetsModule {}
