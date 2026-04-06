import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { validateURLs } from '../src/urlValidator.js';

describe('validateURLs', () => {
  it('accepts https://twitter.com/ URLs', () => {
    const { valid, invalid } = validateURLs(['https://twitter.com/user/status/123']);
    assert.deepEqual(valid, ['https://twitter.com/user/status/123']);
    assert.deepEqual(invalid, []);
  });

  it('accepts https://x.com/ URLs', () => {
    const { valid, invalid } = validateURLs(['https://x.com/user/status/456']);
    assert.deepEqual(valid, ['https://x.com/user/status/456']);
    assert.deepEqual(invalid, []);
  });

  it('rejects http:// twitter.com URLs', () => {
    const { valid, invalid } = validateURLs(['http://twitter.com/user/status/1']);
    assert.deepEqual(valid, []);
    assert.deepEqual(invalid, ['http://twitter.com/user/status/1']);
  });

  it('rejects other domains', () => {
    const { valid, invalid } = validateURLs(['https://youtube.com/watch?v=abc']);
    assert.deepEqual(valid, []);
    assert.deepEqual(invalid, ['https://youtube.com/watch?v=abc']);
  });

  it('rejects bare strings', () => {
    const { valid, invalid } = validateURLs(['not-a-url', 'twitter.com/user/status/1']);
    assert.deepEqual(valid, []);
    assert.deepEqual(invalid, ['not-a-url', 'twitter.com/user/status/1']);
  });

  it('handles empty array', () => {
    const { valid, invalid } = validateURLs([]);
    assert.deepEqual(valid, []);
    assert.deepEqual(invalid, []);
  });

  it('correctly partitions mixed valid and invalid URLs', () => {
    const input = [
      'https://twitter.com/a/status/1',
      'http://twitter.com/a/status/2',
      'https://x.com/b/status/3',
      'https://example.com/foo',
    ];
    const { valid, invalid } = validateURLs(input);
    assert.deepEqual(valid, ['https://twitter.com/a/status/1', 'https://x.com/b/status/3']);
    assert.deepEqual(invalid, ['http://twitter.com/a/status/2', 'https://example.com/foo']);
  });
});
