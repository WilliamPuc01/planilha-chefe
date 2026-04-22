// src/modules/technical-sheets/technical-sheets.controller.ts

import {
  Controller, Get, Post, Patch, Delete,
  Body, Param, HttpCode, HttpStatus, Logger,
  UseGuards, Request,
} from '@nestjs/common';
import { TechnicalSheetsService } from './technical-sheets.service';
import { CreateFichaTecnicaDto } from './dto/create-ficha-tecnica.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@UseGuards(JwtAuthGuard)
@Controller('technical-sheets')
export class TechnicalSheetsController {
  private readonly logger = new Logger(TechnicalSheetsController.name);

  constructor(private readonly service: TechnicalSheetsService) {}

  // POST /technical-sheets
  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() dto: CreateFichaTecnicaDto, @Request() req: any) {
    const userId = String(req.user._id);
    this.logger.log(`[POST /technical-sheets] userId=${userId} "${dto.nomePreparacao}"`);
    const ficha = await this.service.create(dto, userId);
    return { data: ficha };
  }

  // GET /technical-sheets
  @Get()
  async findAll(@Request() req: any) {
    const userId = String(req.user._id);
    const fichas = await this.service.findAll(userId);
    return { data: fichas };
  }

  // GET /technical-sheets/:id
  @Get(':id')
  async findOne(@Param('id') id: string, @Request() req: any) {
    const userId = String(req.user._id);
    const ficha = await this.service.findOne(id, userId);
    return { data: ficha };
  }

  // PATCH /technical-sheets/:id
  @Patch(':id')
  async update(
    @Param('id') id: string,
    @Body() dto: Partial<CreateFichaTecnicaDto>,
    @Request() req: any,
  ) {
    const userId = String(req.user._id);
    const ficha = await this.service.update(id, dto, userId);
    return { data: ficha };
  }

  // DELETE /technical-sheets/:id
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id') id: string, @Request() req: any) {
    const userId = String(req.user._id);
    await this.service.remove(id, userId);
  }
}
