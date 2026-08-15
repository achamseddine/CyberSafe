import { NestFactory } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';
import { RequestMethod, VersioningType } from '@nestjs/common';
import { Logger } from 'nestjs-pino';
import { AppModule } from './app.module';
import type { Env } from './config/env.schema';

/**
 * The worker exposes only a minimal HTTP surface for liveness/readiness
 * probes. All real work happens through BullMQ job consumption registered in
 * ProcessorsModule, not through HTTP routes.
 */
async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule, { bufferLogs: true });

  app.useLogger(app.get(Logger));
  app.setGlobalPrefix('api', {
    exclude: [{ path: 'health/(.*)', method: RequestMethod.ALL }],
  });
  app.enableVersioning({ type: VersioningType.URI, defaultVersion: '1' });

  const configService = app.get<ConfigService<Env, true>>(ConfigService);
  const port = configService.get('WORKER_PORT', { infer: true });

  await app.listen(port);
}

bootstrap().catch((error) => {
  console.error('Fatal error during worker bootstrap', error);
  process.exit(1);
});
