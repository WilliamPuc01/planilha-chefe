// src/modules/automation/automation.module.ts

import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

import { AutomationController } from './automation.controller';
import { AutomationService }    from './automation.service';
import { AiProviderService }    from './providers/ai.provider';
import { RulesEngineService }   from './rules/rules-engine';

@Module({
  imports: [
    ConfigModule, // makes ConfigService available via DI
  ],
  controllers: [AutomationController],
  providers: [
    AutomationService,
    AiProviderService,
    RulesEngineService,
  ],
  exports: [
    AutomationService, // export if other modules need to call auto-generate
  ],
})
export class AutomationModule {}
