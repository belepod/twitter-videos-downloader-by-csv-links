#!/usr/bin/env node

/**
 * @file CLI entry point for twitter-bulk-downloader
 * Orchestrates argument parsing, CSV parsing, URL validation,
 * output folder creation, and the sequential download loop.
 */

import fs from 'node:fs'
import { parseCSV, FileNotFoundError } from './csvParser.js'
import { validateURLs } from './urlValidator.js'
import { resolveStreamURL } from './apiResolver.js'
import { extractTweetId, downloadFile } from './downloader.js'
import { reportStart, reportSuccess, reportSkip, reportFailure, reportSummary } from './progress.js'

// ── 9.1  Argument parsing ────────────────────────────────────────────────────

function parseArgs(argv) {
  const args = argv.slice(2)
  let csvPath = null
  let outputDir = null

  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--csv' && args[i + 1]) {
      csvPath = args[++i]
    } else if (args[i] === '--output' && args[i + 1]) {
      outputDir = args[++i]
    }
  }

  return { csvPath, outputDir }
}

// ── 9.6  Exit code helper (exported for testability) ────────────────────────

/**
 * Computes the process exit code from batch stats.
 * @param {{ failed: number }} stats
 * @returns {0 | 1}
 */
export function computeExitCode(stats) {
  return stats.failed > 0 ? 1 : 0
}

// ── Main orchestrator ────────────────────────────────────────────────────────

async function main() {
  const { csvPath, outputDir } = parseArgs(process.argv)

  // 9.1 — missing arguments
  if (!csvPath || !outputDir) {
    console.error('Usage: twitter-bulk-dl --csv <path> --output <dir>')
    process.exit(1)
  }

  // 9.2 — parse CSV
  let allEntries
  try {
    allEntries = parseCSV(csvPath)
  } catch (err) {
    if (err instanceof FileNotFoundError) {
      console.error(err.message)
      process.exit(1)
    }
    throw err
  }

  if (allEntries.length === 0) {
    console.warn('Warning: CSV file contains no URLs.')
    process.exit(1)
  }

  // 9.3 — validate URLs
  const { valid, invalid } = validateURLs(allEntries)

  for (const entry of invalid) {
    console.warn(`Warning: skipping invalid URL: ${entry}`)
  }

  if (valid.length === 0) {
    console.warn('Warning: no valid Twitter/X URLs found after validation.')
    process.exit(1)
  }

  // 9.4 — ensure output directory exists
  try {
    fs.mkdirSync(outputDir, { recursive: true })
  } catch (err) {
    console.error(`Error: could not create output directory "${outputDir}": ${err.message}`)
    process.exit(1)
  }

  // 9.5 — sequential download loop
  const stats = { total: valid.length, downloaded: 0, skipped: 0, failed: 0 }
  const total = valid.length

  for (let i = 0; i < total; i++) {
    const url = valid[i]
    reportStart(i + 1, total, url)

    const tweetId = extractTweetId(url)
    if (!tweetId) {
      reportSkip(url, 'could not extract tweet ID')
      stats.skipped++
      continue
    }

    const streamURL = await resolveStreamURL(url)
    if (!streamURL) {
      reportSkip(url, 'could not resolve video stream')
      stats.skipped++
      continue
    }

    try {
      await downloadFile(streamURL, tweetId, outputDir)
      reportSuccess(`${tweetId}.mp4`)
      stats.downloaded++
    } catch (err) {
      if (err.message && err.message.includes('already exists')) {
        reportSkip(url, 'file already exists')
        stats.skipped++
      } else {
        reportFailure(url, err.message)
        stats.failed++
      }
    }
  }

  // 9.6 — summary and exit
  reportSummary(stats)
  process.exit(computeExitCode(stats))
}

// Only run main when executed directly (not when imported for testing)
const isMain = process.argv[1] && (
  process.argv[1].endsWith('cli.js') ||
  process.argv[1].endsWith('cli')
)
if (isMain) {
  main()
}
