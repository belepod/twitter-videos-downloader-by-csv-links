/**
 * @file Progress reporter functions for twitter-bulk-downloader
 */

/** @typedef {import('./types.js').Stats} Stats */

/**
 * Prints the start message for a download.
 * @param {number} index - 1-based index of the current URL
 * @param {number} total - Total number of URLs to process
 * @param {string} url   - The tweet URL being downloaded
 */
export function reportStart(index, total, url) {
  console.log(`[${index}/${total}] Downloading ${url}...`)
}

/**
 * Prints a success message after a file is saved.
 * @param {string} filename - The saved filename, e.g. "123456789.mp4"
 */
export function reportSuccess(filename) {
  console.log(`  ✓ Saved ${filename}`)
}

/**
 * Prints a skip message when a URL is not downloaded.
 * @param {string} url    - The tweet URL that was skipped
 * @param {string} reason - Human-readable reason for skipping
 */
export function reportSkip(url, reason) {
  console.log(`  ✗ Skipped: ${reason}`)
}

/**
 * Prints a failure message when a download errors.
 * @param {string} url   - The tweet URL that failed
 * @param {string} error - Error message describing the failure
 */
export function reportFailure(url, error) {
  console.log(`  ✗ Failed: ${error}`)
}

/**
 * Prints the final summary line.
 * @param {Stats} stats - Aggregate statistics for the batch run
 */
export function reportSummary(stats) {
  console.log(`\nSummary: ${stats.downloaded} downloaded, ${stats.skipped} skipped, ${stats.failed} failed`)
}
