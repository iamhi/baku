import fs from 'fs/promises';
import path from 'path';
import cron from 'node-cron';
import Joi from 'joi';
import logger from './logger.js';
import { generateContent } from './llm/index.js';
import { publishDocument } from './publisher.js';
import { formatTitle, readPrompt } from './utils.js';

export const jobSchema = Joi.object({
  id: Joi.string().required(),
  name: Joi.string().required(),
  cron: Joi.string().required(),
  llm: Joi.object({
    provider: Joi.string().valid('gemini', 'ollama').required(),
    model: Joi.string().required(),
    tools: Joi.array().items(Joi.string()).optional(),
  }).required(),
  prompts: Joi.object({
    system_path: Joi.string().required(),
    user_path: Joi.string().required(),
  }).required(),
  output: Joi.object({
    target_identifier: Joi.string().required(),
    title_template: Joi.string().required(),
  }).required(),
});

const JOBS_DIR = './jobs';

const runJob = async (job) => {
  logger.info(`Starting job: ${job.name} (${job.id})`);
  try {
    const systemPrompt = await readPrompt(job.prompts.system_path);
    const userPrompt = await readPrompt(job.prompts.user_path);

    logger.info(`Generating content using ${job.llm.provider} (${job.llm.model})...`);
    const markdown = await generateContent(
      job.llm.provider,
      job.llm.model,
      systemPrompt,
      userPrompt,
      job.llm.tools,
    );

    const title = formatTitle(job.output.title_template);
    logger.info(`Publishing document: "${title}" for ${job.output.target_identifier}`);

    await publishDocument(job.output.target_identifier, title, markdown);
    logger.info(`Job completed successfully: ${job.name}`);
  } catch (error) {
    logger.error(`Job failed: ${job.name}. Error: ${error.message}`);
  }
};

export const init = async () => {
  try {
    const files = await fs.readdir(JOBS_DIR);
    const jsonFiles = files.filter((f) => f.endsWith('.json'));

    if (jsonFiles.length === 0) {
      logger.warn('No job configurations found in ./jobs directory.');
      return;
    }

    for (const file of jsonFiles) {
      const filePath = path.join(JOBS_DIR, file);
      const content = await fs.readFile(filePath, 'utf-8');
      let jobData;
      try {
        jobData = JSON.parse(content);
      } catch (e) {
        logger.error(`Failed to parse job file ${file}: ${e.message}`);
        continue;
      }

      const { error, value: job } = jobSchema.validate(jobData);
      if (error) {
        logger.error(`Invalid job configuration in ${file}: ${error.message}`);
        continue;
      }

      logger.info(`Scheduling job: ${job.name} with cron: ${job.cron}`);
      cron.schedule(job.cron, () => runJob(job));
    }
  } catch (error) {
    logger.error(`Failed to initialize scheduler: ${error.message}`);
    process.exit(1);
  }
};
