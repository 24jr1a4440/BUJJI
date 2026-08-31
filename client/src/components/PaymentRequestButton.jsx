import React from 'react';
import { PaymentRequestButtonElement } from '@stripe/react-stripe-js';

const PaymentRequestButton = ({ paymentRequest }) => {
  if (!paymentRequest) {
    return null;
  }

  return (
    <div className="payment-request-button">
      <PaymentRequestButtonElement
        options={{
          paymentRequest,
          style: {
            paymentRequestButton: {
              type: 'buy',
              theme: 'light',
              height: '48px',
            },
          },
        }}
      />
    </div>
  );
};

export default PaymentRequestButton;