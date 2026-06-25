/**
 * Deterministic pseudo-random rotation from an id string (-4 to 4 degrees).
 * @param {string} id
 * @returns {number}
 */
export function getRotationFromId(id) {
  let hash = 0;
  for (let i = 0; i < id.length; i++) {
    hash = (hash << 5) - hash + id.charCodeAt(i);
    hash |= 0;
  }
  return (Math.abs(hash) % 9) - 4;
}

/**
 * First few words of a prompt for caption display.
 * @param {string} prompt
 * @param {number} [wordCount=4]
 * @returns {string}
 */
export function captionFromPrompt(prompt, wordCount = 4) {
  const words = prompt.trim().split(/\s+/).slice(0, wordCount);
  return words.join(" ");
}
