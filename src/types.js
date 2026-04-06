/**
 * @file Shared JSDoc type definitions for twitter-bulk-downloader
 */

/**
 * Tracks aggregate statistics for a batch download run.
 *
 * @typedef {Object} Stats
 * @property {number} total      - Total number of valid URLs processed
 * @property {number} downloaded - Number of files successfully saved
 * @property {number} skipped    - Number of URLs skipped (already exists, no stream, invalid)
 * @property {number} failed     - Number of URLs that errored during API resolution or download
 */

/**
 * Represents a resolved video stream from the Download API.
 *
 * @typedef {Object} ResolvedVideo
 * @property {string} streamURL - Direct MP4 stream URL
 * @property {string} quality   - Quality label, e.g. "1280x720"
 */

/**
 * The outcome of processing a single URL through the pipeline.
 *
 * @typedef {DownloadedResult | SkippedResult | FailedResult} ProcessResult
 */

/**
 * @typedef {Object} DownloadedResult
 * @property {'downloaded'} status
 * @property {string} filename - The saved filename, e.g. "123456789.mp4"
 */

/**
 * @typedef {Object} SkippedResult
 * @property {'skipped'} status
 * @property {string} reason - Human-readable reason for skipping
 */

/**
 * @typedef {Object} FailedResult
 * @property {'failed'} status
 * @property {string} error - Error message describing the failure
 */

export {}
