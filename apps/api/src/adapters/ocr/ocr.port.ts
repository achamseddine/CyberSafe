export const OCR_PORT = Symbol('OCR_PORT');

export interface OcrResult {
  readonly extractedText: string;
  readonly extractedUrls: readonly string[];
  readonly qrPayloads: readonly string[];
}

export interface OcrPort {
  extract(objectKey: string): Promise<OcrResult>;
}
