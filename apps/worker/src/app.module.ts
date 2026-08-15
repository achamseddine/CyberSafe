import { Module } from '@nestjs/common';
import { ConfigurationModule } from './config/configuration.module';
import { LoggerModule } from './common/logging/logger.module';
import { HealthModule } from './health/health.module';
import { ProcessorsModule } from './queues/processors.module';

@Module({
  imports: [ConfigurationModule, LoggerModule, HealthModule, ProcessorsModule],
})
export class AppModule {}
