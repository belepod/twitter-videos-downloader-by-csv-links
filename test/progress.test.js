import { describe, it, mock, beforeEach, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import { reportStart, reportSuccess, reportSkip, reportFailure, reportSummary } from '../src/progress.js';

describe('progress reporter', () => {
  let logged;
  let originalLog;

  beforeEach(() => {
    logged = [];
    originalLog = console.log;
    console.log = (...args) => logged.push(args.join(' '));
  });

  afterEach(() => {
    console.log = originalLog;
  });

  it('reportStart prints index/total and url', () => {
    reportStart(1, 5, 'https://twitter.com/user/status/123');
    assert.equal(logged[0], '[1/5] Downloading https://twitter.com/user/status/123...');
  });

  it('reportSuccess prints saved filename', () => {
    reportSuccess('123456789.mp4');
    assert.equal(logged[0], '  ✓ Saved 123456789.mp4');
  });

  it('reportSkip prints skip reason', () => {
    reportSkip('https://x.com/user/status/1', 'already exists');
    assert.equal(logged[0], '  ✗ Skipped: already exists');
  });

  it('reportFailure prints error message', () => {
    reportFailure('https://x.com/user/status/2', 'network timeout');
    assert.equal(logged[0], '  ✗ Failed: network timeout');
  });

  it('reportSummary prints downloaded/skipped/failed counts', () => {
    reportSummary({ total: 10, downloaded: 7, skipped: 2, failed: 1 });
    assert.equal(logged[0], '\nSummary: 7 downloaded, 2 skipped, 1 failed');
  });
});
