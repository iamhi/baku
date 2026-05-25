import { GoogleGenAI } from '@google/genai';
import config from '../config.js';

export const generateGeminiContent = async (model, systemPrompt, userPrompt) => {
  const client = new GoogleGenAI({ apiKey: config.geminiApiKey });
  const response = await client.models.generateContent({
    model: model,
    contents: userPrompt,
    config: {
      systemInstruction: systemPrompt,
    },
  });

  return response.text;
};
