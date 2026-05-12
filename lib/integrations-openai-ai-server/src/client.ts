import OpenAI from "openai";

const groqApiKey = process.env.GROQ_API_KEY;

const baseURL = groqApiKey
  ? "https://api.groq.com/openai/v1"
  : process.env.AI_INTEGRATIONS_OPENAI_BASE_URL;

const apiKey = groqApiKey ?? process.env.AI_INTEGRATIONS_OPENAI_API_KEY;

if (!baseURL) {
  throw new Error(
    "No AI provider configured. Set GROQ_API_KEY for Groq (free) or provision the OpenAI AI integration.",
  );
}

if (!apiKey) {
  throw new Error(
    "No AI API key configured. Set GROQ_API_KEY for Groq (free) or provision the OpenAI AI integration.",
  );
}

export const openai = new OpenAI({ apiKey, baseURL });

export const isGroq = !!groqApiKey;
