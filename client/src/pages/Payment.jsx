import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { createOrder } from "../api/orderApi";
import { createRazorpayOrder, verifyRazorpayPayment } from "../api/paymentApi";
import "../styles/payment.css";

const RAZORPAY_SCRIPT = "https://checkout.razorpay.com/v1/checkout.js";

function loadRazorpay() {
  if (window.Razorpay) return Promise.resolve(true);
  return new Promise((resolve) => {
    const script = document.createElement("script");
    script.src = RAZORPAY_SCRIPT;
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export default function Payment() {
  const { cart, clearCart } = useCart();
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const amount = cart.reduce((sum, item) => sum + item.price * item.qty, 0) + 40;
  const key = import.meta.env.VITE_RAZORPAY_KEY_ID;

  const startPayment = async () => {
    if (!key) return setError("Payments are not configured yet. Add VITE_RAZORPAY_KEY_ID to client/.env and Razorpay credentials to server/.env.");
    if (!cart.length) return setError("Your cart is empty.");
    setError("");
    setIsLoading(true);
    try {
      if (!(await loadRazorpay())) throw new Error("Could not load the secure payment window. Check your internet connection and try again.");
      const paymentOrder = await createRazorpayOrder(amount);
      const payment = new window.Razorpay({
        key, amount: paymentOrder.amount, currency: paymentOrder.currency, name: "BUJJI", description: "Grocery order", order_id: paymentOrder.id,
        method: { upi: true, card: true, netbanking: true, wallet: true }, theme: { color: "#16a34a" },
        handler: async (response) => {
          try {
            await verifyRazorpayPayment(response);
            await createOrder({ items: cart.map((item) => ({ product: item.id, quantity: item.qty, price: item.price })), totalAmount: amount, paymentIntentId: response.razorpay_payment_id });
            clearCart();
            navigate("/order-success");
          } catch (verificationError) {
            setError(verificationError.response?.data?.message || verificationError.message || "Payment verification failed. Please contact support if you were charged.");
          }
        },
        modal: { ondismiss: () => setIsLoading(false) },
      });
      payment.open();
    } catch (paymentError) {
      setError(paymentError.response?.data?.message || paymentError.message || "Unable to start payment.");
    } finally {
      setIsLoading(false);
    }
  };

  return <div className="paymentPage"><h1>Choose a payment method</h1><p>Pay securely with UPI (GPay, PhonePe, Paytm and other UPI apps), cards, net banking, or eligible wallets.</p><p className="payment-total">Total: ₹{amount.toFixed(2)}</p><button className="payment-option" onClick={startPayment} disabled={isLoading}>{isLoading ? "Opening payment options…" : "Pay securely"}</button>{error && <p className="errorMessage">{error}</p>}</div>;
}
