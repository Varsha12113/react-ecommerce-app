// src/components/context/CartContext.jsx
import { createContext, useState, useEffect } from "react";

export const CartContext = createContext();//context object

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(() => {
    const savedCart = localStorage.getItem("cartItems");
    return savedCart ? JSON.parse(savedCart) : [];
  });


    const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

const addToCart = (product) => { 
  setCartItems((prev) => {

    const existingProduct = prev.find((item) => item.id === product.id); 

    let updatedCart;

    if (existingProduct) {
      // increase quantity
      updatedCart = prev.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
    } else {
      // add new product
      updatedCart = [...prev, { ...product, quantity: 1 }];
    }

    localStorage.setItem("cartItems", JSON.stringify(updatedCart));
    return updatedCart;
  });
};

  const removeFromCart = (productId) => {
    setCartItems((prev) => {
      const newItems = prev.filter((p) => p.id !== productId);
      localStorage.setItem("cartItems", JSON.stringify(newItems));
      return newItems;
    });
  };
const increaseQuantity = (productId) => {
  setCartItems((prev) => {
    const updatedCart = prev.map((item) =>
      item.id === productId
        ? { ...item, quantity: item.quantity + 1 }
        : item
    );

    localStorage.setItem("cartItems", JSON.stringify(updatedCart));
    return updatedCart;
  });
};

const decreaseQuantity = (productId) => {
  setCartItems((prev) => {
    const updatedCart = prev
      .map((item) =>
        item.id === productId
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
      .filter((item) => item.quantity > 0);

    localStorage.setItem("cartItems", JSON.stringify(updatedCart));
    return updatedCart;
  });
};
  // useEffect(() => {
  //   console.log("Cart Items Updated:", cartItems);
  //   console.log("Cart Count:", cartCount);
  // }, [cartItems, cartCount]);

  return (
    <CartContext.Provider
      value={{ cartItems, cartCount, addToCart, removeFromCart ,increaseQuantity,
    decreaseQuantity}}
    >
      {children}
    </CartContext.Provider>
  );
};