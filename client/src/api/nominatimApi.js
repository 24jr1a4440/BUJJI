const NOMINATIM_BASE_URL = 'https://nominatim.openstreetmap.org';

/**
 * Searches for locations using the Nominatim API.
 * @param {string} query The search query.
 * @returns {Promise<Array>} A promise that resolves to an array of search results.
 */
export const searchLocations = async (query) => {
  try {
    const params = new URLSearchParams({
      q: query,
      format: 'json',
      addressdetails: 1,
    });

    const response = await fetch(`${NOMINATIM_BASE_URL}/search?${params.toString()}`);
    if (!response.ok) {
      throw new Error('Network response was not ok');
    }
    return await response.json();
  } catch (error) {
    console.error("Nominatim search failed:", error);
    throw error; // Re-throw to be caught by the caller
  }
};

/**
 * Performs reverse geocoding to find an address for given coordinates.
 * @param {{lat: number, lng: number}} location The latitude and longitude.
 * @returns {Promise<Object>} A promise that resolves to the geocoding result.
 */
export const reverseGeocode = async ({ lat, lng }) => {
  const params = new URLSearchParams({
    lat: lat,
    lon: lng,
    format: 'json',
  });
  const response = await fetch(`${NOMINATIM_BASE_URL}/reverse?${params.toString()}`);
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return await response.json();
};