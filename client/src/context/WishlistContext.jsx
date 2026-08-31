import { createContext, useContext, useEffect, useReducer } from "react";
import { useNotification } from "./NotificationContext";

const WishlistContext = createContext();

export function useWishlist() {
  return useContext(WishlistContext);
}

const WISHLIST_STORAGE_KEY = "quickmart_wishlist";

function wishlistReducer(state, action) {
  switch (action.type) {
    case "ADD_ITEM": {
      const { product } = action.payload;
      if (state.find((item) => item.id === product.id)) {
        return state; // Avoid duplicates
      }
      return [...state, product];
    }
    case "REMOVE_ITEM": {
      return state.filter((item) => item.id !== action.payload.id);
    }
    case "CLEAR_WISHLIST": {
      return [];
    }
    default:
      return state;
  }
}

function initializeState() {
  try {
    const storedWishlist = localStorage.getItem(WISHLIST_STORAGE_KEY);
    return storedWishlist ? JSON.parse(storedWishlist) : [];
  } catch (error) {
    console.error("Error reading wishlist from localStorage", error);
    return [];
  }
}

export function WishlistProvider({ children }) {
  const [wishlist, dispatch] = useReducer(wishlistReducer, [], initializeState);
  const { showNotification } = useNotification();

  useEffect(() => {
    localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist));
  }, [wishlist]);

  const addItem = (product) => {
    showNotification(`${product.name} added to wishlist`, 'success');
    dispatch({ type: "ADD_ITEM", payload: { product } });
  };

  const removeItem = (id) => {
    const item = wishlist.find(i => i.id === id);
    if (item) {
      showNotification(`${item.name} removed from wishlist`, 'remove');
    }
    dispatch({ type: "REMOVE_ITEM", payload: { id } });
  };

  const clearWishlist = () => {
    dispatch({ type: "CLEAR_WISHLIST" });
    showNotification("Wishlist cleared", "remove");
  };

  const isItemInWishlist = (id) => {
    return !!wishlist.find((item) => item.id === id);
  };

  const value = {
    wishlist, addItem, removeItem, isItemInWishlist, clearWishlist
  };

  return (
    <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>
  );
}