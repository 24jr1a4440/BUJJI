import axios from 'axios';

const API_URL = `${import.meta.env.VITE_API_BASE_URL || '/api'}/orders`;

/**
 * Creates a new order on the backend.
 * @param {object} orderData - The order data, including items and shipping address.
 * @param {string} token - The Firebase auth ID token for authorization.
 * @returns {Promise<object>} The newly created order from the server.
 */
export const createOrder = async (orderData, token) => {
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
  const response = await axios.post(API_URL, orderData, config);
  return response.data;
};

/**
 * Fetches all orders for the current user from the backend.
 * @param {string} token - The Firebase auth ID token for authorization.
 * @returns {Promise<Array<object>>} A list of the user's past orders.
 */
export const getOrders = async (token, page = 1, limit = 5) => {
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
    params: {
      page,
      limit,
    },
  };
  const response = await axios.get(API_URL, config);
  // Assuming the backend now returns an object like { orders: [], totalPages: 5 }
  return response.data;
};
