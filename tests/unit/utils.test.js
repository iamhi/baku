import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { formatTitle, readPrompt } from '../../src/utils.js';

describe('utils', () => {
  describe('formatTitle', () => {
    it('should format YYYY-MM-DD placeholder correctly', () => {
      const template = 'Report-{YYYY-MM-DD}';
      const now = new Date();
      const year = now.getFullYear();
      const month = String(now.getMonth() + 1).padStart(2, '0');
      const day = String(now.getDate()).padStart(2, '0');
      const expected = `Report-${year}-${month}-${day}`;
      
      assert.equal(formatTitle(template), expected);
    });
  });

  describe('readPrompt', () => {
    it('should read a prompt file successfully', async () => {
      const filePath = path.resolve('prompts/test-system.md');
      const content = await readPrompt(filePath);
      assert.equal(content.trim(), 'You are a helpful assistant.');
    });

    it('should throw an error for a non-existent file', async () => {
      await assert.rejects(
        () => readPrompt('non-existent-file.md'),
        /Failed to read prompt at/
      );
    });
  });
});
