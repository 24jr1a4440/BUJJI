export const GOOGLE_MAP_KEY = import.meta.env.VITE_GOOGLE_MAP_KEY;

export async function geocodeAddress(address) {
  const endpoint = `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(address)}&key=${GOOGLE_MAP_KEY}`;
  const response = await fetch(endpoint);
  const data = await response.json();

  if (data.status !== "OK") {
    throw new Error(data.error_message || "Failed to geocode address");
  }

  return data.results[0];
}

export async function reverseGeocode(lat, lng) {
  const endpoint = `https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lng}&key=${GOOGLE_MAP_KEY}`;
  const response = await fetch(endpoint);
  const data = await response.json();

  if (data.status !== "OK") {
    throw new Error(data.error_message || "Failed to reverse geocode location");
  }

  return data.results[0];
}
