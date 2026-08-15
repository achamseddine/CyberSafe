import { Controller, Get, VERSION_NEUTRAL } from '@nestjs/common';
import { HealthCheck, HealthCheckService } from '@nestjs/terminus';
import { PrismaHealthIndicator } from './prisma.health-indicator';
import { RedisHealthIndicator } from './redis.health-indicator';

@Controller({ path: 'health', version: VERSION_NEUTRAL })
export class HealthController {
  constructor(
    private readonly health: HealthCheckService,
    private readonly prismaIndicator: PrismaHealthIndicator,
    private readonly redisIndicator: RedisHealthIndicator,
  ) {}

  /**
   * Liveness only proves the process is up and able to answer HTTP requests.
   * It must never depend on downstream services, or a transient DB blip would
   * cause the orchestrator to kill a perfectly healthy process.
   */
  @Get('live')
  live(): { status: 'ok' } {
    return { status: 'ok' };
  }

  /**
   * Readiness proves the API can actually serve traffic: DB and Redis reachable.
   */
  @Get('ready')
  @HealthCheck()
  ready(): Promise<{ status: string; info?: object; error?: object; details: object }> {
    return this.health.check([
      () => this.prismaIndicator.pingCheck('database'),
      () => this.redisIndicator.isHealthy('redis'),
    ]);
  }
}
