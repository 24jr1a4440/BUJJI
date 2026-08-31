import { useParams } from "react-router-dom";
import products from "../data/products";
import { useState } from "react";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import "../styles/ProductDetails.css";

function ProductDetails() {
  const { id } = useParams();
  const { addItem } = useCart();
  const { wishlist, addItem: addToWishlist, removeItem: removeFromWishlist } = useWishlist();

  const product = products.find((item) => item.id === Number(id));

  const [qty, setQty] = useState(1);
  const [isAdded, setIsAdded] = useState(false);

  if (!product) {
    return <div className="details"><h2>Product not found!</h2></div>;
  }

  const isInWishlist = wishlist.some(item => item.id === product.id);

  const handleAddToCart = () => {
    addItem(product, qty);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000); // Reset after 2 seconds
  };
    return (

        <div className="details">

            <img
                src={product.image}
                alt={product.name}
            />

            <h1>{product.name}</h1>

            <h2>₹{product.price}</h2>

            <div className="qty">

                <button
                    aria-label="Decrease quantity"
                    onClick={() => qty > 1 && setQty(qty - 1)}
                >
                    -
                </button>

                <span>{qty}</span>

                <button
                    aria-label="Increase quantity"
                    onClick={() => setQty(qty + 1)}
                >
                    +
                </button>

            </div>

            <button className="buyBtn" onClick={handleAddToCart} disabled={isAdded}>
                {isAdded ? "Added to Cart!" : "Add To Cart"}
            </button>

            <button
              className={`wishlistBtn ${isInWishlist ? 'active' : ''}`}
              onClick={() => isInWishlist ? removeFromWishlist(product.id) : addToWishlist(product)}
              aria-label={isInWishlist ? "Remove from wishlist" : "Add to wishlist"}
            >
              ♥
            </button>

        </div>

    );

}

export default ProductDetails;
