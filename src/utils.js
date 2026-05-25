import fs from 'fs/promises';

export const formatTitle = (template) => {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');

  return template.replace(/{YYYY-MM-DD}/g, `${year}-${month}-${day}`);
};

export const readPrompt = async (filePath) => {
  try {
    return await fs.readFile(filePath, 'utf-8');
  } catch (error) {
    throw new Error(`Failed to read prompt at ${filePath}: ${error.message}`, { cause: error });
  }
};
