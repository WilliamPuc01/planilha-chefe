// src/modules/users/users.service.ts

import { Injectable, ConflictException, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model }       from 'mongoose';
import { User, UserDocument } from './schemas/user.schema';

@Injectable()
export class UsersService {
  constructor(
    @InjectModel(User.name) private readonly userModel: Model<UserDocument>,
  ) {}

  async criar(dados: {
    nome: string;
    email: string;
    senhaHash: string;
    cargo?: string;
  }): Promise<UserDocument> {
    const existe = await this.userModel.findOne({ email: dados.email.toLowerCase() });
    if (existe) throw new ConflictException('Já existe uma conta com este e-mail.');

    const user = new this.userModel(dados);
    return user.save();
  }

  async buscarPorEmail(email: string): Promise<UserDocument | null> {
    return this.userModel.findOne({ email: email.toLowerCase() }).exec();
  }

  async buscarPorId(id: string): Promise<UserDocument> {
    const user = await this.userModel.findById(id).select('-senhaHash').exec();
    if (!user) throw new NotFoundException('Usuário não encontrado.');
    return user;
  }

  async atualizar(id: string, dados: { nome?: string; cargo?: string }): Promise<UserDocument> {
    const user = await this.userModel
      .findByIdAndUpdate(id, { $set: dados }, { new: true })
      .select('-senhaHash')
      .exec();
    if (!user) throw new NotFoundException('Usuário não encontrado.');
    return user;
  }
}
