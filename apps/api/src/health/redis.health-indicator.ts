import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { HealthIndicator, HealthIndicatorResult, HealthCheckError } from '@nestjs/terminus';
import { createClient } from 'redis';
import type { Env } from '../config/env.schema';

@Injectable()
export class RedisHealthIndicator extends HealthIndicator {
  constructor(private readonly configService: ConfigService<Env, true>) {
    super();
  }

  async isHealthy(key: string): Promise<HealthIndicatorResult> {
    const client = createClient({ url: this.configService.get('REDIS_URL', { infer: true }) });
    try {
      await client.connect();
      await client.ping();
      return this.getStatus(key, true);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'unknown error';
      throw new HealthCheckError(
        'Redis health check failed',
        this.getStatus(key, false, { message }),
      );
    } finally {
      await client.disconnect().catch(() => undefined);
    }
  }
}
