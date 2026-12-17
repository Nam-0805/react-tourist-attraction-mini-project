/**
 * Cuts `text` to at most `maxLength` characters and adds "..." when it was cut.
 */
export function truncateText(text, maxLength) {
  if (text.length <= maxLength) return text;
  return `${text.slice(0, maxLength)} ...`;
}

/**
 * Adds `keyword` to a space-separated search string, unless it is already there.
 */
export function appendKeyword(searchText, keyword) {
  const words = searchText.trim().split(/\s+/).filter(Boolean);
  if (words.includes(keyword)) return searchText;
  return [...words, keyword].join(" ");
}
