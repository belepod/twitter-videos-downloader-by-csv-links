# twitter-bulk-dl

A CLI tool to bulk download Twitter/X videos from a CSV file.

## Requirements

- Node.js 18+

## Install

```bash
npm install
```

## Usage

```bash
node src/cli.js --csv <path-to-csv> --output <output-folder>
```

**Example:**

```bash
node src/cli.js --csv links.csv --output ./downloads
```

## CSV Format

Put one or more Twitter/X video URLs in a CSV file, separated by commas and/or newlines. URLs can be in any column position.

```
https://x.com/user/status/123456789
https://twitter.com/user/status/987654321,https://x.com/user/status/111222333
```

Both `twitter.com` and `x.com` URLs are supported.

## Output

Videos are saved as `<tweet_id>.mp4` in the output folder. The highest available resolution is always downloaded.

```
[1/3] Downloading https://x.com/user/status/123...
  ✓ Saved 123.mp4
[2/3] Downloading https://x.com/user/status/456...
  ✗ Skipped: file already exists
[3/3] Downloading https://x.com/user/status/789...
  ✗ Failed: could not resolve video stream

Summary: 1 downloaded, 1 skipped, 1 failed
```

Exits with code `0` if all downloads succeeded, `1` if any failed.

## Run Tests

```bash
npm test
```
