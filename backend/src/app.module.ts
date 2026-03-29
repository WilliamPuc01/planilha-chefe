// src/app.module.ts

import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { AutomationModule }      from './modules/automation/automation.module';
import { TechnicalSheetsModule } from './modules/technical-sheets/technical-sheets.module';
import { PdfModule }             from './modules/pdf/pdf.module';
import { AuthModule }            from './modules/auth/auth.module';
import { UsersModule }           from './modules/users/users.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),

    MongooseModule.forRootAsync({
      imports:    [ConfigModule],
      inject:     [ConfigService],
      useFactory: (config: ConfigService) => ({
        uri: config.get<string>('MONGODB_URI'),
      }),
    }),

    AuthModule,
    UsersModule,
    AutomationModule,
    TechnicalSheetsModule,
    PdfModule,
  ],
})
export class AppModule {}
