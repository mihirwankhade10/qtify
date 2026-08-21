/**
 * Truncates a string to a max length with ellipsis
 * @param {string} text - The text to truncate
 * @param {number} maxLength - Maximum character length
 * @returns {string} Truncated string
 */
export const truncate = (text, maxLength = 20) => {
  if (!text) return "";
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + "...";
};

/**
 * Formats artist names into a comma-separated string
 * @param {string[]} artists - Array of artist names
 * @returns {string} Formatted artists string
 */
export const formatArtists = (artists) => {
  if (!artists || artists.length === 0) return "";
  return artists.join(", ");
};
