﻿import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "../styles/Cart.css";
import ConfirmationModal from "../components/ConfirmationModal";
import { motion, AnimatePresence } from "framer-motion";

const FREE_DELIVERY_THRESHOLD = 499;
const DELIVERY_FEE = 40;

const CartItem = motion(function CartItem({
  item,
  onIncrease,
  onDecrease,
  onRemove,
}) {
  return (
    <div className="cartCard">
      <img src={item.image} alt={item.name} />

      <div className="cartInfo">
        <h3>{item.name}</h3>
        <p>₹{item.price}</p>

        <div className="qty">
          <button onClick={() => onDecrease(item.id)} aria-label="Decrease quantity" >-</button>
          <span>{item.qty}</span>
          <button onClick={() => onIncrease(item.id)} aria-label="Increase quantity" >+</button>
        </div>
      </div>

      <button className="removeButton" onClick={() => onRemove(item.id)}>
        Remove
      </button>
    </div>
  );
});

function CartSummary({ subtotal, onCheckout }) {
    const delivery = subtotal > FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
    const total = subtotal + delivery;

    return (
        <div className="summary">
            <h2>Price Details</h2>
            <p>Subtotal : ₹{subtotal.toFixed(2)}</p>
            <p>Delivery : ₹{delivery.toFixed(2)}</p>
            <h3>Total : ₹{total.toFixed(2)}</h3>
            <button onClick={onCheckout}>
                Proceed to Checkout
            </button>
        </div>
    );
}

function Cart() {
  const { cart, increaseQty, decreaseQty, removeItem, clearCart } = useCart();
  const navigate = useNavigate();
  const [isClearCartModalOpen, setIsClearCartModalOpen] = useState(false);

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const handleClearCart = () => {
    clearCart();
    setIsClearCartModalOpen(false);
  };

  return (
    <div className="cartPage">
      <div className="cart-header">
        <h1>My Cart</h1>
        {cart.length > 0 && (
          <button className="clear-cart-btn" onClick={() => setIsClearCartModalOpen(true)}>
            Clear Cart
          </button>
        )}
      </div>

      {cart.length === 0 ? (
        <div className="emptyCart">
          <p>Your cart is empty.</p>
          <button onClick={() => navigate('/home')}>Continue Shopping</button>
        </div>
      ) : (
        <div className="cart-grid">
          <div className="cart-items-list">
            <AnimatePresence>
              {cart.map((item) => (
                <CartItem
                  key={item.id}
                  item={item}
                  onIncrease={increaseQty}
                  onDecrease={decreaseQty}
                  onRemove={removeItem}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -100, transition: { duration: 0.2 } }}
                />
              ))}
            </AnimatePresence>
          </div>
          <CartSummary subtotal={subtotal} onCheckout={() => navigate('/checkout')} />
        </div>
      )}

      <ConfirmationModal
        isOpen={isClearCartModalOpen}
        onClose={() => setIsClearCartModalOpen(false)}
        onConfirm={handleClearCart}
        title="Clear Cart"
        message="Are you sure you want to remove all items from your cart?"
      />
    </div>
  );
}

export default Cart;
