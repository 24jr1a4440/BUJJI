﻿﻿﻿import { createContext, useContext, useEffect, useReducer, useState } from "react";
import { useNotification } from "./NotificationContext";

const CartContext = createContext();

export function useCart() {
  return useContext(CartContext);
}

const CART_STORAGE_KEY = "quickmart_cart";

function cartReducer(state, action) {
  switch (action.type) {
    case "ADD_ITEM": {
      const { product, qty } = action.payload;
      const existingItem = state.find((item) => item.id === product.id);
      if (existingItem) {
        return state.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + qty } : item
        );
      }
      return [...state, { ...product, qty }];
    }
    case "REMOVE_ITEM": {
      return state.filter((item) => item.id !== action.payload.id);
    }
    case "INCREASE_QTY": {
      return state.map((item) =>
        item.id === action.payload.id ? { ...item, qty: item.qty + 1 } : item
      );
    }
    case "DECREASE_QTY": {
      return state
        .map((item) =>
          item.id === action.payload.id ? { ...item, qty: item.qty - 1 } : item
        )
        .filter((item) => item.qty > 0); // Remove item if quantity becomes 0
    }
    case "CLEAR_CART": {
      return [];
    }
    default:
      return state;
  }
}

function initializeState() {
  try {
    const storedCart = localStorage.getItem(CART_STORAGE_KEY);
    return storedCart ? JSON.parse(storedCart) : [];
  } catch (error) {
    console.error("Error reading cart from localStorage", error);
    return [];
  }
}

export function CartProvider({ children }) {
  const [cart, dispatch] = useReducer(cartReducer, [], initializeState);
  const { showNotification } = useNotification();

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch (error) {
      console.error("Error saving cart to localStorage", error);
    }
  }, [cart]);

  const addItem = (product, qty = 1) => {
    dispatch({ type: "ADD_ITEM", payload: { product, qty } });
    showNotification(`${product.name} added to cart!`, 'success');
  };

  const removeItem = (id) => {
    const item = cart.find(i => i.id === id);
    if (item) {
      showNotification(`${item.name} removed from cart.`, 'remove');
    }
    dispatch({ type: "REMOVE_ITEM", payload: { id } });
  };

  const increaseQty = (id) => {
    dispatch({ type: "INCREASE_QTY", payload: { id } });
  };

  const decreaseQty = (id) => {
    dispatch({ type: "DECREASE_QTY", payload: { id } });
  };

  const clearCart = () => {
    dispatch({ type: "CLEAR_CART" });
    showNotification('Cart cleared.', 'remove');
  };

  const value = {
    cart,
    addItem,
    removeItem,
    increaseQty,
    decreaseQty,
    clearCart
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}