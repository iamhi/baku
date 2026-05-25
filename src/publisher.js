import config from './config.js';
import logger from './logger.js';

export const publishDocument = async (identifier, title, markdownContent) => {
  const url = `${config.otakemaruApiUrl}/api/v1/byakko/documents/s2s`;
  const auth = Buffer.from(`${config.otakemaruS2SUser}:${config.otakemaruS2SPassword}`).toString(
    'base64',
  );

  const formData = new FormData();
  formData.append('identifier', identifier);
  formData.append('title', title);

  // Convert markdown content to a Blob to be treated as a file by the S2S API
  const blob = new Blob([markdownContent], { type: 'text/markdown' });
  formData.append('file', blob, 'document.md');

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        Authorization: `Basic ${auth}`,
      },
      body: formData,
    });

    if (!response.ok) {
      const errorText = await response.text();
      logger.error(
        `Publisher: Failed to publish document. Status: ${response.status}. Error: ${errorText}`,
      );
      throw new Error(`Publisher error: ${response.statusText}`);
    }

    const data = await response.json();
    logger.info(`Publisher: Successfully published document "${title}" for ${identifier}`);
    return data;
  } catch (error) {
    logger.error(`Publisher: Exception during publication: ${error.message}`);
    throw error;
  }
};
