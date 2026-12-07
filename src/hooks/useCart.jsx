import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    try {
      const savedCart = localStorage.getItem('ecommerce-cart');
      return savedCart ? JSON.parse(savedCart) : [];
    } catch (e) {
      console.error("Error reading cart from localStorage:", e);
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('ecommerce-cart', JSON.stringify(cart));
    } catch (e) {
      console.error("Error saving cart to localStorage:", e);
    }
  }, [cart]);

  const addToCart = (product) => {
    const pId = String(product.id || product._id || product.name || Date.now());
    const normalizedProduct = {
      ...product,
      id: pId,
      _id: pId,
      name: product.name || product.title || 'Luxury Item',
      price: Number(product.price || 0),
      image: product.image || product.img1 || product.img || '/images/zara-clean.jpg'
    };

    setCart((prevCart) => {
      const existingIndex = prevCart.findIndex((item) => String(item.id || item._id) === pId);
      if (existingIndex > -1) {
        return prevCart.map((item, idx) =>
          idx === existingIndex ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { ...normalizedProduct, quantity: 1 }];
    });

    window.dispatchEvent(new CustomEvent('cart-item-added', { detail: normalizedProduct }));
  };

  const removeFromCart = (productId) => {
    const pId = String(productId);
    setCart((prevCart) => prevCart.filter((item) => String(item.id || item._id) !== pId));
  };

  const updateQuantity = (productId, amount) => {
    const pId = String(productId);
    setCart((prevCart) =>
      prevCart.map((item) => {
        if (String(item.id || item._id) === pId) {
          const newQuantity = (item.quantity || 1) + amount;
          return { ...item, quantity: newQuantity > 0 ? newQuantity : 1 };
        }
        return item;
      })
    );
  };

  const cartCount = cart.reduce((total, item) => total + (item.quantity || 1), 0);
  const cartTotal = cart.reduce((total, item) => total + (item.price || 0) * (item.quantity || 1), 0);

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQuantity, cartCount, cartTotal }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
