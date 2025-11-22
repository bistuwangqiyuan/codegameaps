// Environment Configuration
export const ENV = {
  // Supabase  
  SUPABASE_URL: import.meta.env.PUBLIC_SUPABASE_URL || 'https://uekevmbejvmiziqccwsh.supabase.co',
  SUPABASE_ANON_KEY: import.meta.env.PUBLIC_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVla2V2bWJlanZtaXppcWNjd3NoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3MzcwMTcyOTQsImV4cCI6MjA1MjU5MzI5NH0.wlCXsxg0K-NwHPCNO7Z2tGg1c88cCYsYdHUOtR7UXUU',
  SUPABASE_SERVICE_ROLE_KEY: import.meta.env.SUPABASE_SERVICE_ROLE_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVla2V2bWJlanZtaXppcWNjd3NoIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTczNzAxNzI5NCwiZXhwIjoyMDUyNTkzMjk0fQ.W-vCGTmvkSMLPuKWa-s8Jq-DVs6cCKzVqEXGh-yDTNM',
  
  // AI API Keys (Primary: DeepSeek)
  DEEPSEEK_API_KEY: import.meta.env.DEEPSEEK_API_KEY || 'sk-ce9f6ad1bb604aea8a9ce0eda3dab2c1',
  OPENAI_API_KEY: import.meta.env.OPENAI_API_KEY || 'sk-zTEHO0PZXqMxJqU7Dt7BPOKmC6wRFWp0XDl9ZN9Eyo1hf4x2',
  MOONSHOT_API_KEY: import.meta.env.MOONSHOT_API_KEY || 'sk-1jmP4X6sUVVlFGsqBmTxzF2wYqbchIFfJRkWq26Yn5kEDvZg',
  GROQ_API_KEY: import.meta.env.GROQ_API_KEY || 'gsk_GN1M7p2BNMqF7x1K2cYKBLxRXuCjQ6eH0G8P4oZNMfAZ1DrE',
  ZHIPU_API_KEY: import.meta.env.ZHIPU_API_KEY || '37dee4c47f1b5d37b2ec0c36bfb4be08.3nYEfGXoYM6wHKDR',
  
  // App Settings
  APP_NAME: import.meta.env.PUBLIC_APP_NAME || 'GameCode Lab',
  GUEST_TRIAL_DAYS: parseInt(import.meta.env.PUBLIC_GUEST_TRIAL_DAYS || '30'),
};

export type AIProvider = 'deepseek' | 'openai' | 'moonshot' | 'groq' | 'zhipu';

// AI Provider fallback order
export const AI_PROVIDERS: AIProvider[] = ['deepseek', 'openai', 'moonshot', 'groq', 'zhipu'];

