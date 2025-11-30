import { GeminiModel, OutputFormat } from "./types";

export const AVAILABLE_LANGUAGES = [
  { code: 'en', label: 'English' },
  { code: 'es', label: 'Spanish' },
  { code: 'fr', label: 'French' },
  { code: 'de', label: 'German' },
  { code: 'it', label: 'Italian' },
  { code: 'pt', label: 'Portuguese' },
  { code: 'ja', label: 'Japanese' },
  { code: 'ko', label: 'Korean' },
  { code: 'zh', label: 'Chinese (Simplified)' },
];

export const PRESET_TOPICS = [
  "Legal Contracts",
  "Medical Diagnosis",
  "Python Programming",
  "Creative Writing",
  "Customer Support",
  "Financial Analysis",
  "History",
  "Mathematics"
];

export const DEFAULT_CONFIG = {
  model: GeminiModel.FLASH,
  language: 'en',
  topics: [],
  rowCount: 10,
  format: OutputFormat.INSTRUCTION,
};
