import React, { createContext, useCallback, useContext, useEffect, useState } from "react";


const CartContext = createContext(null);

// eslint-disable-next-line react-refresh/only-export-components
export function useCart() {
  return useContext(CartContext);
}

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(() => {
    try {
      const savedItem = localStorage.getItem("cart");
      return savedItem ? JSON.parse(savedItem) : [];
    } catch (e) {
      console.error("Invalid JSON in localStorage for 'cart':", e);
      localStorage.removeItem("cart");
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cartItems));
  }, [cartItems]);

  //add product
  const addToCart = useCallback((product) => {
    if (!product?.id) return;
    setCartItems((prev) => {
      const existing = prev.find((item) => {
        return item.id === product.id;
      });
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...prev, { ...product, quantity: 1 }];
      }
    });
  }, []);

  //delete product
  const removeProduct = useCallback((id) => {
    setCartItems((prev) =>
      prev.filter((item) => {
        return item.id !== id;
      })
    );
  }, []);

  //update quantity for product

  const changeQuantity = useCallback((id, delta) => {
    setCartItems((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          return {
            ...item,
            quantity: Math.max(1, item.quantity + delta),
          };
        } else {
          return item;
        }
      })
    );
  }, []);

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

    //clearItems 
  const clearCart = useCallback(() => {
    setCartItems([]);
  }, []);

  return (
    <CartContext.Provider
      value={{ cartItems, addToCart, removeProduct, changeQuantity, total, clearCart }}
    >
      {children}
    </CartContext.Provider>
  );
};
