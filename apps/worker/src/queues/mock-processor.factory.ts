import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Logger, Type } from '@nestjs/common';
import type { Job } from 'bullmq';
import { QUEUE_NAMES, type QueueName } from './queue-names';

/**
 * Milestone 0 registers every queue end-to-end (connection, retry/backoff,
 * dead-letter retention) with a processor that only logs receipt — proving
 * the pipeline before any milestone adds real job logic. Each queue's real
 * processor (e.g. `analysis` in Milestone 2, `source-ingestion` in Milestone 8)
 * replaces its entry here as that milestone is built; the queue name and
 * connection wiring do not change (master prompt #27, #38).
 */
function createMockProcessor(queueName: QueueName): Type<WorkerHost> {
  @Processor(queueName)
  class MockProcessor extends WorkerHost {
    private readonly logger = new Logger(`Queue:${queueName}`);

    async process(job: Job): Promise<{ acknowledged: true }> {
      this.logger.log({
        event: 'job_received_mock',
        queue: queueName,
        jobId: job.id,
        jobName: job.name,
        correlationId: (job.data as { correlationId?: string } | undefined)?.correlationId,
      });
      return { acknowledged: true };
    }
  }

  Object.defineProperty(MockProcessor, 'name', { value: `MockProcessor_${queueName}` });
  return MockProcessor;
}

export const MOCK_PROCESSORS: Type<WorkerHost>[] = QUEUE_NAMES.map((name: QueueName) =>
  createMockProcessor(name),
);
