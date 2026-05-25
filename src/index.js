import logger from './logger.js';
import * as scheduler from './scheduler.js';

logger.info('Baku S2S Job Runner starting up...');

try {
  await scheduler.init();
  logger.info('Scheduler initialized. Service is running.');
} catch (error) {
  logger.error(`Critical startup failure: ${error.message}`);
  process.exit(1);
}
