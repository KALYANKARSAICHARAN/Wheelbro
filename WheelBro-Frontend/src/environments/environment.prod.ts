// Production environment configuration
export const environment = {
  production: true,
  apiUrl: 'http://localhost:8080/api', // Update for your production domain
  
  // Gemini API Configuration
  geminiApiKey: '', // Set via environment variable in production
  geminiModel: 'gemini-pro',
  
  // Use backend proxy for AI (recommended for production)
  useAiProxy: true,
  
  // Feature flags
  features: {
    aiEnabled: true,
    adminEnabled: true,
    sessionAutoRefresh: true
  },
  
  // Timeouts (ms)
  apiTimeout: 30000,
  sessionRefreshInterval: 5 * 60 * 1000 // 5 minutes
};
