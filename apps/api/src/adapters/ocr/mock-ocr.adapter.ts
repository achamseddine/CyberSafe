import { Injectable } from '@nestjs/common';
import type { OcrPort, OcrResult } from './ocr.port';

@Injectable()
export class MockOcrAdapter implements OcrPort {
  async extract(_objectKey: string): Promise<OcrResult> {
    return { extractedText: '', extractedUrls: [], qrPayloads: [] };
  }
}
