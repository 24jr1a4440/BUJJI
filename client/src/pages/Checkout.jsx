import { useNavigate } from "react-router-dom";
import "../styles/checkout.css";

function Checkout() {
  const navigate = useNavigate();

  return (
    <div className="checkout">
      <h1>Checkout</h1>

      <h3>Delivery Address</h3>
      <textarea placeholder="Enter delivery address..." />

      <h3>Coupon Code</h3>
      <input placeholder="Enter coupon" />

      <button onClick={() => navigate("/payment")}>Continue to Payment</button>
    </div>
  );
}

export default Checkout;
