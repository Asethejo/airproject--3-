/**
 * Utility functions for string manipulation and normalization
 */

/**
 * Normalizes a string for search comparison by:
 * - Trimming whitespace
 * - Converting to lowercase
 * - Removing repeated spaces
 * - Handling Unicode normalization (NFC)
 * - Removing leading/trailing punctuation
 *
 * @param {string} str The string to normalize
 * @returns {string} The normalized string
 */
export const normalizeSearchQuery = (str) => {
  if (!str) return '';
  return str
    .normalize('NFC') // Unicode normalization
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ') // Remove multiple spaces
    .replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, ''); // Strip leading/trailing punctuation
};
