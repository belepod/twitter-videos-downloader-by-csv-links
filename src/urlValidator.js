/**
 * Validates an array of URL candidates, classifying each as valid or invalid.
 * A URL is valid if it starts with `https://twitter.com/` or `https://x.com/`.
 *
 * @param {string[]} candidates
 * @returns {{ valid: string[], invalid: string[] }}
 */
export function validateURLs(candidates) {
  const valid = [];
  const invalid = [];

  for (const candidate of candidates) {
    if (
      candidate.startsWith('https://twitter.com/') ||
      candidate.startsWith('https://x.com/')
    ) {
      valid.push(candidate);
    } else {
      invalid.push(candidate);
    }
  }

  return { valid, invalid };
}
