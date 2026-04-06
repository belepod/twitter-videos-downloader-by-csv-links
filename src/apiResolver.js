/**
 * @file API resolver — uses the vxtwitter.com JSON API to extract
 * the highest-quality MP4 stream URL for a given tweet.
 *
 * API: GET https://api.vxtwitter.com/Twitter/status/<tweetId>
 * Returns JSON with a `media_extended` array containing video objects.
 */

import fetch from 'node-fetch'

const BASE_URL = 'https://api.vxtwitter.com/Twitter/status'

/**
 * Constructs the vxtwitter API request URL for a given tweet ID.
 *
 * @param {string} tweetId - The numeric tweet ID
 * @returns {string} The full API request URL
 */
export function buildAPIRequestURL(tweetId) {
  return `${BASE_URL}/${tweetId}`
}

/**
 * Resolves the highest-quality MP4 stream URL for a given tweet URL.
 *
 * Extracts the tweet ID from the URL, calls the vxtwitter JSON API,
 * and returns the URL of the highest-resolution video found.
 *
 * @param {string} tweetURL - A Twitter/X tweet URL
 * @returns {Promise<string|null>} The stream URL, or null if unavailable
 */
export async function resolveStreamURL(tweetURL) {
  // Extract tweet ID from URL
  const match = tweetURL.match(/\/status\/(\d+)/)
  if (!match) return null
  const tweetId = match[1]

  const requestURL = buildAPIRequestURL(tweetId)

  let response
  try {
    response = await fetch(requestURL, {
      headers: { 'User-Agent': 'Mozilla/5.0', 'Accept': 'application/json' },
      signal: AbortSignal.timeout(15000)
    })
  } catch {
    return null
  }

  if (response.status >= 400) return null

  let data
  try {
    data = await response.json()
  } catch {
    return null
  }

  // media_extended contains video objects with url and size fields
  const videos = (data.media_extended || []).filter(m => m.type === 'video' && m.url)
  if (videos.length === 0) return null

  // Pick highest resolution by width * height
  videos.sort((a, b) => {
    const aRes = (a.size?.width || 0) * (a.size?.height || 0)
    const bRes = (b.size?.width || 0) * (b.size?.height || 0)
    return bRes - aRes
  })

  return videos[0].url
}
