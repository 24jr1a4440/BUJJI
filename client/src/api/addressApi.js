import axios from 'axios';

const API_URL = `${import.meta.env.VITE_API_BASE_URL || '/api'}/addresses`;

/**
 * Creates a new address on the backend.
 * @param {object} addressData - The address data to save.
 * @param {string} token - The Firebase auth ID token for authorization.
 * @returns {Promise<object>} The newly created address from the server.
 */
export const createAddress = async (addressData, token) => {
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };

  const response = await axios.post(API_URL, addressData, config);
  return response.data;
};

/**
 * Fetches all addresses for the current user from the backend.
 * @param {string} token - The Firebase auth ID token for authorization.
 * @returns {Promise<Array<object>>} A list of the user's saved addresses.
 */
export const getAddresses = async (token) => {
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
  const response = await axios.get(API_URL, config);
  return response.data;
};

/**
 * Updates an existing address on the backend.
 * @param {string} id - The ID of the address to update.
 * @param {object} addressData - The updated address data.
 * @param {string} token - The Firebase auth ID token for authorization.
 * @returns {Promise<object>} The updated address from the server.
 */
export const updateAddress = async (id, addressData, token) => {
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };

  const response = await axios.put(`${API_URL}/${id}`, addressData, config);
  return response.data;
};

/**
 * Deletes an address from the backend.
 * @param {string} id - The ID of the address to delete.
 * @param {string} token - The Firebase auth ID token for authorization.
 * @returns {Promise<void>}
 */
export const deleteAddress = async (id, token) => {
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
  await axios.delete(`${API_URL}/${id}`, config);
};
