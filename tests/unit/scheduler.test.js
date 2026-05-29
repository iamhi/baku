import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { jobSchema } from '../../src/scheduler.js';

describe('scheduler', () => {
  describe('jobSchema', () => {
    const validJob = {
      id: 'test-job',
      name: 'Test Job',
      cron: '* * * * *',
      llm: {
        provider: 'gemini',
        model: 'gemini-1.5-flash',
        tools: ['google_search']
      },
      prompts: {
        system_path: './prompts/test-system.md',
        user_path: './prompts/test-user.md'
      },
      output: {
        target_identifier: 'admin@admin.com',
        title_template: 'Test Report - {YYYY-MM-DD}'
      }
    };

    it('should validate a job with tools', () => {
      const { error, value } = jobSchema.validate(validJob);
      assert.ifError(error);
      assert.deepEqual(value.llm.tools, ['google_search']);
    });

    it('should validate a job without tools', () => {
      const jobWithoutTools = { ...validJob, llm: { ...validJob.llm } };
      delete jobWithoutTools.llm.tools;
      const { error, value } = jobSchema.validate(jobWithoutTools);
      assert.ifError(error);
      assert.equal(value.llm.tools, undefined);
    });

    it('should fail if tools is not an array', () => {
      const invalidJob = { ...validJob, llm: { ...validJob.llm, tools: 'google_search' } };
      const { error } = jobSchema.validate(invalidJob);
      assert.ok(error);
    });
  });
});
