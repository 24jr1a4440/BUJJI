import React from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import "../styles/ProductCard.css";

function ProductCard({ product, showMoveToCart = false }) {
  const navigate = useNavigate();
  const { addItem: addToCart } = useCart();
  const { wishlist, addItem: addToWishlist, removeItem: removeFromWishlist } = useWishlist();

  const isInWishlist = wishlist.some(item => item.id === product.id);

  const handleMoveToCart = () => {
    addToCart(product, 1);
    removeFromWishlist(product.id);
    // The notification context will show messages for both actions
  };

  return (
    <div className="product-card">
      <button
        className={`product-wishlist-btn ${isInWishlist ? 'active' : ''}`}
        onClick={() => (isInWishlist ? removeFromWishlist(product.id) : addToWishlist(product))}
      >
        ♥
      </button>
      <img
        src={product.image}
        alt={product.name}
        className="product-image"
        onClick={() => navigate(`/product/${product.id}`)}
        role="button"
        tabIndex={0}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") navigate(`/product/${product.id}`);
        }}
      />
      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-price">
          ₹{product.price.toFixed(2)} / {product.unit}
        </p>
      </div>
      {showMoveToCart ? (
        <button onClick={handleMoveToCart} className="add-to-cart-btn move-to-cart-btn">
          Move to Cart
        </button>
      ) : (
        <button onClick={() => addToCart(product, 1)} className="add-to-cart-btn">Add to Cart</button>
      )}
    </div>
  );
}

export default ProductCard;
