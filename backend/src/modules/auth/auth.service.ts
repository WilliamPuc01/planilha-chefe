// src/modules/auth/auth.service.ts

import {
  Injectable, UnauthorizedException, Logger,
} from '@nestjs/common';
import { JwtService }   from '@nestjs/jwt';
import * as bcrypt      from 'bcryptjs';
import { UsersService } from '../users/users.service';
import { RegisterDto }  from './dto/register.dto';
import { LoginDto }     from './dto/login.dto';

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);

  constructor(
    private readonly users:  UsersService,
    private readonly jwt:    JwtService,
  ) {}

  // ─── Cadastro ─────────────────────────────────────────────────────────────

  async registrar(dto: RegisterDto) {
    this.logger.log(`[registrar] Novo usuário: ${dto.email}`);
    const senhaHash = await bcrypt.hash(dto.senha, 12);

    const user = await this.users.criar({
      nome:      dto.nome,
      email:     dto.email,
      senhaHash,
      cargo:     dto.cargo,
    });

    const token = this.gerarToken(String(user._id), user.email);

    return {
      token,
      usuario: {
        id:    String(user._id),
        nome:  user.nome,
        email: user.email,
        cargo: user.cargo,
        plano: user.plano,
      },
    };
  }

  // ─── Login ────────────────────────────────────────────────────────────────

  async login(dto: LoginDto) {
    const user = await this.users.buscarPorEmail(dto.email);

    if (!user) {
      throw new UnauthorizedException('E-mail ou senha incorretos.');
    }

    const senhaValida = await bcrypt.compare(dto.senha, user.senhaHash);
    if (!senhaValida) {
      throw new UnauthorizedException('E-mail ou senha incorretos.');
    }

    this.logger.log(`[login] Usuário autenticado: ${user.email}`);
    const token = this.gerarToken(String(user._id), user.email);

    return {
      token,
      usuario: {
        id:    String(user._id),
        nome:  user.nome,
        email: user.email,
        cargo: user.cargo,
        plano: user.plano,
      },
    };
  }

  // ─── Helper ───────────────────────────────────────────────────────────────

  private gerarToken(sub: string, email: string): string {
    return this.jwt.sign({ sub, email });
  }
}
