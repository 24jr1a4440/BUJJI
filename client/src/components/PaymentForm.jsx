import React, { useImperativeHandle, forwardRef } from 'react';
import { CardElement, useStripe, useElements } from '@stripe/react-stripe-js';

const PaymentForm = forwardRef(({ isPlacingOrder }, ref) => {
  const stripe = useStripe();
  const elements = useElements();

  const cardElementOptions = {
    style: {
      base: {
        fontSize: '16px',
        color: '#424770',
        '::placeholder': {
          color: '#aab7c4',
        },
      },
      invalid: {
        color: '#9e2146',
      },
    },
  };

  // Expose a function to be called from the parent component
  useImperativeHandle(ref, () => ({
    processPayment: async (clientSecret) => {
      if (!stripe || !elements) {
        throw new Error('Stripe.js has not loaded yet.');
      }

      const cardElement = elements.getElement(CardElement);

      const { error, paymentIntent } = await stripe.confirmCardPayment(clientSecret, {
        payment_method: {
          card: cardElement,
        },
      });

      if (error) {
        throw new Error(error.message);
      }

      return { paymentIntentId: paymentIntent.id };
    }
  }));

  return (
    <div className="payment-form">
      <label>Card details</label>
      <div className="card-element-container">
        <CardElement options={cardElementOptions} disabled={isPlacingOrder} />
      </div>
    </div>
  );
});

export default PaymentForm;