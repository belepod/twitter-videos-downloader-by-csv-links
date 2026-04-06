import fs from 'node:fs'
import path from 'node:path'
import fetch from 'node-fetch'

/**
 * Extracts the numeric tweet ID from a Twitter/X status URL.
 *
 * @param {string} url - A Twitter/X URL, e.g. https://twitter.com/user/status/123456789
 * @returns {string|null} The tweet ID string, or null if not found
 */
export function extractTweetId(url) {
  const match = url.match(/\/status\/(\d+)/)
  return match ? match[1] : null
}

/**
 * Downloads a video stream to disk using a temp-then-rename strategy.
 *
 * @param {string} streamURL  - Direct MP4 stream URL
 * @param {string} tweetId    - Numeric tweet ID (used to derive filename)
 * @param {string} outputDir  - Directory to save the file into
 * @returns {Promise<void>}
 * @throws If the file already exists (message contains "already exists") or on network/stream error
 */
export async function downloadFile(streamURL, tweetId, outputDir) {
  const filename = `${tweetId}.mp4`
  const finalPath = path.join(outputDir, filename)
  const tmpPath = `${finalPath}.tmp`

  if (fs.existsSync(finalPath)) {
    throw new Error(`${filename} already exists`)
  }

  const response = await fetch(streamURL)

  const writeStream = fs.createWriteStream(tmpPath)

  await new Promise((resolve, reject) => {
    response.body.pipe(writeStream)

    response.body.on('error', (err) => {
      writeStream.destroy()
      reject(err)
    })

    writeStream.on('error', (err) => {
      reject(err)
    })

    writeStream.on('finish', resolve)
  }).catch(async (err) => {
    // Clean up partial temp file on any error
    try {
      if (fs.existsSync(tmpPath)) {
        fs.unlinkSync(tmpPath)
      }
    } catch {
      // ignore cleanup errors
    }
    throw err
  })

  fs.renameSync(tmpPath, finalPath)
}
