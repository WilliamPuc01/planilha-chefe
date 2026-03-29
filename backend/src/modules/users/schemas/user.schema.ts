// src/modules/users/schemas/user.schema.ts

import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type UserDocument = User & Document;

@Schema({ timestamps: true })
export class User {
  @Prop({ required: true, trim: true })
  nome: string;

  @Prop({ required: true, unique: true, lowercase: true, trim: true })
  email: string;

  @Prop({ required: true })
  senhaHash: string;

  @Prop({ default: 'Chef' })
  cargo: string;

  @Prop({ default: 'gratuito', enum: ['gratuito', 'pro'] })
  plano: string;
}

export const UserSchema = SchemaFactory.createForClass(User);
