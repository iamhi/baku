import { GoogleGenAI } from '@google/genai';
import config from '../config.js';

export const generateGeminiContent = async (model, systemPrompt, userPrompt, tools = []) => {
  const client = new GoogleGenAI({ apiKey: config.geminiApiKey });

  const configObj = {
    systemInstruction: systemPrompt,
  };

  if (tools?.includes('google_search')) {
    configObj.tools = [{ googleSearch: {} }];
  }

  const response = await client.models.generateContent({
    model: model,
    contents: userPrompt,
    config: configObj,
  });

  return response.text;
};
