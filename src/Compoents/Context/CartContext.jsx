import React, { createContext, useContext, useState } from "react";
import { toast } from "react-toastify";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartProducts, setCartProducts] = useState([]);

  const addToCart = (product) => {
    const isExist = cartProducts.some((item) => item.id === product.id);
    if (!isExist) {
      setCartProducts([...cartProducts, product]);
      toast.success("Product added to cart");
    }
    
  };
   const removeFromCart = (id) => {
    setCartProducts(cartProducts.filter((item) => item.id !== id));
  };
  return (
    <CartContext.Provider value={{ cartProducts, addToCart ,removeFromCart }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
