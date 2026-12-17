const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:4001";

/**
 * Search trips by keywords.
 * An empty keywords string returns every trip.
 *
 * @param {string} keywords - words separated by spaces
 * @param {AbortSignal} [signal] - lets the caller cancel an outdated request
 * @returns {Promise<Array>} list of trips
 */
export async function searchTrips(keywords, signal) {
  const url = `${API_BASE_URL}/trips?keywords=${encodeURIComponent(keywords)}`;
  const response = await fetch(url, { signal });

  if (!response.ok) {
    throw new Error(`Failed to fetch trips (status ${response.status})`);
  }

  const result = await response.json();
  return result.data;
}
