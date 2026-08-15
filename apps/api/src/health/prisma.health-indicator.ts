import { Injectable } from '@nestjs/common';
import { HealthCheckError, HealthIndicator, HealthIndicatorResult } from '@nestjs/terminus';
import { PrismaService } from '../prisma/prisma.service';

/**
 * @nestjs/terminus ships indicators for TypeORM/Mongoose/Sequelize but not
 * Prisma, so this project provides its own using the documented
 * "custom health indicator" pattern (SELECT 1 through the existing client,
 * no new connection pool).
 */
@Injectable()
export class PrismaHealthIndicator extends HealthIndicator {
  constructor(private readonly prisma: PrismaService) {
    super();
  }

  async pingCheck(key: string): Promise<HealthIndicatorResult> {
    try {
      await this.prisma.$queryRaw`SELECT 1`;
      return this.getStatus(key, true);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'unknown error';
      throw new HealthCheckError(
        'Database health check failed',
        this.getStatus(key, false, { message }),
      );
    }
  }
}
