import { generateGeminiContent } from './gemini.js';
import { generateOllamaContent } from './ollama.js';

export const generateContent = async (provider, model, systemPrompt, userPrompt, tools) => {
  switch (provider.toLowerCase()) {
    case 'gemini':
      return await generateGeminiContent(model, systemPrompt, userPrompt, tools);
    case 'ollama':
      return await generateOllamaContent(model, systemPrompt, userPrompt, tools);
    default:
      throw new Error(`Unsupported LLM provider: ${provider}`);
  }
};
