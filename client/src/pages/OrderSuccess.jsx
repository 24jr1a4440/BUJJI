import { Link } from "react-router-dom";
import "../styles/orderSuccess.css";

function OrderSuccess() {
  return (
    <div className="success">
      <h1>🎉 Order Placed Successfully</h1>
      <p>Your groceries are on the way.</p>
      <Link to="/home">Continue Shopping</Link>
    </div>
  );
}

export default OrderSuccess;
