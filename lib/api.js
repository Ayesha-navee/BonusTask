/**
 * Submit a develop (generate) request.
 * @param {object} payload
 * @returns {Promise<{ success: boolean, data?: Array, error?: string }>}
 */
export async function develop(payload) {
  const response = await fetch("/api/develop", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  const json = await response.json();

  if (!response.ok) {
    throw new Error(json.error || "Development failed");
  }

  return json;
}

/**
 * Fetch clothesline history entries.
 * @returns {Promise<{ success: boolean, data: Array }>}
 */
export async function fetchLine() {
  const response = await fetch("/api/line");
  const json = await response.json();

  if (!response.ok) {
    throw new Error(json.error || "Failed to load history");
  }

  return json;
}

/**
 * Refine a prompt via safelight assist.
 * @param {string} prompt
 * @returns {Promise<{ success: boolean, data: { prompt: string } }>}
 */
export async function assistPrompt(prompt) {
  const response = await fetch("/api/assist", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ prompt }),
  });

  const json = await response.json();

  if (!response.ok) {
    throw new Error(json.error || "Assist failed");
  }

  return json;
}
