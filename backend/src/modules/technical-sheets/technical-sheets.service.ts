// src/modules/technical-sheets/technical-sheets.service.ts

import {
  Injectable, Logger, NotFoundException,
  BadRequestException, ForbiddenException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, isValidObjectId, Types } from 'mongoose';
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

  async create(
    dto: CreateFichaTecnicaDto,
    userId: string,
  ): Promise<FichaTecnicaDocument> {
    this.logger.log(`[create] userId=${userId} ficha="${dto.nomePreparacao}"`);
    const ficha = new this.fichaModel({
      ...dto,
      userId: new Types.ObjectId(userId),
    });
    const salva = await ficha.save();
    this.logger.log(`[create] Ficha salva id=${salva._id}`);
    return salva;
  }

  // ─── Listar — apenas do usuário ───────────────────────────────────────────

  async findAll(userId: string): Promise<FichaTecnicaDocument[]> {
    return this.fichaModel
      .find({ userId: new Types.ObjectId(userId) })
      .sort({ createdAt: -1 })
      .exec();
  }

  // ─── Buscar uma — verifica dono ───────────────────────────────────────────

  async findOne(id: string, userId: string): Promise<FichaTecnicaDocument> {
    this.validarId(id);
    const ficha = await this.fichaModel.findById(id).exec();
    if (!ficha) throw new NotFoundException(`Ficha "${id}" não encontrada.`);
    this.verificarDono(ficha, userId);
    return ficha;
  }

  // ─── Atualizar — verifica dono ────────────────────────────────────────────

  async update(
    id: string,
    dto: Partial<CreateFichaTecnicaDto>,
    userId: string,
  ): Promise<FichaTecnicaDocument> {
    this.validarId(id);
    const ficha = await this.fichaModel.findById(id).exec();
    if (!ficha) throw new NotFoundException(`Ficha "${id}" não encontrada.`);
    this.verificarDono(ficha, userId);

    const atualizada = await this.fichaModel
      .findByIdAndUpdate(id, { $set: dto }, { new: true })
      .exec();
    this.logger.log(`[update] Ficha "${id}" atualizada por userId=${userId}.`);
    return atualizada!;
  }

  // ─── Excluir — verifica dono ──────────────────────────────────────────────

  async remove(id: string, userId: string): Promise<void> {
    this.validarId(id);
    const ficha = await this.fichaModel.findById(id).exec();
    if (!ficha) throw new NotFoundException(`Ficha "${id}" não encontrada.`);
    this.verificarDono(ficha, userId);
    await this.fichaModel.findByIdAndDelete(id).exec();
    this.logger.log(`[remove] Ficha "${id}" excluída por userId=${userId}.`);
  }

  // ─── Helpers ──────────────────────────────────────────────────────────────

  private validarId(id: string) {
    if (!isValidObjectId(id)) {
      throw new BadRequestException(`ID inválido: "${id}".`);
    }
  }

  private verificarDono(ficha: FichaTecnicaDocument, userId: string) {
    if (String(ficha.userId) !== userId) {
      throw new ForbiddenException('Você não tem permissão para acessar esta ficha.');
    }
  }
}
