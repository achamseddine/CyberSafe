import type { IncomingMessage } from 'node:http';
import { Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { LoggerModule as PinoLoggerModule } from 'nestjs-pino';
import type { Request } from 'express';
import type { Env } from '../../config/env.schema';

const REDACTED_PATHS = [
  'req.headers.authorization',
  'req.headers.cookie',
  'req.body.password',
  'req.body.otp',
  'req.body.token',
  'req.body.refreshToken',
  'req.body.accessToken',
];

/**
 * Structured JSON logs with request/trace correlation, never the payloads
 * called out in master prompt #31 (passwords, OTPs, tokens, Authorization
 * headers, raw screenshots, full chat content, push tokens, AI keys).
 */
@Module({
  imports: [
    PinoLoggerModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService<Env, true>) => ({
        pinoHttp: {
          level: configService.get('LOG_LEVEL', { infer: true }),
          redact: { paths: REDACTED_PATHS, censor: '[REDACTED]' },
          genReqId: (req: IncomingMessage) => (req as Request).requestId,
          customProps: () => ({
            service: configService.get('OTEL_SERVICE_NAME', { infer: true }),
            environment: configService.get('NODE_ENV', { infer: true }),
          }),
          autoLogging: {
            ignore: (req: IncomingMessage) => req.url === '/health/live',
          },
        },
      }),
    }),
  ],
})
export class LoggerModule {}
