export enum ConversionMode {
  DIRECT = 'DIRECT',
  AI_ENHANCED = 'AI_ENHANCED',
}

export interface ConversionState {
  isProcessing: boolean;
  progress: number; // 0 to 100
  error: string | null;
  success: boolean;
}

export interface ProcessedDocument {
  html: string;
  fileName: string;
  originalSize: number;
}

declare global {
  interface Window {
    mammoth: any;
    html2pdf: any;
  }
}
