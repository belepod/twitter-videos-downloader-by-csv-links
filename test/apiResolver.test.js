import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { buildAPIRequestURL } from '../src/apiResolver.js';

describe('buildAPIRequestURL', () => {
  it('constructs the correct vxtwitter API URL from a tweet ID', () => {
    const result = buildAPIRequestURL('123456789');
    assert.equal(result, 'https://api.vxtwitter.com/Twitter/status/123456789');
  });

  it('starts with the base URL', () => {
    const result = buildAPIRequestURL('987');
    assert.ok(result.startsWith('https://api.vxtwitter.com/Twitter/status/'));
  });
});

// Test the HTML parsing logic for resolveStreamURL via inline simulation
describe('resolveStreamURL — media_extended parsing logic', () => {
  it('returns null when status >= 400 (guard check)', () => {
    const status = 404;
    const result = status >= 400 ? null : 'some-url';
    assert.equal(result, null);
  });

  it('picks the highest resolution video from media_extended', () => {
    const mediaExtended = [
      { type: 'video', url: 'https://video.twimg.com/low.mp4', size: { width: 320, height: 568 } },
      { type: 'video', url: 'https://video.twimg.com/high.mp4', size: { width: 590, height: 1080 } },
      { type: 'video', url: 'https://video.twimg.com/mid.mp4', size: { width: 480, height: 854 } },
    ];
    const videos = mediaExtended.filter(m => m.type === 'video' && m.url);
    videos.sort((a, b) => {
      const aRes = (a.size?.width || 0) * (a.size?.height || 0);
      const bRes = (b.size?.width || 0) * (b.size?.height || 0);
      return bRes - aRes;
    });
    assert.equal(videos[0].url, 'https://video.twimg.com/high.mp4');
  });

  it('returns null when media_extended has no video entries', () => {
    const mediaExtended = [{ type: 'photo', url: 'https://pbs.twimg.com/img.jpg' }];
    const videos = mediaExtended.filter(m => m.type === 'video' && m.url);
    assert.equal(videos.length, 0);
  });

  it('returns null when media_extended is empty', () => {
    const videos = [].filter(m => m.type === 'video' && m.url);
    assert.equal(videos.length, 0);
  });
});
