export const PUSH_PORT = Symbol('PUSH_PORT');

export interface PushMessage {
  readonly deviceToken: string;
  readonly category:
    'CYBER_ALERT' | 'CHALLENGE_REMINDER' | 'LEARNING_REMINDER' | 'ACCOUNT_SECURITY';
  readonly title: string;
  readonly body: string;
  readonly deepLink?: string;
}

export interface PushPort {
  send(message: PushMessage): Promise<{ providerMessageId: string }>;
}
