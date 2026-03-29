// src/modules/technical-sheets/technical-sheets.service.ts

import {
  Injectable, Logger, NotFoundException, BadRequestException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, isValidObjectId } from 'mongoose';
import { FichaTecnica, FichaTecnicaDocument } from './schemas/ficha-tecnica.schema';
import { CreateFichaTecnicaDto } from './dto/create-ficha-tecnica.dto';

@Injectable()
export class TechnicalSheetsService {
  private readonly logger = new Logger(TechnicalSheetsService.name);

  constructor(
    @InjectModel(FichaTecnica.name)
    private readonly fichaModel: Model<FichaTecnicaDocument>,
  ) {}

  // ─── Criar ────────────────────────────────────────────────────────────────

  async create(dto: CreateFichaTecnicaDto): Promise<FichaTecnicaDocument> {
    this.logger.log(`[create] Salvando ficha: "${dto.nomePreparacao}"`);
    const ficha = new this.fichaModel(dto);
    const salva = await ficha.save();
    this.logger.log(`[create] Ficha salva com id: ${salva._id}`);
    return salva;
  }

  // ─── Listar todas ─────────────────────────────────────────────────────────

  async findAll(): Promise<FichaTecnicaDocument[]> {
    return this.fichaModel.find().sort({ createdAt: -1 }).exec();
  }

  // ─── Buscar uma ───────────────────────────────────────────────────────────

  async findOne(id: string): Promise<FichaTecnicaDocument> {
    this.validarId(id);
    const ficha = await this.fichaModel.findById(id).exec();
    if (!ficha) throw new NotFoundException(`Ficha com id "${id}" não encontrada.`);
    return ficha;
  }

  // ─── Atualizar ────────────────────────────────────────────────────────────

  async update(
    id: string,
    dto: Partial<CreateFichaTecnicaDto>,
  ): Promise<FichaTecnicaDocument> {
    this.validarId(id);
    const ficha = await this.fichaModel
      .findByIdAndUpdate(id, { $set: dto }, { new: true })
      .exec();
    if (!ficha) throw new NotFoundException(`Ficha com id "${id}" não encontrada.`);
    this.logger.log(`[update] Ficha "${id}" atualizada.`);
    return ficha;
  }

  // ─── Excluir ──────────────────────────────────────────────────────────────

  async remove(id: string): Promise<void> {
    this.validarId(id);
    const result = await this.fichaModel.findByIdAndDelete(id).exec();
    if (!result) throw new NotFoundException(`Ficha com id "${id}" não encontrada.`);
    this.logger.log(`[remove] Ficha "${id}" excluída.`);
  }

  // ─── Helper ───────────────────────────────────────────────────────────────

  private validarId(id: string) {
    if (!isValidObjectId(id)) {
      throw new BadRequestException(`ID inválido: "${id}".`);
    }
  }
}
