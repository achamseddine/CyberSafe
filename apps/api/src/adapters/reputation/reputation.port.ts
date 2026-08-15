export const REPUTATION_PORT = Symbol('REPUTATION_PORT');

export type ReputationVerdict = 'UNKNOWN' | 'CLEAN' | 'SUSPICIOUS' | 'MALICIOUS';

export interface ReputationPort {
  lookup(normalizedDomain: string): Promise<ReputationVerdict>;
}
