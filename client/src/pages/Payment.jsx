import { useNavigate } from "react-router-dom";
import "../styles/payment.css";

function Payment() {
  const navigate = useNavigate();

  return (
    <div className="payment">
      <h1>Select Payment</h1>

      <button>UPI</button>
      <button>Credit / Debit Card</button>
      <button>Cash on Delivery</button>

      <button onClick={() => navigate("/success")}>Place Order</button>
    </div>
  );
}

export default Payment;
