// This file can be replaced during build by using the `fileReplacements` array.
// `ng build` replaces `environment.ts` with `environment.prod.ts`.

export const environment = {
  production: false,
  apiUrl: 'http://localhost:8080/api',
  
  // Optional: Set your Gemini API key for direct AI access
  // Get free key from: https://makersuite.google.com/app/apikey
  geminiApiKey: '',
  geminiModel: 'gemini-pro',
  
  // Use backend proxy for AI endpoints (recommended)
  useAiProxy: true
};
