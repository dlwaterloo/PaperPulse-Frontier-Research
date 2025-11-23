/**
 * CONFIGURATION
 * API keys should be set via environment variables in .env file
 * Never commit .env files to version control!
 */
export const SERP_API_KEY = import.meta.env.VITE_SERP_API_KEY;
export const CORS_PROXY = "https://api.allorigins.win/raw?url=";
export const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY || "";

