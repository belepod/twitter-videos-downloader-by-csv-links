import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { writeFileSync, unlinkSync, mkdtempSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { parseCSV, FileNotFoundError } from '../src/csvParser.js';

const tmp = mkdtempSync(join(tmpdir(), 'csv-test-'));

function writeTmp(name, content) {
  const p = join(tmp, name);
  writeFileSync(p, content, 'utf8');
  return p;
}

describe('parseCSV', () => {
  it('throws FileNotFoundError for missing file', () => {
    assert.throws(
      () => parseCSV('/nonexistent/path/file.csv'),
      (err) => {
        assert.ok(err instanceof FileNotFoundError);
        assert.equal(err.name, 'FileNotFoundError');
        return true;
      }
    );
  });

  it('returns empty array for empty CSV', () => {
    const p = writeTmp('empty.csv', '');
    assert.deepEqual(parseCSV(p), []);
  });

  it('returns empty array for whitespace-only CSV', () => {
    const p = writeTmp('whitespace.csv', '   \n  \n');
    assert.deepEqual(parseCSV(p), []);
  });

  it('parses single-column CSV', () => {
    const p = writeTmp('single.csv', 'https://twitter.com/a\nhttps://x.com/b\n');
    assert.deepEqual(parseCSV(p), ['https://twitter.com/a', 'https://x.com/b']);
  });

  it('parses multi-column CSV and flattens values', () => {
    const p = writeTmp('multi.csv', 'a,b,c\nd,e,f\n');
    assert.deepEqual(parseCSV(p), ['a', 'b', 'c', 'd', 'e', 'f']);
  });

  it('trims whitespace from cells', () => {
    const p = writeTmp('spaces.csv', '  hello , world  \n');
    assert.deepEqual(parseCSV(p), ['hello', 'world']);
  });
});
