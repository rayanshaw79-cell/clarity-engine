import { google } from '@ai-sdk/google';

export const model = google('gemini-2.0-flash');

// Deterministic control defaults for production
export const MODEL_CONFIG = {
    temperature: 0.4,
    maxTokens: 4096,
} as const;
