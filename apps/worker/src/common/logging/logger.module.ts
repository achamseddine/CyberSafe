import { Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { LoggerModule as PinoLoggerModule } from 'nestjs-pino';
import type { Env } from '../../config/env.schema';

@Module({
  imports: [
    PinoLoggerModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService<Env, true>) => ({
        pinoHttp: {
          level: configService.get('LOG_LEVEL', { infer: true }),
          redact: { paths: ['req.headers.authorization'], censor: '[REDACTED]' },
          customProps: () => ({
            service: configService.get('OTEL_SERVICE_NAME', { infer: true }),
            environment: configService.get('NODE_ENV', { infer: true }),
          }),
        },
      }),
    }),
  ],
})
export class LoggerModule {}
