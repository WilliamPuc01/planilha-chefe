// src/modules/automation/dto/auto-generate-technical-sheet.dto.ts

import {
  IsString,
  IsNotEmpty,
  IsOptional,
  IsNumber,
  Min,
  Max,
  MaxLength,
} from 'class-validator';
import { Type } from 'class-transformer';

export class AutoGenerateTechnicalSheetDto {
  @IsString({ message: 'O nome da preparação deve ser uma string.' })
  @IsNotEmpty({ message: 'O nome da preparação é obrigatório.' })
  @MaxLength(200, { message: 'O nome da preparação deve ter no máximo 200 caracteres.' })
  nomePreparacao: string;

  @IsOptional()
  @IsString({ message: 'A categoria deve ser uma string.' })
  @MaxLength(100, { message: 'A categoria deve ter no máximo 100 caracteres.' })
  categoria?: string;

  @IsOptional()
  @Type(() => Number)
  @IsNumber({}, { message: 'O número de porções deve ser um número.' })
  @Min(1, { message: 'O número de porções deve ser pelo menos 1.' })
  @Max(1000, { message: 'O número de porções não pode exceder 1000.' })
  numeroPorcoes?: number;

  @IsOptional()
  @IsString({ message: 'As observações devem ser uma string.' })
  @MaxLength(1000, { message: 'As observações devem ter no máximo 1000 caracteres.' })
  observacoes?: string;
}
