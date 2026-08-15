import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { ConfigurationModule } from './config/configuration.module';
import { LoggerModule } from './common/logging/logger.module';
import { PrismaModule } from './prisma/prisma.module';
import { HealthModule } from './health/health.module';
import { AdaptersModule } from './adapters/adapters.module';
import { RequestIdMiddleware } from './common/middleware/request-id.middleware';

/**
 * Milestone 0 wires the foundation only: configuration, database, cache
 * health, structured logging and the provider-adapter boundary. The 27
 * domain modules listed in master prompt #5 / SRS #31 (AuthModule,
 * AnalysisModule, ChatModule, ...) are added incrementally starting
 * Milestone 1 so each one ships with real, tested behaviour rather than as
 * an empty stub that looks implemented (master prompt #41).
 */
@Module({
  imports: [ConfigurationModule, LoggerModule, PrismaModule, HealthModule, AdaptersModule],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer): void {
    consumer.apply(RequestIdMiddleware).forRoutes('*');
  }
}
