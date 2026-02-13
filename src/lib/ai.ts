import { google } from '@ai-sdk/google';

export const model = google('gemini-1.5-pro');

// Deterministic control defaults for production
export const MODEL_CONFIG = {
    temperature: 0.4,
    maxTokens: 4096,
} as const;
