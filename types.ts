export enum GeminiModel {
  FLASH = 'gemini-2.5-flash',
  PRO = 'gemini-3-pro-preview',
}

export enum OutputFormat {
  INSTRUCTION = 'Instruction (Alpaca-style)',
  QA = 'Q&A',
  SUMMARIZATION = 'Summarization',
}

export interface DatasetEntry {
  instruction?: string;
  input?: string;
  output: string;
  category: string;
  [key: string]: string | undefined;
}

export interface GenerationConfig {
  model: GeminiModel;
  language: string;
  topics: string[];
  rowCount: number;
  format: OutputFormat;
}

export interface GenerationState {
  isGenerating: boolean;
  progress: number;
  error: string | null;
  data: DatasetEntry[];
}
