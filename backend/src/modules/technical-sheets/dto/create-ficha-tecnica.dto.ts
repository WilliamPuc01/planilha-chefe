// src/modules/technical-sheets/dto/create-ficha-tecnica.dto.ts

import {
  IsString, IsOptional, IsArray, IsNumber,
  IsEnum, ValidateNested, IsNotEmpty, MaxLength,
} from 'class-validator';
import { Type } from 'class-transformer';

export class InsumoDto {
  @IsString() @IsNotEmpty() nome: string;
  @IsNumber()               quantidade: number;
  @IsString() @IsNotEmpty() unidade: string;
  @IsOptional() @IsString() observacao?: string;
  @IsOptional() @IsNumber() custoUnitario?: number;
  @IsOptional() @IsNumber() custoTotal?: number;
}

export class CreateFichaTecnicaDto {
  @IsString() @IsNotEmpty() @MaxLength(200)
  nomePreparacao: string;

  @IsOptional() @IsString()
  categoria?: string;

  @IsOptional() @IsArray() @IsString({ each: true })
  profissionaisResponsaveis?: string[];

  @IsOptional() @IsArray() @ValidateNested({ each: true }) @Type(() => InsumoDto)
  insumos?: InsumoDto[];

  @IsOptional() @IsArray() @IsString({ each: true })
  modoPreparo?: string[];

  @IsOptional() @IsString()
  rendimentoTotal?: string;

  @IsOptional() @IsString()
  rendimentoPorPorcao?: string;

  @IsOptional() @IsString()
  observacoes?: string;

  @IsOptional() @IsEnum(['rascunho', 'finalizada', 'arquivada'])
  status?: string;

  @IsOptional() @IsEnum(['manual', 'automatica'])
  tipo?: string;
}
