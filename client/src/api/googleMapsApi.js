import { reverseGeocode as fetchReverseGeocode } from "../services/maps";

export async function reverseGeocode(lat, lng) {
  const result = await fetchReverseGeocode(lat, lng);
  return result.formatted_address;
}
