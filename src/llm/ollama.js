import logger from '../logger.js';
import config from '../config.js';

export const generateOllamaContent = async (model, systemPrompt, userPrompt, tools = []) => {
  if (tools.length > 0) {
    logger.warn(`Ollama provider does not currently support tools: ${tools.join(', ')}`);
  }

  const response = await fetch(`${config.ollamaBaseUrl}/api/generate`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: model,
      prompt: userPrompt,
      system: systemPrompt,
      stream: false,
    }),
  });

  if (!response.ok) {
    throw new Error(`Ollama API error: ${response.statusText}`);
  }

  const data = await response.json();
  return data.response;
};
