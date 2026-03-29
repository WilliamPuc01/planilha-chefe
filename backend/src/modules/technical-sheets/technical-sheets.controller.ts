// src/modules/technical-sheets/technical-sheets.controller.ts

import {
  Controller, Get, Post, Patch, Delete,
  Body, Param, HttpCode, HttpStatus, Logger,
} from '@nestjs/common';
import { TechnicalSheetsService } from './technical-sheets.service';
import { CreateFichaTecnicaDto } from './dto/create-ficha-tecnica.dto';

@Controller('technical-sheets')
export class TechnicalSheetsController {
  private readonly logger = new Logger(TechnicalSheetsController.name);

  constructor(private readonly service: TechnicalSheetsService) {}

  // POST /technical-sheets
  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() dto: CreateFichaTecnicaDto) {
    this.logger.log(`[POST /technical-sheets] "${dto.nomePreparacao}"`);
    const ficha = await this.service.create(dto);
    return { data: ficha };
  }

  // GET /technical-sheets
  @Get()
  async findAll() {
    const fichas = await this.service.findAll();
    return { data: fichas };
  }

  // GET /technical-sheets/:id
  @Get(':id')
  async findOne(@Param('id') id: string) {
    const ficha = await this.service.findOne(id);
    return { data: ficha };
  }

  // PATCH /technical-sheets/:id
  @Patch(':id')
  async update(
    @Param('id') id: string,
    @Body() dto: Partial<CreateFichaTecnicaDto>,
  ) {
    const ficha = await this.service.update(id, dto);
    return { data: ficha };
  }

  // DELETE /technical-sheets/:id
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id') id: string) {
    await this.service.remove(id);
  }
}
