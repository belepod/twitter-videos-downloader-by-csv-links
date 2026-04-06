import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { computeExitCode } from '../src/cli.js';

describe('computeExitCode', () => {
  it('returns 0 when stats.failed === 0', () => {
    assert.equal(computeExitCode({ failed: 0 }), 0);
  });

  it('returns 1 when stats.failed > 0', () => {
    assert.equal(computeExitCode({ failed: 1 }), 1);
    assert.equal(computeExitCode({ failed: 5 }), 1);
  });
});
