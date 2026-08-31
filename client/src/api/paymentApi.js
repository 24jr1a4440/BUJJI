import axios from 'axios';

const API_URL = `${import.meta.env.VITE_API_BASE_URL || '/api'}/payments`;

/**
 * Creates a Stripe Payment Intent on the backend.
 * @param {number} amount - The total amount for the payment.
 * @param {string} token - The Firebase auth ID token for authorization.
 * @returns {Promise<{clientSecret: string}>} An object containing the client secret.
 */
export const createPaymentIntent = async (amount, token) => {
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
  const response = await axios.post(`${API_URL}/create-payment-intent`, { amount }, config);
  return response.data;
};

export const createRazorpayOrder = async (amount) => {
  const response = await axios.post(`${API_URL}/razorpay-order`, { amount });
  return response.data;
};

export const verifyRazorpayPayment = async (payment) => {
  const response = await axios.post(`${API_URL}/verify-razorpay-payment`, payment);
  return response.data;
};
