import React from "react";
import { Link } from "react-router-dom";
import "../styles/OrderSuccess.css";

const OrderSuccess = () => {
  return (
    <div className="order-success-page">
      <div className="order-success-card">
        <div className="success-icon-container">
          <svg className="success-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 52 52">
            <circle className="success-icon__circle" cx="26" cy="26" r="25" fill="none"/>
            <path className="success-icon__check" fill="none" d="M14.1 27.2l7.1 7.2 16.7-16.8"/>
          </svg>
        </div>
        <h1>Order Successful!</h1>
        <p>Thank you for your purchase. Your order has been placed and will be processed shortly.</p>
        <Link to="/" className="home-button">
          Continue Shopping
        </Link>
      </div>
    </div>
  );
};

export default OrderSuccess;