import { Module } from '@nestjs/common';
import { BullmqModule } from './bullmq.module';
import { MOCK_PROCESSORS } from './mock-processor.factory';

@Module({
  imports: [BullmqModule],
  providers: [...MOCK_PROCESSORS],
})
export class ProcessorsModule {}
