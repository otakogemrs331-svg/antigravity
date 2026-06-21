"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";

export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image_url: string | null;
  slug: string;
}

interface CartState {
  items: CartItem[];
  subtotal: number;
  tax: number;
  shipping: number;
  total: number;
}

interface CartContextType {
  state: CartState;
  addItem: (item: Omit<CartItem, "quantity">) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  calculateShippingAndTax: (country: string, city: string) => void;
}

const initialState: CartState = {
  items: [],
  subtotal: 0,
  tax: 0,
  shipping: 0,
  total: 0,
};

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, setState] = useState<CartState>(initialState);

  // Load from local storage
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem("antigravity_cart");
      if (savedCart) {
        setState(JSON.parse(savedCart));
      }
    } catch (error) {
      // silently ignore storage errors in production
    }
  }, []);

  // Save to local storage on changes
  useEffect(() => {
    try {
      localStorage.setItem("antigravity_cart", JSON.stringify(state));
    } catch (error) {
      // silently ignore storage errors in production
    }
  }, [state]);

  const recalculateTotals = (items: CartItem[], currentTax: number = state.tax, currentShipping: number = state.shipping) => {
    const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const total = subtotal + currentTax + currentShipping;
    
    setState((prev) => ({
      ...prev,
      items,
      subtotal,
      tax: currentTax,
      shipping: currentShipping,
      total,
    }));
  };

  const addItem = (newItem: Omit<CartItem, "quantity">) => {
    setState((prev) => {
      const existingItemIndex = prev.items.findIndex((item) => item.id === newItem.id);
      let updatedItems = [...prev.items];
      
      if (existingItemIndex > -1) {
        updatedItems[existingItemIndex].quantity += 1;
      } else {
        updatedItems.push({ ...newItem, quantity: 1 });
      }

      const subtotal = updatedItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
      const total = subtotal + prev.tax + prev.shipping;
      return { ...prev, items: updatedItems, subtotal, total };
    });
  };

  const removeItem = (id: string) => {
    setState((prev) => {
      const updatedItems = prev.items.filter((item) => item.id !== id);
      const subtotal = updatedItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
      const total = subtotal + prev.tax + prev.shipping;
      return { ...prev, items: updatedItems, subtotal, total };
    });
  };

  const updateQuantity = (id: string, quantity: number) => {
    setState((prev) => {
      const updatedItems = prev.items.map((item) =>
        item.id === id ? { ...item, quantity: Math.max(1, quantity) } : item
      );
      const subtotal = updatedItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
      const total = subtotal + prev.tax + prev.shipping;
      return { ...prev, items: updatedItems, subtotal, total };
    });
  };

  const clearCart = () => {
    setState({
      items: [],
      subtotal: 0,
      tax: 0,
      shipping: 0,
      total: 0,
    });
  };

  const calculateShippingAndTax = (country: string, city: string) => {
    let newShipping = 50; // Premium flat rate
    let newTaxRate = 0.2; // 20% default VAT

    const upperCountry = country.toUpperCase();
    
    if (upperCountry === "FR" || upperCountry === "FRANCE") {
      newShipping = 0; // Complimentary inside France
      newTaxRate = 0.2;
    } else if (upperCountry === "US" || upperCountry === "USA" || upperCountry === "UNITED STATES") {
      newShipping = 150; // Transatlantic luxury shipping
      newTaxRate = 0.08; // Roughly 8% mock tax
    }

    setState((prev) => {
      const tax = prev.subtotal * newTaxRate;
      const total = prev.subtotal + tax + newShipping;
      return { ...prev, tax, shipping: newShipping, total };
    });
  };

  return (
    <CartContext.Provider
      value={{ state, addItem, removeItem, updateQuantity, clearCart, calculateShippingAndTax }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
};
