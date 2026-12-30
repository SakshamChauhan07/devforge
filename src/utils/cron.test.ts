import { describe, expect, it } from 'vitest';
import { explainCron } from './cron';

describe('explainCron', () => {
  it('explains common cron schedules', () => {
    expect(explainCron('* * * * *').summary).toBe('Runs every minute.');
    expect(explainCron('*/15 * * * *').summary).toBe('Runs every 15 minutes.');
    expect(explainCron('0 9 * * *').summary).toBe('Runs daily at 09:00.');
  });

  it('explains weekday ranges accurately', () => {
    const result = explainCron('30 8 * * 1-5');
    expect(result.valid).toBe(true);
    expect(result.summary).toContain('08:30');
    expect(result.summary).toContain('Monday');
  });

  it('rejects malformed or out-of-range expressions', () => {
    expect(explainCron('0 9 * *').valid).toBe(false);
    expect(explainCron('99 9 * * *').valid).toBe(false);
  });
});
