// lib/openrouter.ts
import OpenAI from "openai";

export const openai = new OpenAI({
  apiKey: process.env.LLM_API_KEY,
  baseURL: process.env.LLM_ENDPOINT,
});
