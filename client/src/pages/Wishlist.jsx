import React, { useState } from 'react';
import { useWishlist } from '../context/WishlistContext';
import ProductCard from '../components/ProductCard';
import ConfirmationModal from '../components/ConfirmationModal';
import '../styles/Wishlist.css'; // You can create this file for styling

function Wishlist() {
  const { wishlist, clearWishlist } = useWishlist();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleClearWishlist = () => {
    clearWishlist();
    setIsModalOpen(false);
  };

  return (
    <div className="wishlist-container">
      <div className="wishlist-header">
        <h1 className="wishlist-title">My Wishlist</h1>
        {wishlist.length > 0 && (
          <button className="clear-wishlist-btn" onClick={() => setIsModalOpen(true)}>
            Clear Wishlist
          </button>
        )}
      </div>
      {wishlist.length === 0 ? (
        <p className="wishlist-empty">Your wishlist is empty.</p>
      ) : (
        <div className="product-grid">
          {wishlist.map(product => <ProductCard key={product.id} product={product} showMoveToCart={true} />)}
        </div>
      )}
      <ConfirmationModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onConfirm={handleClearWishlist}
        title="Clear Wishlist"
        message="Are you sure you want to remove all items from your wishlist?"
      />
    </div>
  );
}

export default Wishlist;