import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { extractTweetId, downloadFile } from '../src/downloader.js';

describe('extractTweetId', () => {
  it('returns the ID from a twitter.com status URL', () => {
    assert.equal(
      extractTweetId('https://twitter.com/someuser/status/1234567890'),
      '1234567890'
    );
  });

  it('returns the ID from an x.com status URL', () => {
    assert.equal(
      extractTweetId('https://x.com/someuser/status/9876543210'),
      '9876543210'
    );
  });

  it('returns null for a URL without /status/', () => {
    assert.equal(extractTweetId('https://twitter.com/someuser'), null);
  });

  it('returns null for an empty string', () => {
    assert.equal(extractTweetId(''), null);
  });
});

describe('downloadFile', () => {
  it('throws with "already exists" when the file is already present', async () => {
    const dir = mkdtempSync(join(tmpdir(), 'dl-test-'));
    const tweetId = '111222333';
    // Pre-create the file so it "already exists"
    writeFileSync(join(dir, `${tweetId}.mp4`), '');

    await assert.rejects(
      () => downloadFile('https://example.com/video.mp4', tweetId, dir),
      (err) => {
        assert.ok(err.message.includes('already exists'), `Expected "already exists" in: ${err.message}`);
        return true;
      }
    );
  });
});
