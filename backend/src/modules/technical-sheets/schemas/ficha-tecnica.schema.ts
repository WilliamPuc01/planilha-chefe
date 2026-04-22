// src/modules/technical-sheets/schemas/ficha-tecnica.schema.ts

import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type FichaTecnicaDocument = FichaTecnica & Document;

@Schema()
export class Insumo {
  @Prop({ required: true }) nome: string;
  @Prop({ required: true }) quantidade: number;
  @Prop({ required: true }) unidade: string;
  @Prop({ default: '' })    observacao: string;
  @Prop({ default: 0 })     custoUnitario: number;
  @Prop({ default: 0 })     custoTotal: number;
}

@Schema({ timestamps: true })
export class FichaTecnica {
  // Dono da ficha — referência ao usuário que a criou
  @Prop({ type: Types.ObjectId, ref: 'User', required: true, index: true })
  userId: Types.ObjectId;

  @Prop({ required: true, trim: true })
  nomePreparacao: string;

  @Prop({ default: '' })
  categoria: string;

  @Prop({ type: [String], default: [] })
  profissionaisResponsaveis: string[];

  @Prop({ type: [Object], default: [] })
  insumos: Insumo[];

  @Prop({ type: [String], default: [] })
  modoPreparo: string[];

  @Prop({ default: '' })
  rendimentoTotal: string;

  @Prop({ default: '' })
  rendimentoPorPorcao: string;

  @Prop({ default: '' })
  observacoes: string;

  @Prop({ enum: ['rascunho', 'finalizada', 'arquivada'], default: 'rascunho' })
  status: string;

  @Prop({ enum: ['manual', 'automatica'], default: 'manual' })
  tipo: string;
}

export const FichaTecnicaSchema = SchemaFactory.createForClass(FichaTecnica);
