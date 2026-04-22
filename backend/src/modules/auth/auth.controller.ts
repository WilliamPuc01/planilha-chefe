// src/modules/auth/auth.controller.ts

import {
  Controller, Post, Patch, Body, Get,
  UseGuards, Request, HttpCode, HttpStatus, Logger,
} from '@nestjs/common';
import { AuthService }    from './auth.service';
import { RegisterDto }    from './dto/register.dto';
import { LoginDto }       from './dto/login.dto';
import { JwtAuthGuard }   from './guards/jwt-auth.guard';
import { UsersService }   from '../users/users.service';
import { UpdateUserDto }  from '../users/dto/update-user.dto';

@Controller('auth')
export class AuthController {
  private readonly logger = new Logger(AuthController.name);

  constructor(
    private readonly authService: AuthService,
    private readonly usersService: UsersService,
  ) {}

  // POST /auth/register
  @Post('register')
  @HttpCode(HttpStatus.CREATED)
  async registrar(@Body() dto: RegisterDto) {
    this.logger.log(`[POST /auth/register] email=${dto.email}`);
    return this.authService.registrar(dto);
  }

  // POST /auth/login
  @Post('login')
  @HttpCode(HttpStatus.OK)
  async login(@Body() dto: LoginDto) {
    this.logger.log(`[POST /auth/login] email=${dto.email}`);
    return this.authService.login(dto);
  }

  // GET /auth/me  (rota protegida — retorna usuário logado)
  @UseGuards(JwtAuthGuard)
  @Get('me')
  me(@Request() req: any) {
    return { usuario: req.user };
  }

  // PATCH /auth/me  (atualiza nome e cargo do usuário logado)
  @UseGuards(JwtAuthGuard)
  @Patch('me')
  async atualizarMe(@Request() req: any, @Body() dto: UpdateUserDto) {
    const user = await this.usersService.atualizar(req.user.id, dto);
    return {
      usuario: {
        id:    String(user._id),
        nome:  user.nome,
        email: user.email,
        cargo: user.cargo,
        plano: user.plano,
      },
    };
  }
}
