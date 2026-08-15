import { Injectable, Logger } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import type { PushMessage, PushPort } from './push.port';

@Injectable()
export class MockPushAdapter implements PushPort {
  private readonly logger = new Logger(MockPushAdapter.name);

  async send(message: PushMessage): Promise<{ providerMessageId: string }> {
    this.logger.log({ event: 'mock_push_send', category: message.category });
    return { providerMessageId: randomUUID() };
  }
}
