import fs from 'fs';

/**
 * Custom error thrown when a CSV file cannot be found or read.
 */
export class FileNotFoundError extends Error {
  /**
   * @param {string} filePath - The path that could not be read
   */
  constructor(filePath) {
    super(`CSV file not found or unreadable: "${filePath}"`);
    this.name = 'FileNotFoundError';
    this.filePath = filePath;
  }
}

/**
 * Reads and parses a CSV file, returning all non-empty cell values.
 *
 * - Splits content on newlines, then each line on commas
 * - Trims whitespace from each cell
 * - Filters out empty strings
 *
 * @param {string} filePath - Path to the CSV file
 * @returns {string[]} Flat array of non-empty trimmed cell values
 * @throws {FileNotFoundError} If the file does not exist or cannot be read
 */
export function parseCSV(filePath) {
  let content;
  try {
    content = fs.readFileSync(filePath, 'utf8');
  } catch {
    throw new FileNotFoundError(filePath);
  }

  return content
    .split('\n')
    .flatMap(line => line.split(','))
    .map(cell => cell.trim())
    .filter(cell => cell !== '');
}
