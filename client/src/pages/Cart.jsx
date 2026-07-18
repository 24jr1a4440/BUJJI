import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "../styles/Cart.css";

function Cart() {
  const { cart, increaseQty, decreaseQty, removeItem } = useCart();
  const navigate = useNavigate();

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const delivery = subtotal > 499 ? 0 : 40;
  const total = subtotal + delivery;

  return (
    <div className="cartPage">
      <h1>My Cart</h1>

      {cart.length === 0 ? (
        <p className="emptyCart">Your cart is empty.</p>
      ) : (
        cart.map((item) => (
          <div className="cartCard" key={item.id}>
            <img src={item.image} alt={item.name} />

            <div className="cartInfo">
              <h3>{item.name}</h3>
              <p>₹{item.price}</p>

              <div className="qty">
                <button onClick={() => decreaseQty(item.id)}>-</button>
                <span>{item.qty}</span>
                <button onClick={() => increaseQty(item.id)}>+</button>
              </div>
            </div>

            <button className="removeButton" onClick={() => removeItem(item.id)}>
              Remove
            </button>
          </div>
        ))
      )}

      <div className="summary">
        <h2>Price Details</h2>
        <p>Subtotal : ₹{subtotal}</p>
        <p>Delivery : ₹{delivery}</p>
        <h3>Total : ₹{total}</h3>
        <button onClick={() => navigate("/checkout")} disabled={cart.length === 0}>
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
}

export default Cart;
